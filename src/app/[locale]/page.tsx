import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  IndianRupee,
  Landmark,
  MapPin,
  Newspaper,
  Quote,
  ShieldCheck,
  Smartphone,
  Sprout,
  Users,
} from "lucide-react";
import { EventCard } from "@/components/cards/EventCard";
import { FarmerCard } from "@/components/cards/FarmerCard";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isLocale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { getNow } from "@/lib/now";
import { formatDate, isPastDate, pick } from "@/lib/utils";
import {
  getApps,
  getEvents,
  getFarmerStories,
  getNews,
  getSchemes,
  getWebsites,
  sortEventsByPriority,
  sortNewsByDate,
} from "@/services/content";
import { getMandiPrices } from "@/services/mandi";
import type {
  FarmerStoryItem,
  Locale,
  NewsItem,
  SchemeItem,
} from "@/types/content";

interface ResourceLinkProps {
  href: string;
  title: string;
  meta: string;
  icon: typeof Sprout;
}

function ResourceLink({ href, title, meta, icon: Icon }: ResourceLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-2xl border border-line/80 bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-leaf/40 hover:shadow-[0_14px_28px_-22px_rgba(23,77,53,0.5)]"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-leaf/10 text-leaf transition group-hover:bg-forest group-hover:text-ivory">
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-forest-dark">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-xs text-muted">{meta}</span>
      </span>
      <ArrowUpRight
        className="size-4 shrink-0 text-muted/60 transition group-hover:-translate-y-0.5 group-hover:text-forest"
        aria-hidden
      />
    </a>
  );
}

interface FeaturedNewsCardProps {
  article: NewsItem;
  locale: Locale;
  label: string;
  regionLabel: string;
}

function FeaturedNewsCard({
  article,
  locale,
  label,
  regionLabel,
}: FeaturedNewsCardProps) {
  return (
    <a
      href={article.sourceUrl}
      target="_blank"
      rel="noreferrer"
      className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[2rem] bg-forest-dark p-6 text-ivory sm:min-h-[430px] sm:p-8"
    >
      <Image
        src="/images/wheat-grains.jpg"
        alt=""
        fill
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="object-cover opacity-65 transition duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/70 to-forest-dark/5"
      />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="gold">{regionLabel}</Badge>
          <Badge tone="muted">{pick(locale, article.category)}</Badge>
        </div>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
          {label}
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
          {pick(locale, article.title)}
        </h3>
        <p className="mt-3 line-clamp-2 max-w-2xl text-sm leading-relaxed text-ivory/75">
          {pick(locale, article.summary)}
        </p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/15 pt-4 text-xs text-ivory/70">
          <span className="truncate">{article.sourceName}</span>
          <time dateTime={article.publishedAt} className="shrink-0">
            {formatDate(article.publishedAt, locale)}
          </time>
        </div>
      </div>
    </a>
  );
}

interface NewsRowProps {
  article: NewsItem;
  locale: Locale;
  regionLabel: string;
}

function NewsRow({ article, locale, regionLabel }: NewsRowProps) {
  return (
    <a
      href={article.sourceUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-1 flex-col rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-leaf/40 hover:shadow-[0_18px_36px_-26px_rgba(23,77,53,0.55)]"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="gold">{regionLabel}</Badge>
        <Badge tone="muted">{pick(locale, article.category)}</Badge>
      </div>
      <h3 className="mt-3 line-clamp-2 font-display text-lg font-medium leading-snug text-forest-dark transition group-hover:text-leaf">
        {pick(locale, article.title)}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
        {pick(locale, article.summary)}
      </p>
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-muted">
        <span className="truncate">{article.sourceName}</span>
        <time dateTime={article.publishedAt} className="shrink-0">
          {formatDate(article.publishedAt, locale)}
        </time>
      </div>
    </a>
  );
}

interface SchemeMiniRowProps {
  scheme: SchemeItem;
  locale: Locale;
}

function SchemeMiniRow({ scheme, locale }: SchemeMiniRowProps) {
  const inner = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-soft text-forest-dark">
        <Landmark className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-forest-dark transition group-hover:text-leaf">
          {pick(locale, scheme.title)}
        </span>
        <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">
          {pick(locale, scheme.description)}
        </span>
      </span>
      <ArrowUpRight
        className="mt-1 size-4 shrink-0 text-muted/60 transition group-hover:-translate-y-0.5 group-hover:text-forest"
        aria-hidden
      />
    </>
  );

  if (scheme.applicationUrl) {
    return (
      <a
        href={scheme.applicationUrl}
        target="_blank"
        rel="noreferrer"
        className="group flex items-start gap-3 rounded-2xl border border-line/80 bg-white p-4 transition hover:border-gold/50 hover:shadow-[0_14px_28px_-22px_rgba(23,77,53,0.5)]"
      >
        {inner}
      </a>
    );
  }

  return (
    <div className="group flex items-start gap-3 rounded-2xl border border-line/80 bg-white p-4">
      {inner}
    </div>
  );
}

