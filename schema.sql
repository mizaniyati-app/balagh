-- ============================================================
--  بلاغ — قاعدة البيانات (Supabase)
--  انسخ الملف كامل والصقه في: SQL Editor ← New query ← Run
--  A.M.H · Nasaq Deve
-- ============================================================
create extension if not exists pgcrypto;

-- الشركات المشتركة
create table if not exists companies(
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  code text unique not null default lower(substr(replace(gen_random_uuid()::text,'-',''),1,8)),     -- رابط الموظفين والباركود
  invite text unique not null default upper(substr(replace(gen_random_uuid()::text,'-',''),1,6)),   -- كود انضمام الفنيين
  plan text not null default 'trial' check (plan in ('trial','monthly','yearly')),
  active boolean not null default true,
  paid_until timestamptz not null default now() + interval '14 days',
  next_no int not null default 1000,
  created_at timestamptz not null default now()
);

-- أعضاء الشركة: مدير أو فني
create table if not exists members(
  user_id uuid primary key references auth.users on delete cascade,
  company_id uuid not null references companies on delete cascade,
  name text not null check (char_length(name) between 2 and 60),
  role text not null check (role in ('admin','tech')),
  created_at timestamptz not null default now()
);

-- صاحب المنصة
create table if not exists platform_admins(user_id uuid primary key references auth.users on delete cascade);
-- إيميل المالك: لا أحد يقدر يستلم المنصة إلا هذا الإيميل. أضفه مرة وحدة:
--   insert into owner_gate values (lower('your@email.com'));
create table if not exists owner_gate(email text primary key);

-- البلاغات
create table if not exists tickets(
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies on delete cascade,
  no int not null,
  title text not null check (char_length(title) between 3 and 140),
  location text check (char_length(location) <= 80),
  category text not null default 'oth',
  priority int not null default 1 check (priority between 1 and 3),
  requester text check (char_length(requester) <= 60),
  phone text check (char_length(phone) <= 20),
  details text check (char_length(details) <= 1000),
  photo text,
  status int not null default 0 check (status between 0 and 3),   -- 0 جديد 1 قيد العمل 2 معلّق 3 مكتمل
  tech_id uuid references members(user_id) on delete set null,
  created_at timestamptz not null default now(),
  done_at timestamptz,
  unique(company_id, no)
);
create index if not exists tickets_company_idx on tickets(company_id, created_at desc);

-- سجل كل بلاغ
create table if not exists events(
  id bigserial primary key,
  ticket_id uuid not null references tickets on delete cascade,
  company_id uuid not null references companies on delete cascade,
  by_name text,
  text text not null check (char_length(text) <= 500),
  created_at timestamptz not null default now()
);
create index if not exists events_ticket_idx on events(ticket_id, created_at);

-- ---------- دوال مساعدة ----------
create or replace function my_company() returns uuid language sql stable security definer set search_path=public as
$$ select company_id from members where user_id = auth.uid() $$;

create or replace function my_role() returns text language sql stable security definer set search_path=public as
$$ select role from members where user_id = auth.uid() $$;

create or replace function is_owner() returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from platform_admins where user_id = auth.uid()) $$;

create or replace function company_ok(c uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from companies where id = c and active and paid_until > now()) $$;

create or replace function code_ok(p_code text) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from companies where code = p_code and active and paid_until > now()) $$;

-- ---------- الصلاحيات ----------
alter table companies enable row level security;
alter table members enable row level security;
alter table tickets enable row level security;
alter table events enable row level security;
alter table platform_admins enable row level security;
alter table owner_gate enable row level security;   -- بدون أي صلاحية: ما ينقرأ من التطبيق

drop policy if exists c_read on companies;
create policy c_read on companies for select using (id = my_company() or is_owner());

drop policy if exists m_read on members;
create policy m_read on members for select using (company_id = my_company() or is_owner());

drop policy if exists t_read on tickets;
create policy t_read on tickets for select using (company_id = my_company() and company_ok(company_id));
drop policy if exists t_update on tickets;
create policy t_update on tickets for update using (company_id = my_company() and company_ok(company_id))
  with check (company_id = my_company());
drop policy if exists t_delete on tickets;
create policy t_delete on tickets for delete using (company_id = my_company() and my_role() = 'admin');

drop policy if exists e_read on events;
create policy e_read on events for select using (company_id = my_company());
drop policy if exists e_insert on events;
create policy e_insert on events for insert with check (company_id = my_company() and company_ok(company_id)
  and exists(select 1 from tickets t where t.id = ticket_id and t.company_id = events.company_id));

drop policy if exists pa_read on platform_admins;
create policy pa_read on platform_admins for select using (user_id = auth.uid());

