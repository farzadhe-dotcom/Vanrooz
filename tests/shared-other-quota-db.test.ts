import {beforeAll,afterAll,it,expect} from "vitest";import {PGlite} from "@electric-sql/pglite";import {readFileSync} from "node:fs";
const pg=new PGlite();
beforeAll(async()=>{await pg.exec("create role anon;create role authenticated;create role service_role bypassrls;create schema storage;create table storage.buckets(id text primary key,name text,public boolean,file_size_limit integer,allowed_mime_types text[]);");for(const f of ["supabase/migrations/20260928213455_vanrooz_initial.sql","docs/three-hour-refresh.sql","docs/shared-other-quota.sql"])await pg.exec(readFileSync(f,"utf8"));},30000);
afterAll(()=>pg.close());
it("accepts ninth and twentieth Canada story, blocks twenty-first non-metro and keeps twenty Metro slots",async()=>{
 await pg.exec("set role service_role");
 const day="2026-12-13";
 const articles=(n:number,section:string,offset=0)=>Array.from({length:n},(_,i)=>({id:section+"-"+(i+offset),section,headline:"عنوان آزمایشی خبر",intro:"این مقدمه آزمایشی برای آزمون انتشار در بانک اطلاعاتی است.",paragraphs:["این یک آزمایش است نه خبر واقعی."],image:{url:"https://example.com/image"}}));
 const append=async(run:string,items:unknown[])=>{await pg.query("select public.claim_refresh($1,$2)",[run,day]);return pg.query("select public.append_refresh($1,$2,$3,$4,$5) as ok",[run,day,JSON.stringify({date:day,publishedAt:day+"T12:00:00Z",articles:items,events:[],note:""}),"[]","[]"]);};
 await append("first",articles(8,"canada"));await append("ninth",articles(1,"canada",8));await append("twenty",articles(11,"canada",9));
 await expect(append("overflow",articles(1,"calgary"))).rejects.toThrow("QUOTA_OR_DUPLICATE");await pg.exec("select public.fail_run('overflow','TEST')");
 await append("metro",articles(20,"vancouver"));expect((await pg.query("select * from public.articles")).rows).toHaveLength(40);
 await pg.exec("reset role");
},30000);