interface FeaturedSchemeProps {
  scheme: SchemeItem;
  locale: Locale;
  dict: Dictionary;
}

function FeaturedScheme({ scheme, locale, dict }: FeaturedSchemeProps) {
  return (
    <article className="relative overflow-hidden rounded-[2rem] bg-forest p-6 text-ivory sm:p-8 lg:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full border border-white/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full border border-white/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-gold/20 blur-3xl"
      />

      <div className="relative">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-gold text-forest-dark">
            <Landmark className="size-5" aria-hidden />
          </span>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            {dict.home.schemeSpotlight}
          </p>
        </div>

        <h3 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
          {pick(locale, scheme.title)}
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75">
          {pick(locale, scheme.description)}
        </p>

        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/10 p-4 border border-white/10">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
              {dict.common.eligibility}
            </dt>
            <dd className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-ivory/80">
              {pick(locale, scheme.eligibility)}
            </dd>
          </div>
          <div className="rounded-2xl bg-white/10 p-4 border border-white/10">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
              {dict.common.benefits}
            </dt>
            <dd className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-ivory/80">
              {pick(locale, scheme.benefits)}
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          {scheme.applicationUrl ? (
            <a
              href={scheme.applicationUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-dark transition hover:bg-gold-soft"
            >
              {dict.common.apply}
              <ArrowUpRight
                className="size-4 transition group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          ) : null}
          <span className="inline-flex items-center gap-2 text-xs text-ivory/60">
            <ShieldCheck className="size-4 text-gold" aria-hidden />
            {dict.home.trustLine}
          </span>
        </div>
      </div>
    </article>
  );
}

interface FarmerSpotlightProps {
  farmer: FarmerStoryItem;
  locale: Locale;
  dict: Dictionary;
}

function FarmerSpotlight({ farmer, locale, dict }: FarmerSpotlightProps) {
  return (
    <article className="group grid overflow-hidden rounded-[2rem] border border-line bg-white sm:grid-cols-[0.85fr_1.15fr]">
      <div className="relative min-h-[280px] sm:min-h-full">
        <Image
          src="/images/woman-farmer.jpg"
          alt={dict.home.farmerImageAlt}
          fill
          sizes="(min-width: 1024px) 34vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-forest-dark/10 to-transparent"
        />
        <div className="absolute bottom-5 left-5 right-5 text-ivory">
          <p className="text-lg font-semibold">{farmer.farmerName}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-ivory/80">
            <MapPin className="size-3.5 text-gold" aria-hidden />
            {[farmer.village, farmer.district].filter(Boolean).join(", ")}
          </p>
        </div>
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <Quote className="size-9 text-gold/50" aria-hidden />
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-clay">
          {dict.home.storyOfWeek}
        </p>
        <p className="mt-2 line-clamp-6 font-display text-xl font-medium leading-relaxed text-forest-dark sm:text-2xl">
          {pick(locale, farmer.story)}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <Badge tone="gold">{pick(locale, farmer.crop)}</Badge>
          <Link
            href={`/${locale}/farmer-corner`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition hover:text-leaf"
          >
            {dict.common.readMore}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const now = await getNow();

  const [events, newsItems, apps, websites, schemes, farmers, mandi] =
    await Promise.all([
      getEvents(),
      getNews(),
      getApps(),
      getWebsites(),
      getSchemes(),
      getFarmerStories(),
      getMandiPrices(),
    ]);

  const upcomingEvents = sortEventsByPriority(
    events.filter(
      (event) => !isPastDate(event.endDate ?? event.eventDate, now),
    ),
    "asc",
  );

  const sortedNews = sortNewsByDate(newsItems);
  const latestNews = sortedNews.slice(0, 3);
  const [featuredNews, ...moreNews] = latestNews;
  const featuredScheme = schemes[0];
  const featuredFarmer = farmers[0];
  const moreFarmers = farmers.slice(1, 3);
  const nextEvent = upcomingEvents[0];
  const nextEventPlace =
    [nextEvent?.district, nextEvent?.state].filter(Boolean).join(", ") ||
    nextEvent?.location;

  const quickLinks = [
    {
      key: "events",
      path: "events",
      icon: CalendarDays,
      count: upcomingEvents.length,
      iconClass: "bg-leaf-soft text-forest",
    },
    {
      key: "apps",
      path: "apps",
      icon: Smartphone,
      count: apps.length + websites.length,
      iconClass: "bg-clay-soft text-clay",
    },
    {
      key: "news",
      path: "news",
      icon: Newspaper,
      count: newsItems.length,
      iconClass: "bg-gold-soft text-forest-dark",
    },
    {
      key: "mandi",
      path: "mandi-prices",
      icon: IndianRupee,
      count: mandi.prices.length,
      iconClass: "bg-leaf/10 text-forest",
    },
    {
      key: "schemes",
      path: "schemes",
      icon: Landmark,
      count: schemes.length,
      iconClass: "bg-sand text-forest",
    },
    {
      key: "farmers",
      path: "farmer-corner",
      icon: Users,
      count: farmers.length,
      iconClass: "bg-forest/10 text-forest",
    },
  ] as const;

  const stats = [
    { value: "02", label: dict.home.stats.states },
    {
      value: String(quickLinks.length).padStart(2, "0"),
      label: dict.home.stats.sections,
    },
    { value: "100%", label: dict.home.stats.free },
    { value: "తె • EN", label: dict.home.stats.bilingual },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-ivory">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(214,169,67,0.16),transparent_38%),radial-gradient(circle_at_88%_18%,rgba(57,131,74,0.14),transparent_38%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#174d35_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.04]"
        />

        <Container className="relative pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-forest/10 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest shadow-sm backdrop-blur">
                <Sprout className="size-3.5 text-leaf" aria-hidden />
                {dict.home.eyebrow}
              </p>

              <h1 className="mt-6 max-w-2xl text-balance font-display text-[2.6rem] font-medium leading-[1.12] tracking-tight text-forest-dark sm:text-6xl sm:leading-[1.06] lg:text-[4.15rem]">
                {dict.home.title}
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                {dict.home.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`/${locale}/events`}
                  className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-ivory shadow-[0_18px_34px_-18px_rgba(23,77,53,0.7)] transition hover:bg-forest-dark"
                >
                  {dict.home.primaryCta}
                  <ArrowRight
                    className="size-4 transition group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
                <Link
                  href={`/${locale}/news`}
                  className="group inline-flex items-center gap-2 rounded-full border border-forest/10 bg-white/70 px-6 py-3.5 text-sm font-semibold text-forest backdrop-blur transition hover:border-forest/30 hover:bg-white"
                >
                  {dict.home.secondaryCta}
                  <Newspaper className="size-4 text-leaf" aria-hidden />
                </Link>
              </div>

              <p className="mt-6 flex max-w-lg items-start gap-2.5 text-xs leading-relaxed text-muted">
                <ShieldCheck
                  className="mt-0.5 size-4 shrink-0 text-leaf"
                  aria-hidden
                />
                {dict.home.trustLine}
              </p>
            </div>

            <div className="relative">
              <div
                aria-hidden
                className="absolute -right-4 -top-4 hidden size-28 rounded-[1.75rem] border border-gold/30 bg-gold-soft/70 sm:block"
              />
              <div
                aria-hidden
                className="absolute -bottom-8 -left-6 size-40 rounded-full bg-leaf/10 blur-2xl"
              />

              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-[0_34px_70px_-38px_rgba(15,54,38,0.6)] sm:rounded-[2.5rem]">
                <Image
                  src="/images/hero-fields.jpg"
                  alt={dict.home.heroImageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 via-forest-dark/5 to-transparent"
                />

                <div className="absolute left-4 top-4 max-w-[78%] rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-forest shadow-sm backdrop-blur">
                  <span className="line-clamp-1">{dict.site.tagline}</span>
                </div>

                {nextEvent ? (
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-white/95 p-4 shadow-[0_18px_36px_-24px_rgba(15,54,38,0.7)] backdrop-blur">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-clay">
                      <CalendarDays className="size-3.5" aria-hidden />
                      {dict.home.nextEvent}
                    </p>
                    <p className="mt-2 line-clamp-1 text-sm font-semibold text-forest-dark">
                      {pick(locale, nextEvent.title)}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                      <MapPin className="size-3.5 shrink-0 text-leaf" aria-hidden />
                      <span className="truncate">
                        {nextEventPlace} ·{" "}
                        {formatDate(nextEvent.eventDate, locale)}
                      </span>
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-12 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/90 px-5 py-5 backdrop-blur">
                <dt className="font-display text-2xl font-medium leading-none text-forest">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-[11px] leading-snug text-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-y border-line/70 bg-sand/60">
        <Container className="py-14 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
                <span aria-hidden className="h-px w-6 bg-clay/60" />
                {dict.home.quickAccess}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-forest-dark sm:text-4xl">
                {dict.home.quickAccessDesc}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {dict.home.quickAccessLead}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.key}
                  href={`/${locale}/${link.path}`}
                  aria-label={`${dict.nav[link.key]} — ${link.count}`}
                  className="group relative overflow-hidden rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:border-leaf/40 hover:shadow-[0_20px_40px_-28px_rgba(23,77,53,0.55)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`grid size-11 place-items-center rounded-xl ${link.iconClass}`}
                    >
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="rounded-full bg-sand px-2 py-0.5 text-[10px] font-semibold text-muted">
                      {String(link.count).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-5 text-sm font-semibold leading-snug text-forest-dark">
                    {dict.nav[link.key]}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs text-muted transition group-hover:text-forest">
                    {dict.common.viewAll}
                    <ArrowRight
                      className="size-3.5 transition group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow={dict.nav.news}
            title={dict.home.newsTitle}
            description={dict.home.newsDesc}
            href={`/${locale}/news`}
            linkLabel={dict.common.viewAll}
          />

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1.35fr_0.65fr]">
            {featuredNews ? (
              <FeaturedNewsCard
                article={featuredNews}
                locale={locale}
                label={dict.home.topStory}
                regionLabel={dict.regions[featuredNews.region]}
              />
            ) : (
              <div className="lg:col-span-1">
                <EmptyState message={dict.sections.news.empty} />
              </div>
            )}

            <div className="flex flex-col gap-4">
              {moreNews.map((article) => (
                <NewsRow
                  key={article.id}
                  article={article}
                  locale={locale}
                  regionLabel={dict.regions[article.region]}
                />
              ))}
              <Link
                href={`/${locale}/news`}
                className="group flex shrink-0 items-center justify-between gap-3 rounded-2xl border border-dashed border-forest/20 bg-sand/40 px-5 py-4 text-sm font-semibold text-forest transition hover:border-forest/40 hover:bg-sand/70"
              >
                {dict.common.viewAll}
                <ArrowUpRight
                  className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line/70 bg-sand/50">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow={dict.nav.events}
            title={dict.home.eventsTitle}
            description={dict.home.eventsDesc}
            href={`/${locale}/events`}
            linkLabel={dict.common.viewAll}
          />
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.slice(0, 4).map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  locale={locale}
                  labels={dict.common}
                  now={now}
                />
              ))
            ) : (
              <div className="lg:col-span-2">
                <EmptyState message={dict.sections.events.empty} />
              </div>
            )}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow={dict.nav.schemes}
            title={dict.home.schemesTitle}
            description={dict.home.schemesDesc}
            href={`/${locale}/schemes`}
            linkLabel={dict.common.viewAll}
          />

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            {featuredScheme ? (
              <FeaturedScheme
                scheme={featuredScheme}
                locale={locale}
                dict={dict}
              />
            ) : (
              <EmptyState message={dict.sections.schemes.empty} />
            )}

            <div className="flex flex-col rounded-[2rem] border border-line bg-white p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
                {dict.home.moreSchemes}
              </p>
              <div className="mt-4 space-y-2.5">
                {schemes.slice(1, 4).map((scheme) => (
                  <SchemeMiniRow
                    key={scheme.id}
                    scheme={scheme}
                    locale={locale}
                  />
                ))}
              </div>
              <Link
                href={`/${locale}/schemes`}
                className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm font-semibold text-forest transition hover:text-leaf"
              >
                {dict.common.viewAll}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line/70 bg-sand/60">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow={dict.nav.farmers}
            title={dict.home.farmersTitle}
            description={dict.home.farmersDesc}
            href={`/${locale}/farmer-corner`}
            linkLabel={dict.common.viewAll}
          />

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            {featuredFarmer ? (
              <FarmerSpotlight
                farmer={featuredFarmer}
                locale={locale}
                dict={dict}
              />
            ) : (
              <EmptyState message={dict.sections.farmers.empty} />
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {moreFarmers.map((farmer) => (
                <FarmerCard key={farmer.id} farmer={farmer} locale={locale} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow={dict.nav.apps}
            title={dict.home.appsTitle}
            description={dict.home.appsDesc}
            href={`/${locale}/apps`}
            linkLabel={dict.common.viewAll}
          />

          <div className="mt-8 overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_24px_60px_-45px_rgba(23,77,53,0.5)]">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-forest text-ivory">
                    <Smartphone className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-xl font-medium text-forest-dark">
                    {dict.sections.apps.appsHeading}
                  </h3>
                </div>
                <div className="mt-5 space-y-2.5">
                  {apps.slice(0, 4).map((app) => (
                    <ResourceLink
                      key={app.id}
                      href={app.officialUrl ?? app.downloadUrl ?? "#"}
                      title={pick(locale, app.title)}
                      meta={pick(locale, app.category)}
                      icon={Smartphone}
                    />
                  ))}
                </div>
              </div>

              <div className="border-t border-line bg-sand/50 p-6 sm:p-8 lg:border-l lg:border-t-0">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-gold text-forest-dark">
                    <Sprout className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-xl font-medium text-forest-dark">
                    {dict.sections.apps.websitesHeading}
                  </h3>
                </div>
                <div className="mt-5 space-y-2.5">
                  {websites.slice(0, 4).map((website) => (
                    <ResourceLink
                      key={website.id}
                      href={website.officialUrl}
                      title={pick(locale, website.title)}
                      meta={pick(locale, website.category)}
                      icon={Sprout}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4 text-xs text-muted sm:px-8">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-leaf" aria-hidden />
                {dict.common.languageNote}
              </span>
              <Link
                href={`/${locale}/apps`}
                className="inline-flex items-center gap-1.5 font-semibold text-forest transition hover:text-leaf"
              >
                {dict.common.viewAll}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden">
        <Image
          src="/images/farmers-working.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-forest-dark/85" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(214,169,67,0.18),transparent_35%)]"
        />

        <Container className="relative py-16 sm:py-20">
          <div className="max-w-2xl text-ivory">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              <span aria-hidden className="h-px w-6 bg-gold/60" />
              {dict.site.tagline}
            </p>
            <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {dict.home.communityTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/75 sm:text-base">
              {dict.home.communityDesc}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/${locale}/about`}
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-forest-dark transition hover:bg-gold-soft"
              >
                {dict.home.communityCta}
                <ArrowRight
                  className="size-4 transition group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <Link
                href={`/${locale}/events`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:border-white/50 hover:bg-white/10"
              >
                {dict.home.primaryCta}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
