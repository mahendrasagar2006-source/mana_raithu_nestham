# Mana Raithu Nestham

A bilingual (Telugu / English) agricultural community website for farmers in
Telangana and Andhra Pradesh. It brings events, useful apps and websites,
daily news,daily market prices, government schemes, farmer stories and learning resources into a
single mobile-friendly place.

The site ships with demo content so it runs immediately. When Supabase is
configured, the same pages read live content from the database, and the admin
team can manage everything from a password-protected dashboard.

## Features

- Localized routes: `/en/...` and `/te/...`, with automatic locale redirect
  from `/` based on the `NEXT_PUBLIC` locale cookie or `Accept-Language`.
- Home page with hero, quick access, upcoming events, latest news, apps and
  websites, schemes, farmer stories and learning resources.
- Section pages for Events, Apps & Websites, About Farmers, Daily News
  (with region filters), Mandi Prices (daily AGMARKNET feed), Government
  Schemes and Learning Center.
- About page with mission, values and contact information.
- Server-rendered content services that fall back to sample data when
  Supabase is not configured or a query fails.
- Password-protected admin dashboard with CRUD for events, apps, websites,
  farmer stories, schemes and learning, plus a news review queue.
- Row Level Security migrations: visitors can only read published and
  approved content; writes require an active admin or editor profile.
- Bilingual metadata, `sitemap.xml` and a `robots.txt` that keeps the admin
  dashboard out of search results.
- n8n workflow skeleton for collecting agricultural news into a review queue.

## Tech stack

- Next.js 16.4 (App Router, Turbopack, Cache Components, Proxy)
- React 19 + TypeScript
- Tailwind CSS 4.1
- Supabase (`@supabase/ssr`, `@supabase/supabase-js`)
- lucide-react icons
- n8n for automated news ingestion

## Requirements

- Node.js 22 LTS. The current Supabase JavaScript SDK requires Node 22, and
  Node 20 is end-of-life.
- npm 10+
- A Supabase project (optional for local UI work)
- An n8n instance (optional, only for automated news collection)

## Getting started

```bash
npm install
copy .env.example .env.local   # Windows
npm run dev
```

Open http://localhost:3000. The proxy redirects to `/en` (or `/te` when the
browser prefers Telugu).

Without Supabase credentials the site uses the demo content in `src/data`.
No backend is needed just to explore the UI.

## Environment variables

| Variable                        | Where       | Purpose                                  |
| ------------------------------- | ----------- | ---------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | client      | Supabase project URL                     |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client      | Supabase anonymous key (RLS enforced)    |
| `SUPABASE_SERVICE_ROLE_KEY`     | server only | SQL setup and n8n ingestion              |
| `DATA_GOV_IN_API_KEY`           | server only | Daily AGMARKNET mandi prices             |
| `NEWSDATA_API_KEY`              | server only | Live agricultural news feed              |
| `NEXT_PUBLIC_SITE_URL`          | client      | Public site URL for metadata and links   |

Never prefix the service role key with `NEXT_PUBLIC_` and never import it into
client components.

Add a NewsData.io API key to `NEWSDATA_API_KEY` in `.env.local` and in the
production deployment environment to enable the live news feed. Without it, the
news page uses the existing configured articles. The feed refreshes hourly.

## Supabase setup

1. Create a Supabase project.
2. Run the migrations in order, either in the SQL editor or with the Supabase
   CLI:

   ```bash
   supabase/migrations/20261108090000_initial_schema.sql
   supabase/migrations/20261108090100_security_policies.sql
   supabase/migrations/20261223000000_site_visit_counter.sql
   ```

3. Create an auth user for each admin team member. A confirmed email and
   password are enough; no email template is needed for the dashboard.
4. Register the user as an admin or editor:

   ```sql
   insert into public.admin_profiles (id, full_name, role)
   values ('<auth-user-uuid>', 'Community Admin', 'admin');
   ```

   Use `role = 'editor'` for team members who manage content but should not
   manage other admin profiles.

5. Copy the project URL and anon key into `.env.local`.

Public pages read only rows with `status = 'published'`. News also requires
`approval_status = 'approved'`. Editors can create drafts but only the
database policies decide what becomes visible.

### Content model

Localized fields (`title`, `description`, `category`, `story`, ...) are stored
as JSONB objects shaped like `{ "en": "...", "te": "..." }`.

Tables: `admin_profiles`, `events`, `apps`, `websites`, `farmer_stories`,
`news_sources`, `news_articles`, `schemes`, `learning_resources`.

## Admin dashboard

Sign in at `/admin` (also linked in the site footer). The dashboard is
English-only and is excluded from search engines.

- **Dashboard**: content counts, quick-create links and pending news.
- **Content modules**: list, create, edit and delete events, apps, websites,
  farmer stories, schemes and learning resources. Every localized field has
  English and Telugu inputs; the English value is required for validation.
- **News queue**: approve and publish, reject, unpublish, edit or delete
  collected articles. Approving sets `approval_status = 'approved'` and
  `status = 'published'`, and keeps the original publication date when one is
  available.
