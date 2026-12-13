import { seoResponse } from "./seo";
import { publicContactEmail } from "../shared/contact";
import { refreshStoryImages, attachStoryImages } from "./story-images";
import {
  WorkflowEntrypoint,
  type WorkflowEvent,
  type WorkflowStep,
} from "cloudflare:workers";
import { db, rpc, upsert, type Env } from "./db";
import { refreshSlot, localDay, validDay, shiftDay } from "../shared/date";
import { sources } from "./sources";
import {officialSource,officialCandidate} from "./source-policy";
import { z } from "zod";
import { generate } from "./ai";
import { collectNews, collectEvents, type VerifiedEvent } from "./collect";
import {
  rankNewsBatch,
  writeArticle,
  writeEvent,
  validateEdition,
} from "./editor";
import {editionSchema,type Candidate,type Article,type EventItem} from "../shared/schema";
import { reviewItem } from "./review-item";
import { distinctCandidates, rejectedUnchanged, isItemFailure, reviewBatches, editorialPolicyVersion, type RejectedCandidate } from "./refresh-policy";
import { sections, editionLimit, withinDailyQuotas } from "../shared/sections";
import { runTask, taskErrorCode, type EditorialTask } from "./tasks";
const RETRY = {
  retries: {
    limit: 2,
    delay: "10 seconds" as const,
    backoff: "exponential" as const,
  },
  timeout: "5 minutes" as const,
};
const AI_ONCE = {
  retries: { limit: 0, delay: "1 second" as const },
  timeout: "5 minutes" as const,
};
type SourceResult = { ok: boolean; news: Candidate[]; events: VerifiedEvent[] };
export class EditorialTaskWorkflow extends WorkflowEntrypoint<Env, EditorialTask> {
  async run(event: WorkflowEvent<EditorialTask>, step: WorkflowStep) {
    const task = event.payload;
    if (!task.replyType || task.replyType !== event.instanceId) throw Error("INVALID_TASK_REPLY");
    let result: unknown;
    try {
      result = await this.process(task, step);
    } catch (error) {
      const code = taskErrorCode(error);
      await this.reply(task, step, { ok: false, code });
      throw Error(code);
    }
    await this.reply(task, step, { ok: true, value: result });
    return { delivered: true };
  }
  private async reply(task: EditorialTask, step: WorkflowStep, result: unknown) {
    await step.do("deliver result to parent", { retries: { limit: 1, delay: "2 seconds" }, timeout: "30 seconds" }, async () => {
      const parent = await this.env.DAILY.get(task.run);
      await parent.sendEvent({ type: task.replyType!, payload: JSON.stringify(result) });
      return true;
    });
  }
  private async process(task: EditorialTask, step: WorkflowStep) {
    if (this.env.UPDATES_PAUSED === "true") throw Error("UPDATES_PAUSED");
    if (task.kind === "source") {
      const source = sources.find(s => s.id === task.sourceId && officialSource(s));
      if (!source) throw Error("SOURCE_NOT_APPROVED");
      return step.do("collect source", AI_ONCE, async (): Promise<SourceResult> => {
        await upsert(this.env, "sources", { id: source.id, config: source, checked_at: new Date().toISOString() });
        try {
          return {
            ok: true,
            news: source.kind === "rss" ? await collectNews(source, new Date(task.timestamp)) : [],
            events: source.kind === "events" ? await collectEvents(source, new Date(task.timestamp)) : [],
          };
        } catch {
          return { ok: false, news: [], events: [] };
        }
      });
    }
    if (task.kind === "article") return step.do("write and verify article", {...AI_ONCE,timeout:"12 minutes"}, () =>
      reviewItem(() => writeArticle(this.env, task.run, task.day, task.candidate)));
    if (task.kind === "event") return step.do("write and verify event", AI_ONCE, () =>
      reviewItem(() => writeEvent(this.env, task.run, task.day, task.event)));
    throw Error("INVALID_TASK");
  }
}
export class DailyEdition extends WorkflowEntrypoint<Env, { day: string }> {
  async run(event: WorkflowEvent<{ day: string }>, step: WorkflowStep) {
    const run = event.instanceId,
      day = event.payload.day;
    if (this.env.UPDATES_PAUSED === "true") return { paused: true };
    if (!validDay(day) || day !== localDay(event.timestamp))
      throw Error("INVALID_RUN_DATE");
    const claimed = await step.do("claim job", RETRY, () =>
      rpc<boolean>(this.env, "claim_refresh", { p_id: run, p_day: day }),
    );
    if (!claimed) return { skipped: true };
    try {
      const existing=await step.do("load current edition",RETRY,async()=>{const rows=await db<{payload:unknown}[]>(this.env,`editions?day=eq.${day}&select=payload`,{},false);return rows[0]?editionSchema.parse(rows[0].payload):null;});
      const already=existing?.articles||[];
      const finish=async(metrics:unknown)=>step.do("finish without new articles",RETRY,()=>rpc<boolean>(this.env,"finish_refresh",{p_run:run,p_metrics:metrics}));
      await step.do("verify model and configuration", RETRY, async () => {
        if (this.env.PRICING_MODEL !== this.env.OPENAI_MODEL)
          throw Error("PRICING_NOT_VERIFIED");
        const r = await fetch(
          `https://api.openai.com/v1/models/${encodeURIComponent(this.env.OPENAI_MODEL)}`,
          {
            headers: { Authorization: `Bearer ${this.env.OPENAI_API_KEY}` },
            signal: AbortSignal.timeout(20000),
          },
        );
        if (!r.ok) throw Error("MODEL_UNAVAILABLE");
        return true;
      });
      const candidates: Candidate[] = [],
        events: VerifiedEvent[] = [],
        health: { id: string; ok: boolean; count: number }[] = [];
      for (const source of sources.filter(
        (s) => officialSource(s),
      )) {
        const result = await runTask<SourceResult>(this.env, step, `collect ${source.id}`, {
          kind: "source", run, day, sourceId: source.id, timestamp: event.timestamp.toISOString(),
        });
        candidates.push(...result.news.filter(officialCandidate));
        events.push(...result.events);
        health.push({
          id: source.id,
          ok: result.ok,
          count: result.news.length + result.events.length,
        });
      }
      if (!candidates.length) {if(!health.some(h=>h.ok))throw Error("NO_REACHABLE_SOURCES");return {published:false,checked:await finish({sources:health,collected:0,selected:0,reason:"no_candidates"})};}
      const previous = await step.do("load prior coverage", RETRY, () =>
        db<any[]>(
          this.env,
          `processed?published_day=gte.${shiftDay(day, -7)}&select=id,hash,event_key,published_day,facts&order=published_day.desc,id.asc`,
        ),
      );
      const earlierRejects=await step.do("load unchanged editorial rejections",RETRY,async()=>{const rows=await db<{metrics?:{rejected?:RejectedCandidate[]}}[]>(this.env,`runs?day=eq.${day}&select=metrics&order=started_at.desc&limit=12`);return rows.flatMap(r=>Array.isArray(r.metrics?.rejected)?r.metrics.rejected:[]);});
      const uniqueCandidates = distinctCandidates(candidates);
      const activeRejects=earlierRejects.filter(r=>r.policy===editorialPolicyVersion);
      const prefiltered:{id:string;title:string;code:string}[]=[];
      const eligible=uniqueCandidates.filter(c=>{
        const code=already.some(a=>a.id===`${day}-${c.id.slice(0,18)}`||a.sourceUrl===c.url)?"ALREADY_PUBLISHED_TODAY":previous.some(p=>p.id===c.id&&p.hash===c.hash)?"ALREADY_PROCESSED":rejectedUnchanged(c,activeRejects)?"UNCHANGED_REJECTION":!withinDailyQuotas([...already,c])?"QUOTA_FILLED":"";
        if(code)prefiltered.push({id:c.id,title:c.title.slice(0,220),code});
        return !code;
      }).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
      const collectionMetrics={sources:health,collected:candidates.length,unique:uniqueCandidates.length,eligible:eligible.length,prefiltered,quotaPolicy:"shared-other-20",policy:editorialPolicyVersion};
      // All eligible items enter the queue. Interleave metro and other regions.
      const metro=eligible.filter(c=>c.section==="vancouver"),other=eligible.filter(c=>c.section!=="vancouver");
      const fresh:Candidate[]=[];
      for(let i=0;i<Math.max(metro.length,other.length);i++){if(metro[i])fresh.push(metro[i]);if(other[i])fresh.push(other[i]);}
      if (!fresh.length) return {published:false,checked:await finish({...collectionMetrics,selected:0,attempted:0,rejected:[],excluded:[],unreviewed:0,reason:prefiltered.some(x=>x.code==="QUOTA_FILLED")?"quota_filled":"no_eligible_news"})};
      await step.do("record collection metrics", RETRY, () => db(this.env,`runs?id=eq.${encodeURIComponent(run)}`,{method:"PATCH",body:JSON.stringify({metrics:{...collectionMetrics,selected:0}})}));
      const news: Article[] = [], evidence: unknown[] = [], processed: any[] = [];
      const rejected: RejectedCandidate[] = [];
      const decided=new Set<string>();
      const excluded:{id:string;code:string;reason:string}[]=[];
      let attempted=0,stopCode:string|undefined,queueLimit:string|undefined;
      const batches=reviewBatches(fresh);
      for(let batchIndex=0;batchIndex<batches.length&&!stopCode&&!queueLimit;batchIndex++){
        const pool=batches[batchIndex].filter(c=>{
          if(withinDailyQuotas([...already,...news,c]))return true;
          decided.add(c.id);excluded.push({id:c.id,code:"QUOTA_FILLED",reason:"Regional quota filled before batch"});
          return false;
        });
        if(!pool.length)continue;
        let remaining=pool;
        // Retry omitted IDs once, never silently classify a missing response as low quality.
        for(let pass=0;pass<2&&remaining.length&&!stopCode&&!queueLimit;pass++){
          const elapsed=await step.do(`queue time ${batchIndex}-${pass}`,AI_ONCE,async()=>Date.now()-event.timestamp.getTime());
          if(elapsed>55*60*1000){queueLimit="TIME_LIMIT";break;}
          let ranked:Awaited<ReturnType<typeof rankNewsBatch>>;
          try{ranked=await step.do(`rank queue ${batchIndex}-${pass}`,AI_ONCE,()=>rankNewsBatch(this.env,run,day,remaining,[...processed,...previous]));}
          catch(error){stopCode=taskErrorCode(error);break;}
          for(const selection of ranked.ranked){
            if(decided.has(selection.id))continue;
            const c=remaining.find(x=>x.id===selection.id)!;
            if(!withinDailyQuotas([...already,...news,c])){decided.add(c.id);excluded.push({id:c.id,code:"QUOTA_FILLED",reason:"Regional quota filled"});continue;}
            if(selection.disposition!=="review"){
              decided.add(c.id);
              excluded.push({id:c.id,code:selection.disposition==="duplicate"?"DUPLICATE_EVENT":"NOT_NEWS",reason:selection.reason.slice(0,300)});
              continue;
            }
            if(processed.some(p=>p.event_key===selection.eventKey)||(previous.some(p=>p.event_key===selection.eventKey)&&!selection.significantChange)){
              decided.add(c.id);excluded.push({id:c.id,code:"DUPLICATE_EVENT",reason:"Event key already published without significant change"});continue;
            }
            // A bounded runtime protects the 90-minute database lease and the next refresh.
            if(attempted>=24){queueLimit="ATTEMPT_LIMIT";break;}
            const age=await step.do(`article time ${c.id.slice(0,20)}`,AI_ONCE,async()=>Date.now()-event.timestamp.getTime());
            if(age>55*60*1000){queueLimit="TIME_LIMIT";break;}
            decided.add(c.id);attempted++;
            try {
              const result=await runTask<{ok:true;value:Awaited<ReturnType<typeof writeArticle>>}|{ok:false;code:string;detail?:string[]}>(this.env,step,`write and verify ${c.id.slice(0,20)}`,{kind:"article",run,day,candidate:c});
              if(!result.ok){rejected.push({id:c.id,hash:c.hash,code:result.code,detail:result.detail,policy:editorialPolicyVersion});continue;}
              const report=result.value;
              const article={...report.article,sitePublishedAt:new Date().toISOString()};
              try{validateEdition({date:day,publishedAt:new Date().toISOString(),note:"",articles:[article],events:[]},event.timestamp);}
              catch(error){rejected.push({id:c.id,hash:c.hash,code:"ARTICLE_VALIDATION_FAILED",detail:[String(error).slice(0,300)],policy:editorialPolicyVersion});continue;}
              news.push(article);evidence.push(report.evidence);
              processed.push({id:c.id,hash:c.hash,event_key:selection.eventKey,facts:c.title+"\\n"+c.text.slice(0,5000)});
            }catch(error){
              const code=taskErrorCode(error);
              rejected.push({id:c.id,hash:c.hash,code,policy:editorialPolicyVersion});
              if(isItemFailure(code))continue;
              stopCode=code;break;
            }
          }
          remaining=remaining.filter(c=>!decided.has(c.id));
        }
        if(!stopCode&&!queueLimit)for(const c of remaining){decided.add(c.id);excluded.push({id:c.id,code:"RANK_RESPONSE_MISSING",reason:"No valid classification after two attempts; eligible for later retry"});}
      }
      const metrics={...collectionMetrics,classified:decided.size,attempted,selected:news.length,rejected,excluded,unreviewed:fresh.length-decided.size,queueLimit:queueLimit||null,stopCode:stopCode||null,policy:editorialPolicyVersion};
      if(!news.length){
        if(stopCode){
          await step.do("record stopped editorial metrics",RETRY,()=>db(this.env,`runs?id=eq.${encodeURIComponent(run)}`,{method:"PATCH",body:JSON.stringify({metrics})}));
          throw Error(stopCode);
        }
        return {published:false,checked:await finish({...metrics,reason:queueLimit?"queue_limit_no_approved_news":"no_approved_news"})};
      }
      const publishedEvents: EventItem[] = [];
      // Explicit, verified occurrences; duplicate event URLs are collapsed.
      const grouped = new Map<string, VerifiedEvent>();
      for (const e of events) {
        const old = grouped.get(e.url);
        if (old) {
          old.occurrences.push(
            ...e.occurrences.filter(
              (o) => !old.occurrences.some((x) => x.start === o.start),
            ),
          );
        } else grouped.set(e.url, { ...e, occurrences: [...e.occurrences] });
      }
      try {
      const options = (stopCode||queueLimit)?[]:[...grouped.values()].filter(e=>!existing?.events.some(old=>old.bookingUrl===e.url));
      const ranked = options.length
        ? await step.do("select worthwhile events", AI_ONCE, () =>
            generate(
              this.env,
              run,
              day,
              "select_events",
              z.object({ ids: z.array(z.string()).max(6) }),
              "Select up to six worthwhile Vancouver events from exact candidate IDs. Prefer a useful mix of culture, community, family, affordability and near-term availability. Never invent or alter schedules. Select fewer when quality is low.",
              options.map(({ text, ...e }) => ({
                ...e,
                text: text.slice(0, 700),
              })),
              700,
            ),
          )
        : { ids: [] };
      const uniqueEvents = [...new Set(ranked.ids)]
        .map((id) => options.find((e) => e.id === id))
        .filter((e): e is VerifiedEvent => !!e);
      for (const e of uniqueEvents.slice(0,Math.max(0,6-(existing?.events.length||0)))) {
        const result = await runTask<
          { ok: true; value: EventItem } | { ok: false; code: string }
        >(this.env, step, `event ${e.id.slice(0, 20)}`, {
          kind: "event", run, day, event: e,
        });
        if (!result.ok) {
          rejected.push({ id: e.id, code: result.code });
          continue;
        }
        publishedEvents.push(result.value);
        evidence.push({ event: e });
      }
      } catch(error){stopCode=taskErrorCode(error);}
      const note = [
        already.length+news.length < editionLimit
          ? "فقط گزارش‌های مرتبط و تأییدشده منتشر شده‌اند؛ تعداد خبرها ممکن است در هر بخش متفاوت باشد."
          : "",
        publishedEvents.length < 3
          ? "رویدادهای کمتری با زمان و جزئیات قابل تأیید در دسترس بود."
          : "",
        rejected.length ? "مطالبی که از کنترل کیفیت عبور نکردند، منتشر نشده‌اند." : "",
        health.some((h) => !h.ok)
          ? "برخی منابع هنگام تهیهٔ این نسخه در دسترس نبودند."
          : "",
      ]
        .filter(Boolean)
        .join(" ");
      const edition = validateEdition(
        {
          date: day,
          publishedAt: new Date().toISOString(),
          note,
          articles: news,
          events: publishedEvents,
        },
        event.timestamp,
      );
      const published = await step.do("atomic publication", RETRY, () =>
        rpc<boolean>(this.env, "append_refresh", {
          p_run: run,
          p_day: day,
          p_payload: edition,
          p_evidence: evidence,
          p_processed: processed,
        }),
      );
      await step.do("record metrics", RETRY, () =>
        db(this.env, `runs?id=eq.${encodeURIComponent(run)}`, {
          method: "PATCH",
          body: JSON.stringify({
            metrics: {
              ...metrics,
              stopCode:stopCode||null,
              events: publishedEvents.length,
              searchCalls: 0,
            },
          }),
        }),
      );
      return { published, day };
    } catch (error) {
      const code = taskErrorCode(error);
      await step.do("record failure", RETRY, () =>
        rpc(this.env, "fail_run", { p_run: run, p_code: code }),
      );
      throw Error(code);
    }
  }
}
async function owner(request: Request, env: Env) {
  if (!env.OWNER_TOKEN || env.OWNER_TOKEN.length < 32) return false;
  const input = request.headers.get("Authorization") || "";
  const enc = new TextEncoder();
  const a = await crypto.subtle.digest("SHA-256", enc.encode(input)),
    b = await crypto.subtle.digest(
      "SHA-256",
      enc.encode(`Bearer ${env.OWNER_TOKEN}`),
    );
  let diff = 0;
  const aa = new Uint8Array(a),
    bb = new Uint8Array(b);
  for (let i = 0; i < aa.length; i++) diff |= aa[i] ^ bb[i];
  return diff === 0;
}
const json = (x: unknown, status = 200) =>
  Response.json(x, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  });
