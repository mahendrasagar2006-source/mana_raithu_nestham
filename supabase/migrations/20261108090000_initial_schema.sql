-- Mana Raithu Nestham: core content schema
-- Run this in the Supabase SQL editor or with `supabase db push`.

create extension if not exists "pgcrypto";

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null default 'editor' check (role in ('admin', 'editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  description jsonb not null default '{}'::jsonb,
  event_date timestamptz not null,
  end_date timestamptz,
  location text not null default '',
  district text not null default '',
  state text not null default '',
  image_url text,
  official_url text,
  registration_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.apps (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  description jsonb not null default '{}'::jsonb,
  category jsonb not null default '{}'::jsonb,
  platform text,
  download_url text,
  official_url text,
  image_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.websites (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  description jsonb not null default '{}'::jsonb,
  category jsonb not null default '{}'::jsonb,
  official_url text not null,
  image_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.farmer_stories (
  id uuid primary key default gen_random_uuid(),
  farmer_name text not null,
  village text not null default '',
  district text not null default '',
  crop jsonb not null default '{}'::jsonb,
  story jsonb not null default '{}'::jsonb,
  image_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.news_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  base_url text not null,
  feed_url text,
  region text not null default 'national'
    check (region in ('telangana', 'andhra-pradesh', 'national', 'international')),
  category jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.news_articles (
  id uuid primary key default gen_random_uuid(),
  source_id uuid references public.news_sources (id) on delete set null,
  title jsonb not null,
  summary jsonb not null default '{}'::jsonb,
  source_name text not null default '',
  source_url text not null,
  canonical_url text unique,
  image_url text,
  region text not null default 'national'
    check (region in ('telangana', 'andhra-pradesh', 'national', 'international')),
  category jsonb not null default '{}'::jsonb,
  published_at timestamptz,
  collected_at timestamptz not null default now(),
  approval_status text not null default 'pending'
    check (approval_status in ('pending', 'approved', 'rejected')),
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  reviewed_by uuid references auth.users (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.schemes (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  description jsonb not null default '{}'::jsonb,
  department jsonb not null default '{}'::jsonb,
  eligibility jsonb not null default '{}'::jsonb,
  benefits jsonb not null default '{}'::jsonb,
  application_url text,
  image_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.learning_resources (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  description jsonb not null default '{}'::jsonb,
  content_type text not null default 'article'
    check (content_type in ('guide', 'article', 'video')),
  crop_category jsonb not null default '{}'::jsonb,
  article_content jsonb,
  video_url text,
  image_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists events_status_date_idx
  on public.events (status, event_date);

create index if not exists news_articles_public_idx
  on public.news_articles (approval_status, status, published_at desc);

create index if not exists news_articles_region_idx
  on public.news_articles (region);

create index if not exists apps_status_idx on public.apps (status);
create index if not exists websites_status_idx on public.websites (status);
create index if not exists farmer_stories_status_idx
  on public.farmer_stories (status);
create index if not exists schemes_status_idx on public.schemes (status);
create index if not exists learning_resources_status_idx
  on public.learning_resources (status);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'admin_profiles',
    'events',
    'apps',
    'websites',
    'farmer_stories',
    'news_sources',
    'news_articles',
    'schemes',
    'learning_resources'
  ]
  loop
    execute format(
      'drop trigger if exists set_updated_at on public.%I',
      table_name
    );
    execute format(
      'create trigger set_updated_at before update on public.%I
       for each row execute function public.set_updated_at()',
      table_name
    );
  end loop;
end;
$$;