- **Access control**: the proxy refreshes the Supabase session, a guarded
  dashboard layout blocks unauthenticated users, and every server action
  re-checks the admin profile. Content writes use the signed-in user's
  cookie-scoped client, so RLS remains the final authority. The service role
  key is only needed for SQL setup and n8n ingestion.

If Supabase is not configured, `/admin/login` explains the setup steps instead
of showing the form.

## Daily news updates with n8n

Import `n8n/workflows/agricultural_news.json` into n8n. The workflow reads its
RSS feed once a day and sends new articles to Supabase through its REST API.
Configure these variables on the n8n host, then activate the workflow:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEWS_SOURCE_NAME` (optional)
- `NEWS_REGION` (optional: `telangana`, `andhra-pradesh`, `national`,
  `international`)

The workflow inserts new articles as `approval_status = 'pending'` and
`status = 'draft'`. Items without a title or a valid `http(s)` link are
skipped, duplicates are ignored by canonical URL, and HTML is stripped from
summaries. Review and approve pending articles in the admin dashboard before
they appear on the site. Once live Supabase news is available, the site shows
those articles instead of the local sample news.

## Mandi prices

The **Mandi Prices** page (`/en/mandi-prices`, `/te/mandi-prices`) shows the
latest wholesale prices for Telangana and Andhra Pradesh mandis with the
arrival date, commodity, variety, market, district and minimum, modal and
maximum price per quintal.

- Data comes from the official
  [AGMARKNET dataset on data.gov.in](https://data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi).
- This is the same government feed that
  [CommodityOnline](https://www.commodityonline.com/mandiprices) republishes, so
  the rates match their site. The page links to CommodityOnline so farmers can
  cross-check a price.
- CommodityOnline cannot be scraped directly: it is protected by Cloudflare
  (server requests get `403`) and its free view exposes only the latest ten
  rows, with the full list reserved for its paid Mandi Pro plan. Reading the
  AGMARKNET feed instead keeps the page complete, stable and licence-clean.
- The page needs no setup: it uses the public sample API key published in the
  data.gov.in docs, which returns real rates but is limited to ten rows per
  request. The server fetches pages sequentially, retries temporary throttling,
  and caches the result so page views do not duplicate upstream requests.
- For faster, higher-limit access, add a free `DATA_GOV_IN_API_KEY` from
  <https://data.gov.in> (**My Account**) to `.env.local` and restart the
  server. The page sorts all returned records by arrival date, newest first,
  and refreshes the cached feed hourly. Use **Refresh prices** on the page to
  invalidate the cached snapshot and request the feed immediately.
- Prices are never invented. If AGMARKNET is unreachable or has no records
  yet, the page shows **Live data temporarily unavailable** and an empty
  table instead of sample rates.

To use a personal key:

1. Sign in at <https://data.gov.in> and copy the API key from **My Account**.
2. Add `DATA_GOV_IN_API_KEY=...` to `.env.local` and restart the server.

## Project structure

```text
src/
  app/[locale]/          localized public pages and root layout
  app/admin/             admin login, dashboard layout and server actions
    (dashboard)/         guarded dashboard, CRUD routes and news queue
  app/robots.ts          crawler rules (admin disallowed)
  app/sitemap.ts         bilingual public sitemap
  components/
    admin/               admin shell, login and resource forms
    cards/               content cards for each module
    layout/              Navbar, Footer, LanguageSwitcher
    mandi/               daily mandi price browser and filters
    news/                client-side region filter
    ui/                  shared primitives (Container, PageHero, Badge, ...)
  data/                  demo content (bilingual)
  i18n/                  locale config, dictionaries, dictionary loader
  lib/                   utilities, site config, Supabase clients
    admin/               resource configs, admin data access and formatting
    auth.ts              admin session lookup and route guard
    mandi.ts             mandi price helpers and Telugu commodity names
  services/content.ts    data access with demo-data fallback
  services/mandi.ts      live AGMARKNET daily mandi price feed
  types/                 view models and database row types
supabase/migrations/      schema and RLS policies
n8n/workflows/            news ingestion workflow
```

## Scripts

```bash
npm run dev     # start the dev server
npm run build   # production build + type check
npm run start   # serve the production build
npm run lint    # ESLint
```

## Design tokens

| Token      | Value     | Usage                     |
| ---------- | --------- | ------------------------- |
| Forest     | `#174D35` | primary brand, headers    |
| Forest dark| `#0F3626` | footer and hero depth     |
| Leaf       | `#39834A` | accents, links            |
| Rice gold  | `#D6A943` | highlights, CTAs          |
| Warm ivory | `#F8F7F0` | page background           |
| Sand       | `#EFECE0` | cards and quiet surfaces  |
| Charcoal   | `#252B27` | body text                 |

English text uses Geist/Inter; Telugu text uses Noto Sans Telugu.

## Roadmap

- Admin profile management UI and audit history for reviewed content
- Manual news creation and bulk moderation actions
- Search and richer filters across modules
- Open Graph images and structured data (JSON-LD)
- Image uploads instead of pasted URLs
- Vercel deployment and scheduled publishing checks

## Notes

Tailwind CSS is pinned to `4.1.18` with `@tailwindcss/postcss` for consistent
builds. Revisit the pin together with a Tailwind upgrade rather than bumping
it on its own; some newer tooling assumes a newer Node runtime.