export default {
  async scheduled(event: ScheduledController, env: Env, ctx: ExecutionContext) {
    const now = new Date(event.scheduledTime);
    if(event.cron === "*/15 * * * *") { ctx.waitUntil(refreshStoryImages(env,now).catch(()=>console.error("IMAGE_REFRESH_FAILED"))); return; }
    const slot = refreshSlot(now);
    if (env.UPDATES_PAUSED === "true" || !slot) return;
    const day = localDay(now);
    ctx.waitUntil((async () => {
      const locks = await db<{ expires_at: string | null }[]>(env, "job_lock?id=eq.1&select=expires_at");
      if (locks[0]?.expires_at && Date.parse(locks[0].expires_at) > Date.now()) return;
      // Deterministic ID prevents repeated work in a single hourly slot.
      await env.DAILY.createBatch([{ id: `refresh-${day}-${slot}`, params: { day } }]);
    })().catch(() => console.error("SCHEDULED_RETRY_FAILED")));
  },
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    try {
      if (url.pathname === "/api/contact" && request.method === "GET") return json({email:publicContactEmail(env.CONTACT_EMAIL)});
      if (url.pathname === "/api/health")
        return json({
          service: "vanrooz",
          configured: !!env.SUPABASE_URL,
          databaseReadConfigured: !!env.SUPABASE_URL && !!env.SUPABASE_PUBLISHABLE_KEY,
          updatesPaused: env.UPDATES_PAUSED === "true",
          imageAIConfigured: !!env.AI,
        });
      if (url.pathname.startsWith("/api/admin/")) {
        if (!(await owner(request, env)))
          return json({ error: "UNAUTHORIZED" }, 401);
        if (url.pathname === "/api/admin/status" && request.method === "GET")
          return json({
            runs: await db(env, "runs?order=started_at.desc&limit=15"),
            usage: await db(
              env,
              `usage_ledger?day=gte.${localDay().slice(0, 7)}-01&select=day,model,reserved_usd,actual_usd,input_tokens,output_tokens,state`,
            ),
          });
        if (url.pathname === "/api/admin/run" && request.method === "POST") {
          if (env.UPDATES_PAUSED === "true")
            return json({ error: "UPDATES_PAUSED" }, 409);
          const day = localDay();
          const id = `manual-${day}-${crypto.randomUUID()}`;
          await env.DAILY.create({ id, params: { day } });
          return json({ id, day }, 202);
        }
        return json({ error: "NOT_FOUND" }, 404);
      }
      if (url.pathname === "/api/city-events" && request.method === "GET") {
        const rows = await db<{payload:unknown}[]>(env, `city_event_catalog?status=eq.verified&last_day=gte.${localDay()}&select=payload&order=last_day.asc&limit=200`, {}, false);
        return json({events:rows.map(r=>r.payload)});
      }
      if (url.pathname === "/api/feed" && request.method === "GET") {
        if (!env.SUPABASE_URL) return json({ editions: [], dates: [], latest: null, status: "unconfigured" });
        const rows = await db<{day:string;payload:unknown}[]>(env, `editions?day=lte.${localDay()}&select=day,payload&order=day.desc&limit=10`, {}, false);
        return json({ editions: await attachStoryImages(env,rows.map(r=>r.payload)), dates: rows.map(r=>r.day), latest: rows[0]?.day || null, status: rows.length ? "published" : "missing" });
      }
      if (
        url.pathname.startsWith("/api/editions/") &&
        request.method === "GET"
      ) {
        const day = url.pathname.split("/").pop()!;
        if (!validDay(day)) return json({ error: "INVALID_DATE" }, 400);
        if (!env.SUPABASE_URL)
          return json({
            edition: null,
            dates: [],
            latest: null,
            status: "unconfigured",
          });
        const [rows, calendar, latest] = await Promise.all([
          db<any[]>(env, `editions?day=eq.${day}&select=payload`, {}, false),
          db<any[]>(
            env,
            `editions?day=lte.${localDay()}&select=day&order=day.desc&limit=10`,
            {},
            false,
          ),
          db<any[]>(
            env,
            "editions?select=day&order=day.desc&limit=1",
            {},
            false,
          ),
        ]);
        let state = "missing";
        if (rows.length) state = "published";
        else {
          const runs = await db<any[]>(
            env,
            `runs?day=eq.${day}&select=state&order=started_at.desc&limit=1`,
          );
          state = runs[0]?.state || "missing";
        }
        return json({
          edition: rows[0] ? (await attachStoryImages(env,[rows[0].payload]))[0] : null,
          dates: calendar.map((x) => x.day),
          latest: latest[0]?.day || null,
          status: state,
        });
      }
      if (url.pathname.startsWith("/api/"))
        return json({ error: "NOT_FOUND" }, 404);
      const rendered = await seoResponse(request,env);
      if(rendered) return request.method==="HEAD"?new Response(null,{status:rendered.status,headers:rendered.headers}):rendered;
      return env.ASSETS.fetch(request);
    } catch (error) {
      const safeCode =
        error instanceof Error &&
        /^(DATABASE_HTTP_[0-9]{3}|DATABASE_UNCONFIGURED)$/.test(error.message)
          ? error.message
          : "INTERNAL_ERROR";
      console.error("PUBLIC_API_FAILURE", safeCode);
      return json({ error: "SERVICE_UNAVAILABLE" }, 503);
    }
  },
} satisfies ExportedHandler<Env>;
