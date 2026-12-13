-- New service-only RPCs; old daily publication functions remain intact for rollback.
begin;
create or replace function public.claim_refresh(p_id text,p_day date) returns boolean
language plpgsql security invoker set search_path='' as $$
declare l public.job_lock; begin
 select * into l from public.job_lock where id=1 for update;
 if exists(select 1 from public.runs where id=p_id and state='published') then return false; end if;
 if l.owner=p_id and l.expires_at>now() then return true; end if;
 if l.expires_at>now() then return false; end if;
 if l.owner is not null then update public.runs set state='failed',error_code='LOCK_EXPIRED',finished_at=now() where id=l.owner and state='running'; end if;
 update public.job_lock set owner=p_id,expires_at=now()+interval '90 minutes' where id=1;
 insert into public.runs(id,day,state) values(p_id,p_day,'running') on conflict(id) do update set state='running',error_code=null,finished_at=null;
 return true;
end $$;
create or replace function public.finish_refresh(p_run text,p_metrics jsonb) returns boolean
language plpgsql security invoker set search_path='' as $$
begin
 perform 1 from public.job_lock where id=1 for update;
 if exists(select 1 from public.runs where id=p_run and state='published') then return true; end if;
 if not exists(select 1 from public.job_lock where id=1 and owner=p_run and expires_at>now()) then raise exception 'LOCK_LOST'; end if;
 update public.runs set state='published',metrics=p_metrics||'{"noChanges":true}'::jsonb,finished_at=now() where id=p_run and state='running';
 update public.job_lock set owner=null,expires_at=null where id=1 and owner=p_run;
 return true;
end $$;
create or replace function public.append_refresh(p_run text,p_day date,p_payload jsonb,p_evidence jsonb,p_processed jsonb) returns boolean
language plpgsql security invoker set search_path='' as $$
declare x jsonb; old_payload jsonb; merged_articles jsonb; merged_events jsonb; result_payload jsonb; begin
 perform 1 from public.job_lock where id=1 for update;
 if exists(select 1 from public.runs where id=p_run and state='published') then return true; end if;
 if not exists(select 1 from public.job_lock where id=1 and owner=p_run and expires_at>now()) or not exists(select 1 from public.runs where id=p_run and day=p_day and state='running') then raise exception 'LOCK_LOST'; end if;
 if p_payload->>'date' is distinct from p_day::text or jsonb_typeof(p_payload->'articles') is distinct from 'array' or jsonb_array_length(p_payload->'articles')<1 or jsonb_typeof(p_payload->'events') is distinct from 'array' then raise exception 'INVALID_EDITION'; end if;
 select payload into old_payload from public.editions where day=p_day for update;
 merged_articles=coalesce(old_payload->'articles','[]'::jsonb)||(p_payload->'articles');
 merged_events=coalesce(old_payload->'events','[]'::jsonb)||(p_payload->'events');
 if jsonb_array_length(merged_articles)>40 or jsonb_array_length(merged_events)>6
 or (select count(*) from jsonb_array_elements(merged_articles) a where a->>'section'='vancouver')>20
 or (select count(*) from jsonb_array_elements(merged_articles) a where a->>'section'<>'vancouver')>20
 or exists(select 1 from jsonb_array_elements(merged_articles) a group by a->>'section' having count(*)>case a->>'section' when 'vancouver' then 20 when 'canada' then 20 when 'toronto' then 8 else 5 end)
 or exists(select 1 from jsonb_array_elements(merged_articles) a where a->>'section' is null or a->>'section' not in ('canada','vancouver','toronto','calgary','ottawa','montreal','edmonton'))
 or (select count(distinct a->>'id') from jsonb_array_elements(merged_articles) a)<>jsonb_array_length(merged_articles)
 then raise exception 'QUOTA_OR_DUPLICATE'; end if;
 result_payload=coalesce(old_payload,p_payload)||jsonb_build_object('articles',merged_articles,'events',merged_events,'note',p_payload->>'note','updatedAt',p_payload->>'publishedAt');
 insert into public.editions(day,payload) values(p_day,result_payload) on conflict(day) do update set payload=excluded.payload;
 for x in select * from jsonb_array_elements(p_payload->'articles') loop
 if length(x->>'headline')<8 or length(x->>'intro')<30 or jsonb_array_length(x->'paragraphs')<1 or x->'image'->>'url' is null then raise exception 'INVALID_ARTICLE'; end if;
 insert into public.articles values(x->>'id',p_day,x);
 end loop;
 for x in select * from jsonb_array_elements(p_payload->'events') loop
 if jsonb_array_length(x->'occurrences')<1 or x->>'bookingUrl' is null then raise exception 'INVALID_EVENT'; end if;
 insert into public.events values(x->>'id',p_day,x);
 end loop;
 insert into public.evidence(id,edition_day,data) values(p_run,p_day,p_evidence);
 for x in select * from jsonb_array_elements(p_processed) loop
 insert into public.processed values(x->>'id',x->>'hash',x->>'event_key',p_day,x->>'facts') on conflict(id) do update set hash=excluded.hash,event_key=excluded.event_key,published_day=excluded.published_day,facts=excluded.facts;
 end loop;
 update public.runs set state='published',finished_at=now() where id=p_run;
 update public.job_lock set owner=null,expires_at=null where id=1 and owner=p_run;
 return true;
end $$;
revoke all on function public.claim_refresh(text,date), public.finish_refresh(text,jsonb), public.append_refresh(text,date,jsonb,jsonb,jsonb) from public,anon,authenticated;
grant execute on function public.claim_refresh(text,date), public.finish_refresh(text,jsonb), public.append_refresh(text,date,jsonb,jsonb,jsonb) to service_role;
notify pgrst,'reload schema';
commit;
