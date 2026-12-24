create table if not exists public.site_statistics (
  id boolean primary key default true check (id),
  visit_count bigint not null default 0 check (visit_count >= 0)
);

insert into public.site_statistics (id, visit_count)
values (true, 0)
on conflict (id) do nothing;

alter table public.site_statistics enable row level security;
revoke all on public.site_statistics from anon, authenticated;

create or replace function public.get_site_visit_count()
returns bigint
language sql
stable
security definer
set search_path = ''
as $$
  select visit_count
  from public.site_statistics
  where id = true;
$$;

create or replace function public.record_site_visit()
returns bigint
language sql
volatile
security definer
set search_path = ''
as $$
  insert into public.site_statistics (id, visit_count)
  values (true, 1)
  on conflict (id)
  do update set visit_count = public.site_statistics.visit_count + 1
  returning visit_count;
$$;

revoke all on function public.get_site_visit_count() from public;
revoke all on function public.record_site_visit() from public;
grant execute on function public.get_site_visit_count() to anon, authenticated;
grant execute on function public.record_site_visit() to anon, authenticated;
