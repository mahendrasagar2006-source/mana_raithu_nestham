-- Mana Raithu Nestham: Row Level Security policies
-- Public visitors can only read published (and approved) content.
-- Writes are limited to active admins and editors.

alter table public.admin_profiles enable row level security;
alter table public.events enable row level security;
alter table public.apps enable row level security;
alter table public.websites enable row level security;
alter table public.farmer_stories enable row level security;
alter table public.news_sources enable row level security;
alter table public.news_articles enable row level security;
alter table public.schemes enable row level security;
alter table public.learning_resources enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active
      and role = 'admin'
  );
$$;

revoke insert, update, delete on all tables in schema public from anon;

drop policy if exists "Public can read published events" on public.events;
create policy "Public can read published events"
  on public.events for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins can manage events" on public.events;
create policy "Admins can manage events"
  on public.events for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published apps" on public.apps;
create policy "Public can read published apps"
  on public.apps for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins can manage apps" on public.apps;
create policy "Admins can manage apps"
  on public.apps for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published websites" on public.websites;
create policy "Public can read published websites"
  on public.websites for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins can manage websites" on public.websites;
create policy "Admins can manage websites"
  on public.websites for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published farmer stories" on public.farmer_stories;
create policy "Public can read published farmer stories"
  on public.farmer_stories for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins can manage farmer stories" on public.farmer_stories;
create policy "Admins can manage farmer stories"
  on public.farmer_stories for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published schemes" on public.schemes;
create policy "Public can read published schemes"
  on public.schemes for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins can manage schemes" on public.schemes;
create policy "Admins can manage schemes"
  on public.schemes for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published learning resources" on public.learning_resources;
create policy "Public can read published learning resources"
  on public.learning_resources for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins can manage learning resources" on public.learning_resources;
create policy "Admins can manage learning resources"
  on public.learning_resources for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read approved news" on public.news_articles;
create policy "Public can read approved news"
  on public.news_articles for select
  to anon, authenticated
  using (approval_status = 'approved' and status = 'published');

drop policy if exists "Admins can manage news articles" on public.news_articles;
create policy "Admins can manage news articles"
  on public.news_articles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can manage news sources" on public.news_sources;
create policy "Admins can manage news sources"
  on public.news_sources for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Users can read their own profile" on public.admin_profiles;
create policy "Users can read their own profile"
  on public.admin_profiles for select
  to authenticated
  using (id = auth.uid());

drop policy if exists "Admins can manage profiles" on public.admin_profiles;
create policy "Admins can manage profiles"
  on public.admin_profiles for all
  to authenticated
  using (public.is_super_admin())
  with check (public.is_super_admin());
