-- Additive, private manual queue. No public draft access. Never called by scheduler.
begin;
create schema if not exists editorial_private;
revoke all on schema editorial_private from public,anon,authenticated;
grant usage on schema editorial_private to service_role;
create table if not exists editorial_private.manual_news(
 id uuid primary key default gen_random_uuid(),
 payload jsonb not null,
 verification jsonb not null,
 digest text not null,
 status text not null default 'pending' check(status in ('pending','published','rejected')),
 created_at timestamptz not null default now(),
 approved_at timestamptz,
 published_article_id text
);
alter table editorial_private.manual_news enable row level security;
revoke all on editorial_private.manual_news from public,anon,authenticated;
grant select,insert,update on editorial_private.manual_news to service_role;
create or replace function public.submit_manual_news(p_payload jsonb,p_verification jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare d editorial_private.manual_news; clean jsonb;
begin
 if jsonb_typeof(p_payload) is distinct from 'object' or jsonb_typeof(p_verification) is distinct from 'object' then raise exception 'INVALID_DRAFT'; end if;
 if coalesce(p_payload->>'section','') not in ('canada','vancouver','toronto','calgary','ottawa','montreal','edmonton')
 or length(coalesce(p_payload->>'headline','')) not between 8 and 180
 or length(coalesce(p_payload->>'intro','')) not between 30 and 800
 or length(coalesce(p_payload->>'category','')) not between 2 and 100
 or length(coalesce(p_payload->>'sourceName','')) not between 1 and 250
 or length(coalesce(p_payload->>'sourceAuthor','')) not between 1 and 250
 or length(coalesce(p_payload->>'primarySourceName','')) not between 1 and 250
 or coalesce(p_payload->>'sourceUrl','') !~ '^https://[^ /@]+/'
 or coalesce(p_payload->>'primarySourceUrl','') !~ '^https://[^ /@]+/'
 or p_payload->>'sourceUrl'=p_payload->>'primarySourceUrl'
 or coalesce(p_payload->>'publishedAt','') !~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$'
 or (p_payload->>'publishedAt')::timestamptz>now()
 or jsonb_typeof(p_payload->'paragraphs') is distinct from 'array'
 then raise exception 'INVALID_DRAFT'; end if;
 if jsonb_array_length(p_payload->'paragraphs') not between 1 and 2 or exists(select 1 from jsonb_array_elements(p_payload->'paragraphs') x where jsonb_typeof(x)<>'string' or length(x#>>'{}') not between 20 and 800) then raise exception 'INVALID_DRAFT'; end if;
 if length(coalesce(p_verification->>'facts','')) not between 20 and 2000
 or length(coalesce(p_verification->>'termsReview','')) not between 10 and 2000
 or p_verification->>'primaryChecked' is distinct from 'true'
 or p_verification->>'independentDraft' is distinct from 'true'
 or p_verification->>'authorChecked' is distinct from 'true'
 then raise exception 'VERIFICATION_REQUIRED'; end if;
 clean=jsonb_build_object('section',p_payload->>'section','category',p_payload->>'category','headline',p_payload->>'headline','intro',p_payload->>'intro','paragraphs',p_payload->'paragraphs','publishedAt',p_payload->>'publishedAt','sourceName',p_payload->>'sourceName','sourceAuthor',p_payload->>'sourceAuthor','sourceUrl',p_payload->>'sourceUrl','primarySourceName',p_payload->>'primarySourceName','primarySourceUrl',p_payload->>'primarySourceUrl');
 if length(regexp_replace((clean->>'headline')||' '||(clean->>'intro')||' '||(select string_agg(x,' ') from jsonb_array_elements_text(clean->'paragraphs') x),'\s+',' ','g'))>1800 then raise exception 'DRAFT_TOO_LONG'; end if;
 if (select count(*) from regexp_split_to_table(trim((clean->>'headline')||' '||(clean->>'intro')||' '||(select string_agg(x,' ') from jsonb_array_elements_text(clean->'paragraphs') x)),'\s+') w)>100 then raise exception 'DRAFT_TOO_LONG'; end if;
 if exists(select 1 from public.articles where payload->>'sourceUrl'=clean->>'sourceUrl') then raise exception 'ALREADY_PUBLISHED'; end if;
 insert into editorial_private.manual_news(payload,verification,digest) values(clean,p_verification,md5(clean::text||p_verification::text)) returning * into d;
 return jsonb_build_object('id',d.id,'digest',d.digest,'status',d.status,'payload',d.payload);
end $$;
create or replace function public.list_manual_news() returns jsonb
language sql security invoker set search_path='' as $$
 select coalesce(jsonb_agg(to_jsonb(d) order by d.created_at desc),'[]'::jsonb) from (select * from editorial_private.manual_news order by created_at desc limit 100) d
$$;
create or replace function public.approve_manual_news(p_id uuid,p_digest text) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare d editorial_private.manual_news; pub_day date=(now() at time zone 'America/Vancouver')::date; run_id text; article_id text; article jsonb; ep jsonb;
begin
 select * into d from editorial_private.manual_news where id=p_id for update;
 if not found or d.digest is distinct from p_digest or d.digest is distinct from md5(d.payload::text||d.verification::text) then raise exception 'DRAFT_NOT_FOUND_OR_CHANGED'; end if;
 if d.status='published' then return jsonb_build_object('status','published','id',d.published_article_id); end if;
 if d.status<>'pending' then raise exception 'DRAFT_NOT_PENDING'; end if;
 run_id='manual-approved-'||p_id::text;
 if not public.claim_refresh(run_id,pub_day) then raise exception 'NEWS_JOB_BUSY'; end if;
 if exists(select 1 from public.articles where payload->>'sourceUrl'=d.payload->>'sourceUrl' or payload->>'sourceUrl'=d.payload->>'primarySourceUrl') then raise exception 'ALREADY_PUBLISHED'; end if;
 article_id=pub_day::text||'-'||substr(replace(p_id::text,'-',''),1,18);
 article=d.payload||jsonb_build_object('id',article_id,'publicationMode','manual-approved','sitePublishedAt',to_char(now() at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),'olderReason',case when (d.payload->>'publishedAt')::timestamptz < now()-interval '24 hours' then 'این گزارش با بررسی منبع و تأیید سردبیر منتشر شده است.' else '' end,'image',jsonb_build_object('url','https://parsivancouver.com/photos/news-brief.svg','alt','طرح گرافیکی پارسی ونکوور؛ تصویر واقعی خبر نیست','creator','پارسی ونکوور','sourceUrl','https://parsivancouver.com/photos/news-brief.svg','licence','طرح اختصاصی','licenceUrl','https://parsivancouver.com/photos/news-brief.svg','related',false,'changes',''));
 ep=jsonb_build_object('date',pub_day::text,'publishedAt',article->>'sitePublishedAt','note','','articles',jsonb_build_array(article),'events','[]'::jsonb);
 if not public.append_refresh(run_id,pub_day,ep,jsonb_build_array(jsonb_build_object('manualDraftId',p_id,'verification',d.verification,'approvalDigest',d.digest)), '[]'::jsonb) then raise exception 'PUBLICATION_FAILED'; end if;
 update editorial_private.manual_news set status='published',approved_at=now(),published_article_id=article_id where id=p_id;
 update public.runs set metrics=jsonb_build_object('policy','manual-approved','selected',1,'manualDraftId',p_id) where id=run_id;
 return jsonb_build_object('status','published','id',article_id);
end $$;
create or replace function public.reject_manual_news(p_id uuid,p_digest text) returns boolean
language plpgsql security invoker set search_path='' as $$
begin
 update editorial_private.manual_news set status='rejected' where id=p_id and digest=p_digest and status='pending';
 return found;
end $$;
revoke all on function public.submit_manual_news(jsonb,jsonb),public.list_manual_news(),public.approve_manual_news(uuid,text),public.reject_manual_news(uuid,text) from public,anon,authenticated;
grant execute on function public.submit_manual_news(jsonb,jsonb),public.list_manual_news(),public.approve_manual_news(uuid,text),public.reject_manual_news(uuid,text) to service_role;
notify pgrst,'reload schema';
commit;