-- حماية البلاغ: الرقم والشركة ثابتة، والفني ما يعدّل إلا بلاغاته أو اللي بدون فني
create or replace function tickets_guard() returns trigger language plpgsql set search_path=public as $$
begin
  if new.tech_id is distinct from old.tech_id and new.tech_id is not null
     and not exists(select 1 from members where user_id = new.tech_id and company_id = old.company_id) then
    raise exception 'الفني مو من شركتك'; end if;
  if my_role() = 'tech' then
    if old.tech_id is not null and old.tech_id <> auth.uid() then raise exception 'البلاغ عند فني ثاني'; end if;
    if new.tech_id is not null and new.tech_id <> auth.uid() then raise exception 'للمدير فقط'; end if;
    new.title := old.title; new.location := old.location; new.category := old.category; new.priority := old.priority;
    new.requester := old.requester; new.phone := old.phone; new.details := old.details; new.photo := old.photo;
  end if;
  new.done_at := old.done_at;
  new.company_id := old.company_id; new.no := old.no; new.created_at := old.created_at;
  if new.status = 3 and old.status <> 3 then new.done_at := now(); end if;
  if new.status <> 3 then new.done_at := null; end if;
  return new;
end $$;
drop trigger if exists tickets_guard on tickets;
create trigger tickets_guard before update on tickets for each row execute function tickets_guard();

-- ---------- العمليات ----------
-- تسجيل شركة جديدة (صاحب الحساب يصير مدير)
create or replace function create_company(p_name text, p_user_name text) returns companies
language plpgsql security definer set search_path=public as $$
declare c companies;
begin
  if auth.uid() is null then raise exception 'سجّل دخول أول'; end if;
  if exists(select 1 from members where user_id = auth.uid()) then raise exception 'حسابك مرتبط بجهة من قبل'; end if;
  insert into companies(name) values (trim(p_name)) returning * into c;
  insert into members(user_id, company_id, name, role) values (auth.uid(), c.id, trim(p_user_name), 'admin');
  return c;
end $$;

-- انضمام فني بكود الدعوة
create or replace function join_company(p_invite text, p_name text) returns companies
language plpgsql security definer set search_path=public as $$
declare c companies;
begin
  if auth.uid() is null then raise exception 'سجّل دخول أول'; end if;
  if exists(select 1 from members where user_id = auth.uid()) then raise exception 'حسابك مرتبط بجهة من قبل'; end if;
  select * into c from companies where invite = upper(trim(p_invite));
  if c.id is null then raise exception 'كود الانضمام غير صحيح'; end if;
  insert into members(user_id, company_id, name, role) values (auth.uid(), c.id, trim(p_name), 'tech');
  return c;
end $$;

-- معلومات الجهة لصفحة الموظف (بدون دخول)
create or replace function public_company(p_code text) returns table(name text, ok boolean)
language sql stable security definer set search_path=public as
$$ select name, (active and paid_until > now()) from companies where code = lower(trim(p_code)) $$;

-- رفع بلاغ من الموظف (بدون دخول) أو من المدير
create or replace function submit_ticket(p_code text, p_title text, p_location text, p_category text,
  p_priority int, p_requester text, p_phone text, p_details text, p_photo text) returns int
language plpgsql security definer set search_path=public as $$
declare c companies; n int; t uuid;
begin
  select * into c from companies where code = lower(trim(p_code)) for update;
  if c.id is null or not c.active or c.paid_until < now() then raise exception 'الخدمة متوقفة لهذه الجهة'; end if;
  if (select count(*) from tickets where company_id = c.id and created_at > now() - interval '10 minutes') >= 40 then
    raise exception 'بلاغات كثيرة خلال وقت قصير، حاول بعد شوي'; end if;
  n := c.next_no + 1;
  update companies set next_no = n where id = c.id;
  insert into tickets(company_id, no, title, location, category, priority, requester, phone, details, photo)
    values (c.id, n, trim(p_title), nullif(trim(p_location),''), coalesce(p_category,'oth'), least(greatest(coalesce(p_priority,1),1),3),
            nullif(trim(p_requester),''), nullif(trim(p_phone),''), nullif(trim(p_details),''),
            case when p_photo like 'https://%' then p_photo end)
    returning id into t;
  insert into events(ticket_id, company_id, by_name, text) values (t, c.id, nullif(trim(p_requester),''), 'انفتح البلاغ');
  return n;
end $$;

