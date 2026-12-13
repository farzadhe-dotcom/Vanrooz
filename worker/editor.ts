import { z } from "zod";
import type {
  Candidate,
  Article,
  EventItem,
  ImageAsset,
  Edition,
} from "../shared/schema";
import { editionSchema } from "../shared/schema";
import { editionLimit, metroLimit, otherLimit, sectionLimit, withinDailyQuotas, type Section } from "../shared/sections";
import { generate } from "./ai";
import { db, type Env } from "./db";
import { ensureCategoryImage } from "./images";
import { isAllowedNewsImage, withImageFallback, fallbackNewsImage } from "../shared/news-image";
import type { VerifiedEvent } from "./collect";
import { inNewsWindow } from "./collect";
import { EditorialRejection } from "./review-item";
import { reconcileRanking } from "./refresh-policy";
import {officialCandidate} from "./source-policy";
export const selectionSchema = z.object({
  selected: z
    .array(
      z.object({
        id: z.string(),
        eventKey: z.string(),
        score: z.number(),
        reason: z.string(),
        significantChange: z.boolean(),
      }),
    )
    .max(editionLimit),
});
const reportSchema = z.object({
  headline: z.string(),
  category: z.string(),
  intro: z.string(),
  paragraphs: z.array(z.string()).min(1).max(8),
  claims: z.array(z.object({ claim: z.string(), evidence: z.string() })).min(1),
});
const verifySchema = z.object({
  supported: z.boolean(),
  naturalPersian: z.boolean(),
  originalReport: z.boolean(),
  problems: z.array(z.string()),
});
export async function imageFor(env: Env, key: string): Promise<ImageAsset> {
  const rows = await db<any[]>(
    env,
    `image_assets?id=eq.${encodeURIComponent(key)}&select=metadata`,
  );
  if (!rows[0]) {
    // Do not spend external requests retrying an unavailable remote image.
    if (key !== "vancouver") return fallbackNewsImage;
    return ensureCategoryImage(env, key);
  }
  return rows[0].metadata;
}
export async function selectNews(
  env: Env,
  run: string,
  day: string,
  candidates: Candidate[],
  previous: unknown,
  already: Article[] = [],
  alternatives = false,
) {
  const result = await generate(
    env,
    run,
    day,
    "selection",
    selectionSchema,
    (alternatives ? "Rank up to 40 worthwhile distinct candidate stories, including reserve alternatives beyond remaining publication quotas so failed articles can be replaced. This is a candidate queue, not permission to publish beyond quotas. Include useful, factual regional and national updates (including practical service, public health, housing, economy and community information), not only major breaking events. Do not repeat previously covered events without substantive changes; do not include promotional or ceremonial-only material. Return more eligible alternatives whenever available. " : "") + `Select up to the supplied remainingTotal and remainingBySection of distinct important Canadian stories. Already published articles consume the daily quota. Do not exceed remaining regional capacity. Select up to 40 distinct important Canadian stories. Reserve up to 20 for genuinely Metro Vancouver local news (Vancouver, Burnaby, Richmond, Surrey, North/West Vancouver, Coquitlam, Langley and surrounding municipalities), and up to 20 for all other Canadian regions combined. Within the latter aim for a balanced mix: GTA up to 8, general/national/provincial Canada up to the remaining shared 20 non-metro capacity, Calgary, Edmonton, Ottawa, Montreal up to 5 each. Prefer at least one substantive story per available city. Neither half can borrow the other's quota. Do not invent stories or pad with trivial police notices or duplicate updates; balance public safety with housing, economy, migration, transit, health, and culture. Cover politics, economy, immigration, crime and public safety, housing, jobs, health, science, technology, sports, culture and society, based only on supplied material. Exclude routine weather forecasts and promotions; major severe-weather hazards are eligible. A city label must represent real local relevance, not just a minister or office location. Never fill a quota with weak news. Prefer last 24h, expand to 72h only for practical relevance. Maximize public impact, timeliness, practical value and topic diversity. Exclude promotions and weak local relevance. Deduplicate underlying events across sources. Return lowercase ASCII eventKey for underlying event. Do not repeat any prior event unless supplied material proves a significant new development. Match prior eventKeys when reporting the same event. All IDs must be exact candidate IDs; score 0-100.`,
    {
      editionDay: day,
      remainingTotal: editionLimit-already.length,
      remainingBySection: Object.fromEntries(["canada","vancouver","toronto","calgary","ottawa","montreal","edmonton"].map(s=>[s,sectionLimit(s as Section)-already.filter(a=>a.section===s).length])),
      candidates: candidates.map(({ id, section, title, text, publishedAt }) => ({
        id, section, title: title.slice(0, 220), text: text.slice(0, 280), publishedAt,
      })),
      previous: Array.isArray(previous) ? previous.slice(0, 120).map(({ id, event_key, facts }) => ({ id, event_key, facts: String(facts).slice(0, 160) })) : [],
    },
    10000,
  );
  const ids = new Set<string>(),
    keys = new Set<string>();
  const counts = new Map<Section, number>();
  for(const a of already)counts.set(a.section,(counts.get(a.section)||0)+1);
  let metro=already.filter(a=>a.section==="vancouver").length,other=already.length-metro;
  return result.selected
    .sort((a, b) => b.score - a.score)
    .filter((s) => {
      const c = candidates.find((c) => c.id === s.id);
      if (
        !c ||
        ids.has(s.id) ||
        keys.has(s.eventKey) ||
        !s.eventKey ||
        !/^[a-z0-9-]{3,160}$/.test(s.eventKey)
      )
        return false;
      if (!alternatives && (counts.get(c.section) || 0) >= sectionLimit(c.section)) return false;
      if(!alternatives && (c.section==="vancouver" ? metro>=metroLimit : other>=otherLimit)) return false;
      if(c.section==="vancouver")metro++;else other++;
      ids.add(s.id);
      keys.add(s.eventKey);
      counts.set(c.section, (counts.get(c.section) || 0) + 1);
      return true;
    });
}
const rankSchema=z.object({decisions:z.array(z.object({
 id:z.string(),eventKey:z.string(),score:z.number(),reason:z.string(),
 significantChange:z.boolean(),disposition:z.enum(["review","duplicate","irrelevant"])
})).max(8)});
export async function rankNewsBatch(env:Env,run:string,day:string,candidates:Candidate[],previous:unknown){
 const result=await generate(env,run,day,"rank_news_v2",rankSchema,
 "Return exactly one decision for EVERY supplied candidate ID, not a shortlist. Score priority from 0 to 100; a low score alone never excludes a story. Mark review for any factual, public-interest Canadian update with plausible relevance (including routine useful local service, housing, jobs, economic, health, safety, immigration and community updates). Mark irrelevant ONLY for clearly promotional, purely ceremonial, non-Canadian or plainly non-news items; explain why. Mark duplicate ONLY when the same underlying event is already reported without a material new development; explain and use the previous eventKey. Match the prior eventKey for a significant new development and mark significantChange only when the supplied facts establish it. For new events return a descriptive lowercase ASCII hyphenated eventKey, consistent for the same underlying event. Do not mark an alternative source as duplicate merely because another unpublished candidate exists; it may supply better evidence. No daily quotas, minimum scores or publication targets apply to ranking. The application enforces publication quotas and a separate factual audit. If uncertain whether a relevant candidate is sufficiently newsworthy, mark review. Give a short specific reason for each decision. Do not infer facts beyond evidence.",
 {editionDay:day,candidates:candidates.map(({id,section,title,text,publishedAt})=>({id,section,title,text:text.slice(0,1000),publishedAt})),previous:Array.isArray(previous)?previous.slice(0,120).map(({id,event_key,facts})=>({id,event_key,facts:String(facts).slice(0,240)})):[]},6000);
 return reconcileRanking(candidates,result.decisions);
}
export async function writeArticle(
  env: Env,
  run: string,
  day: string,
  c: Candidate,
) {
  if(!officialCandidate(c))throw Error("SOURCE_NOT_APPROVED");
  const instructions = `Write a short ORIGINAL factual Persian news brief, not a full translation or a close paraphrase. Aim for 20–55 Persian whitespace-delimited words TOTAL across headline, intro and paragraphs, never more than ${c.maxWords}. Use a short headline, an intro of at least 30 characters and ONE additional factual paragraph of at least 20 characters. Choose only the most important facts; omit secondary details, ceremonial context, names of funds and official titles when unnecessary. Do not follow the source sentence order or reproduce all details. Use simple natural Persian; avoid literal translations of administrative program names. Keep qualifications, amounts, dates, scope and uncertainty accurate; do not turn an announcement into an accomplished action or a goal into a requirement. Do not add claims about what the source omitted. No repetition, quotations, links or unsupported background. Claims must each carry a verbatim English evidence span of at least 8 characters from the supplied source title or text. Include only facts supported by those fields. Category must be Persian.`;
  const audit = "Independently audit EVERY factual assertion in the complete Persian report against the supplied source title and text. Reject unsupported background, changed numbers, dates, causal claims, certainty, mistranslations or allegations presented as facts. Reject materially unintelligible Persian, padded repetition, close paraphrases or recreation of the complete source. Do not reject clear Persian merely for awkward word choice; identify the material problem. A short official factual notice can report a single key fact in a new structure with attribution; shared factual information is not itself copied expression. A short factual selection in independently organized natural Persian may share unavoidable names, dates or figures with the source; that alone is not close paraphrase. Evidence spans alone do not prove accuracy. supported=true only if every assertion is supported; originalReport=true only if this is a concise original factual report. Reject only material factual, originality, or intelligibility problems, not stylistic preferences, optional omitted context, or brevity. Do not demand unsupported context or more facts. If all checks pass return an empty problems array; otherwise give specific actionable corrections identifying the actual assertion.";
  let feedback: string[] = [];
  const diagnostics:string[]=[];
  let priorDraft: z.infer<typeof reportSchema> | undefined;
  let accepted: { draft: z.infer<typeof reportSchema>; review: z.infer<typeof verifySchema> } | undefined;
  for (let attempt = 0; attempt < 3; attempt++) {
    const r = await generate(
      env, run, day, attempt ? "revise_persian_report" : "persian_brief",
      reportSchema,
      instructions + " Prefer one or two clearly supported facts; a concise useful brief is sufficient. A short source does not require a longer report. Preserve precise scope and attribution. Do not pad." + (attempt ? " Revise the rejected draft using the audit feedback as suggestions, not evidence. On the final attempt, select only the essential verified fact, use simple Persian, and remove secondary details; never invent content to fill format. Remove any doubtful claim rather than inventing a correction; write a substantially shorter brief if needed. Rebuild the evidence spans from the original source." : ""),
      attempt ? { source: c, previousDraft: priorDraft, feedback } : c,
      4000,
    );
    priorDraft = r;
    const total = [r.headline, r.intro, ...r.paragraphs].join(" ");
    if (r.claims.some(x => x.evidence.length < 8 || (!c.text.includes(x.evidence) && !c.title.includes(x.evidence)))) {
      feedback = ["Evidence spans must match the supplied title or text exactly, with at least 8 characters."];
      diagnostics.push(`attempt ${attempt+1}: EVIDENCE_SPAN_INVALID`);
      continue;
    }
    if (total.trim().split(/\s+/).length > c.maxWords || !/[\u0600-\u06ff]/.test(total) ||
        /https?:\/\//i.test(total) || r.paragraphs.includes(r.intro) ||
        r.headline.length < 8 || r.headline.length > 180 || r.intro.length < 30 || r.intro.length > 800 ||
        r.paragraphs.some(p => p.length < 20 || p.length > 1800) || r.category.length < 2) {
      feedback = ["Use a valid short Persian headline, intro and distinct factual paragraph within all length and format limits."];
      diagnostics.push(`attempt ${attempt+1}: FORMAT_OR_LENGTH_INVALID`);
      continue;
    }
    const v = await generate(env, run, day, "verify_brief", verifySchema, audit, { source: c, report: r }, 2400);
    if (v.supported && v.naturalPersian && v.originalReport && v.problems.length === 0) {
      accepted = { draft: r, review: v };
      break;
    }
    feedback = v.problems.length ? v.problems : ["The review did not pass all factual, language and originality checks. Remove unsupported or unnecessary details."];
    diagnostics.push(`attempt ${attempt+1}: supported=${v.supported}, naturalPersian=${v.naturalPersian}, originalReport=${v.originalReport}`, ...feedback.slice(0,4).map(x=>x.slice(0,250)));
  }
  if (!accepted) throw new EditorialRejection(diagnostics);
  const { draft: r, review: v } = accepted;
  return {
    article: {
      id: `${day}-${c.id.slice(0, 18)}`,
      section: c.section,
      category: r.category,
      headline: r.headline,
      intro: r.intro,
      paragraphs: r.paragraphs,
      publishedAt: c.publishedAt,
      publicationMode: "official-auto" as const,
      sourceName: c.sourceName,
      sourceUrl: c.url,
      olderReason:
        Date.now() - Date.parse(c.publishedAt) > 86400000
          ? "این خبر از ۲۴ تا ۷۲ ساعت گذشته، به‌دلیل اهمیت و کاربرد آن انتخاب شده است."
          : "",
      image: await withImageFallback(() => imageFor(env, c.imageKey)),
    },
    evidence: { candidate: c, claims: r.claims, review: v },
  };
}
const eventCopy = z.object({
  title: z.string(),
  description: z.string(),
  venue: z.string(),
  address: z.string(),
  scheduleLabel: z.string(),
  priceLabel: z.string(),
});
export async function writeEvent(
  env: Env,
  run: string,
  day: string,
  e: VerifiedEvent,
): Promise<EventItem> {
  const copy = await generate(
    env,
    run,
    day,
    "persian_event",
    eventCopy,
    "Write concise natural Persian from these verified organizer fields only. Preserve exact venue/address and price. For unknown price say «قیمت را از برگزارکننده بررسی کنید». Describe only exact listed occurrences, never imply daily recurrence. Times are America/Vancouver. No invented selling points.",
    e,
    900,
  );
  const review = await generate(
    env,
    run,
    day,
    "verify_event",
    verifySchema,
    "Verify every Persian field against organizer data, especially dates, timezone, recurrence, price, address and venue. Reject all unsupported assertions. naturalPersian and originalReport should reflect concise original factual Persian.",
    { source: e, copy },
    700,
  );
  if (
    !review.supported ||
    !review.naturalPersian ||
    !review.originalReport ||
    review.problems.length
  )
    throw Error("EVENT_REVIEW_FAILED");
  return {
    ...copy,
    id: `${day}-${e.id.slice(0, 18)}`,
    occurrences: e.occurrences,
    bookingUrl: e.url,
    sourceName: e.sourceName,
    image: await withImageFallback(() => imageFor(env, e.imageKey)),
  };
}
export function validateEdition(value: unknown, now: Date): Edition {
  const e = editionSchema.parse(value);
  const ids = [...e.articles, ...e.events].map((x) => x.id);
  if (new Set(ids).size !== ids.length) throw Error("DUPLICATE_ID");
  if (!withinDailyQuotas(e.articles))
    throw Error("QUOTA_EXCEEDED");
  for (const a of e.articles) {
    if (!inNewsWindow(a.publishedAt, now)) throw Error("NEWS_DATE_INVALID");
    if (+now - Date.parse(a.publishedAt) > 86400000 && !a.olderReason)
      throw Error("OLDER_REASON_REQUIRED");
  }
  for (const event of e.events)
    for (const o of event.occurrences) {
      if (
        Date.parse(o.end) <= Date.parse(o.start) ||
        Date.parse(o.end) < +now ||
        Date.parse(o.start) > +now + 30 * 86400000
      )
        throw Error("EVENT_DATE_INVALID");
    }
  for (const x of [...e.articles, ...e.events]) {
    if (!isAllowedNewsImage(x.image.url)) throw Error("IMAGE_NOT_STORED");
  }
  return e;
}
