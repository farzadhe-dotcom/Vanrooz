import {beforeAll,afterAll,it,expect} from "vitest";
import {PGlite} from "@electric-sql/pglite";
import {readFileSync} from "node:fs";
const pg=new PGlite();
beforeAll(async()=>{await pg.exec("create role anon;create role authenticated;create role service_role bypassrls;create schema storage;create table storage.buckets(id text primary key,name text,public boolean,file_size_limit integer,allowed_mime_types text[]);");for(const f of ["supabase/migrations/20260928213455_vanrooz_initial.sql","docs/three-hour-refresh.sql","docs/manual-news-approval.sql"])await pg.exec(readFileSync(f,"utf8"));},30000);
afterAll(()=>pg.close());
it("keeps unapproved drafts private and atomically publishes only exact approved draft",async()=>{
 const payload={section:"vancouver",category:"خبر",headline:"عنوان خبر آزمایشی محلی",intro:"این مقدمه آزمایشی است و فقط برای بررسی سازوکار انتشار نوشته شده است.",paragraphs:["این متن آزمایشی هیچ رویداد واقعی را گزارش نمی کند."],publishedAt:"2026-01-01T00:00:00Z",sourceName:"Test Media",sourceAuthor:"Test Author",sourceUrl:"https://example.com/news/test",primarySourceName:"Test Primary",primarySourceUrl:"https://example.org/notice/test"};
 const verification={facts:"Synthetic independent verification note for regression test only.",termsReview:"Synthetic test fixture only.",primaryChecked:true,independentDraft:true,authorChecked:true};
 await pg.exec("set role service_role");
 await expect(pg.query("select public.submit_manual_news($1,$2)",[JSON.stringify(payload),JSON.stringify({...verification,primaryChecked:false})])).rejects.toThrow();
 const r=await pg.query<{draft:{id:string,digest:string,status:string}}>("select public.submit_manual_news($1,$2) as draft",[JSON.stringify(payload),JSON.stringify(verification)]);const d=r.rows[0].draft;expect(d.status).toBe("pending");expect((await pg.query("select * from public.articles")).rows).toHaveLength(0);
 await pg.exec("set role anon");await expect(pg.query("select public.list_manual_news()")).rejects.toThrow();await expect(pg.query("select public.approve_manual_news($1,$2)",[d.id,d.digest])).rejects.toThrow();await pg.exec("set role service_role");
 await expect(pg.query("select public.approve_manual_news($1,$2)",[d.id,"wrong"])).rejects.toThrow();
 expect((await pg.query("select * from public.articles")).rows).toHaveLength(0);
 await pg.query("select public.approve_manual_news($1,$2)",[d.id,d.digest]);
 const rows=(await pg.query<{payload:any}>("select payload from public.articles")).rows;expect(rows).toHaveLength(1);expect(rows[0].payload.publicationMode).toBe("manual-approved");expect(rows[0].payload.sourceAuthor).toBe("Test Author");expect(rows[0].payload.primarySourceUrl).toBe(payload.primarySourceUrl);await pg.query("select public.approve_manual_news($1,$2)",[d.id,d.digest]);expect((await pg.query("select * from public.articles")).rows).toHaveLength(1);await pg.exec("reset role");
},30000);