-- تتبع البلاغ للموظف (يعرض معلومات محدودة)
create or replace function track_ticket(p_code text, p_no int)
returns table(title text, status int, created_at timestamptz, done_at timestamptz, tech_name text, company text)
language sql stable security definer set search_path=public as $$
  select t.title, t.status, t.created_at, t.done_at, m.name, c.name
  from tickets t join companies c on c.id = t.company_id left join members m on m.user_id = t.tech_id
  where c.code = lower(trim(p_code)) and t.no = p_no $$;

-- إعدادات المدير
create or replace function rename_company(p_name text) returns void language plpgsql security definer set search_path=public as $$
begin
  if my_role() is distinct from 'admin' then raise exception 'للمدير فقط'; end if;
  update companies set name = trim(p_name) where id = my_company();
end $$;

create or replace function new_invite() returns text language plpgsql security definer set search_path=public as $$
declare v text := upper(substr(replace(gen_random_uuid()::text,'-',''),1,6));
begin
  if my_role() is distinct from 'admin' then raise exception 'للمدير فقط'; end if;
  update companies set invite = v where id = my_company();
  return v;
end $$;

create or replace function remove_member(p_user uuid) returns void language plpgsql security definer set search_path=public as $$
begin
  if my_role() is distinct from 'admin' then raise exception 'للمدير فقط'; end if;
  if p_user = auth.uid() then raise exception 'ما تقدر تحذف نفسك'; end if;
  delete from members where user_id = p_user and company_id = my_company();
end $$;

-- ---------- صاحب المنصة ----------
-- الإيميل المسجل في owner_gate (ومؤكد) فقط يقدر يستلم المنصة، ومرة وحدة
create or replace function claim_owner() returns boolean language plpgsql security definer set search_path=public as $$
begin
  if auth.uid() is null then raise exception 'سجّل دخول أول'; end if;
  if exists(select 1 from platform_admins) then return is_owner(); end if;
  if not exists(select 1 from auth.users u join owner_gate g on g.email = lower(u.email)
                where u.id = auth.uid() and u.email_confirmed_at is not null) then
    raise exception 'هذا الإيميل مو إيميل صاحب المنصة'; end if;
  insert into platform_admins values (auth.uid());
  return true;
end $$;

create or replace function owner_companies() returns table(id uuid, name text, code text, plan text, active boolean,
  paid_until timestamptz, created_at timestamptz, tickets bigint, open_tickets bigint, members bigint)
language plpgsql stable security definer set search_path=public as $$
begin
  if not is_owner() then raise exception 'لصاحب المنصة فقط'; end if;
  return query select c.id, c.name, c.code, c.plan, c.active, c.paid_until, c.created_at,
    (select count(*) from tickets t where t.company_id = c.id),
    (select count(*) from tickets t where t.company_id = c.id and t.status < 3),
    (select count(*) from members m where m.company_id = c.id)
  from companies c order by c.created_at desc;
end $$;

create or replace function owner_update(p_id uuid, p_active boolean, p_plan text, p_days int) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not is_owner() then raise exception 'لصاحب المنصة فقط'; end if;
  update companies set
    active = coalesce(p_active, active),
    plan = coalesce(p_plan, plan),
    paid_until = case when p_days is null then paid_until else greatest(paid_until, now()) + make_interval(days => p_days) end
  where id = p_id;
end $$;

-- ---------- الصور ----------
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('photos','photos', true, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
drop policy if exists photos_upload on storage.objects;
create policy photos_upload on storage.objects for insert to anon, authenticated with check (bucket_id = 'photos' and code_ok((storage.foldername(name))[1]));

-- ---------- التحديث اللحظي ----------
do $$ begin
  begin alter publication supabase_realtime add table tickets; exception when others then null; end;
  begin alter publication supabase_realtime add table events; exception when others then null; end;
end $$;

-- ---------- أقل صلاحيات ممكنة ----------
revoke all on companies, members, tickets, events, platform_admins, owner_gate from anon, authenticated;
grant select on companies, members, tickets, events, platform_admins to authenticated;
grant update, delete on tickets to authenticated;
grant insert on events to authenticated;
grant usage on sequence events_id_seq to authenticated;
revoke usage, update on sequence events_id_seq from anon;

revoke execute on function my_company, my_role, is_owner, company_ok, code_ok, tickets_guard, create_company, join_company,
  public_company, submit_ticket, track_ticket, rename_company, new_invite, remove_member, claim_owner, owner_companies, owner_update
  from public, anon, authenticated;
grant execute on function my_company, my_role, is_owner, company_ok, code_ok, create_company, join_company,
  public_company, submit_ticket, track_ticket, rename_company, new_invite, remove_member, claim_owner, owner_companies, owner_update
  to authenticated;
-- بدون دخول: صفحة الموظف فقط
grant execute on function public_company, submit_ticket, track_ticket, code_ok to anon;
