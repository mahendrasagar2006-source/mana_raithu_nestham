import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
  Landmark,
  Newspaper,
  Smartphone,
  Sprout,
  Users,
} from "lucide-react";
import { EventCard } from "@/components/cards/EventCard";
import { FarmerCard } from "@/components/cards/FarmerCard";
import { LearningCard } from "@/components/cards/LearningCard";
import { NewsCard } from "@/components/cards/NewsCard";
import { SchemeCard } from "@/components/cards/SchemeCard";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getNow } from "@/lib/now";
import { isPastDate } from "@/lib/utils";
import {
  getApps,
  getEvents,
  getFarmerStories,
  getLearning,
  getNews,
  getSchemes,
  getWebsites,
  sortEventsByDate,
  sortNewsByDate,
} from "@/services/content";

const quickLinks = [
  { key: "events", path: "events", icon: CalendarDays },
  { key: "apps", path: "apps", icon: Smartphone },
  { key: "news", path: "news", icon: Newspaper },
  { key: "schemes", path: "schemes", icon: Landmark },
  { key: "farmers", path: "farmer-corner", icon: Users },
  { key: "learning", path: "learning", icon: GraduationCap },
] as const;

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
      className="group flex items-center gap-3 rounded-xl border border-line bg-white p-3.5 transition hover:border-leaf/40 hover:shadow-sm"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-leaf/10 text-leaf">
        <Icon className="size-4" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-forest-dark">
          {title}
        </span>
        <span className="block truncate text-xs text-muted">{meta}</span>
      </span>
      <ArrowUpRight
        className="size-4 shrink-0 text-muted transition group-hover:text-forest"
        aria-hidden
      />
    </a>
  );
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const now = await getNow();

  const [events, newsItems, apps, websites, schemes, farmers, learningItems] =
    await Promise.all([
      getEvents(),
      getNews(),
      getApps(),
      getWebsites(),
      getSchemes(),
      getFarmerStories(),
      getLearning(),
    ]);

  const upcomingEvents = sortEventsByDate(
    events.filter(
      (event) => !isPastDate(event.endDate ?? event.eventDate, now),
    ),
    "asc",
  ).slice(0, 3);

  const latestNews = sortNewsByDate(newsItems).slice(0, 3);

  const stats = [
    { value: upcomingEvents.length, label: dict.nav.events },
    { value: schemes.length, label: dict.nav.schemes },
    { value: learningItems.length, label: dict.nav.learning },
    { value: newsItems.length, label: dict.nav.news },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-forest-dark text-ivory">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-leaf/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-1/4 size-80 rounded-full bg-gold/20 blur-3xl"
        />

        <Container className="relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/5 px-3 py-1.5 text-xs font-medium text-ivory/80">
              <Sprout className="size-3.5 text-gold" aria-hidden />
              {dict.home.eyebrow}
            </p>

            <h1 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
              {dict.home.title}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/75 sm:text-base">
              {dict.home.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/${locale}/events`}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-dark transition hover:bg-gold-soft"
              >
                {dict.home.primaryCta}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href={`/${locale}/news`}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-sm font-semibold text-ivory transition hover:border-ivory/50 hover:bg-ivory/5"
              >
                {dict.home.secondaryCta}
              </Link>
            </div>

            <p className="mt-6 max-w-lg text-xs leading-relaxed text-ivory/55">
              {dict.home.trustLine}
            </p>
          </div>

          <div className="rounded-3xl border border-ivory/15 bg-ivory/10 p-6 backdrop-blur-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              {dict.home.quickAccess}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-ivory/10 px-4 py-4"
                >
                  <p className="text-2xl font-semibold text-ivory">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-ivory/65">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-ivory/15 pt-4 text-xs leading-relaxed text-ivory/60">
              {dict.home.quickAccessDesc}
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.key}
                href={`/${locale}/${link.path}`}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-leaf/50 hover:shadow-md"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-leaf/10 text-leaf transition group-hover:bg-forest group-hover:text-ivory">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 text-sm font-semibold leading-snug text-forest-dark">
                  {dict.nav[link.key]}
                </span>
                <ArrowUpRight
                  className="hidden size-4 shrink-0 text-muted transition group-hover:text-forest sm:block"
                  aria-hidden
                />
              </Link>
            );
          })}
        </div>
      </Container>

      <Container className="space-y-16 pb-16 sm:space-y-20">
        <section>
          <SectionHeading
            eyebrow={dict.nav.events}
            title={dict.home.eventsTitle}
            description={dict.home.eventsDesc}
            href={`/${locale}/events`}
            linkLabel={dict.common.viewAll}
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event) => (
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
        </section>

        <section>
          <SectionHeading
            eyebrow={dict.nav.news}
            title={dict.home.newsTitle}
            description={dict.home.newsDesc}
            href={`/${locale}/news`}
            linkLabel={dict.common.viewAll}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latestNews.length > 0 ? (
              latestNews.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  locale={locale}
                  regions={dict.regions}
                />
              ))
            ) : (
              <div className="md:col-span-2 lg:col-span-3">
                <EmptyState message={dict.sections.news.empty} />
              </div>
            )}
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow={dict.nav.apps}
            title={dict.home.appsTitle}
            description={dict.home.appsDesc}
            href={`/${locale}/apps`}
            linkLabel={dict.common.viewAll}
          />
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                {dict.sections.apps.appsHeading}
              </h3>
              <div className="mt-3 space-y-3">
                {apps.slice(0, 4).map((app) => (
                  <ResourceLink
                    key={app.id}
                    href={app.officialUrl ?? app.downloadUrl ?? "#"}
                    title={app.title[locale]}
                    meta={app.category[locale]}
                    icon={Smartphone}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                {dict.sections.apps.websitesHeading}
              </h3>
              <div className="mt-3 space-y-3">
                {websites.slice(0, 4).map((website) => (
                  <ResourceLink
                    key={website.id}
                    href={website.officialUrl}
                    title={website.title[locale]}
                    meta={website.category[locale]}
                    icon={Sprout}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow={dict.nav.schemes}
            title={dict.home.schemesTitle}
            description={dict.home.schemesDesc}
            href={`/${locale}/schemes`}
            linkLabel={dict.common.viewAll}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {schemes.slice(0, 3).map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                locale={locale}
                labels={dict.common}
              />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow={dict.nav.farmers}
            title={dict.home.farmersTitle}
            description={dict.home.farmersDesc}
            href={`/${locale}/farmer-corner`}
            linkLabel={dict.common.viewAll}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {farmers.slice(0, 3).map((farmer) => (
              <FarmerCard key={farmer.id} farmer={farmer} locale={locale} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow={dict.nav.learning}
            title={dict.home.learningTitle}
            description={dict.home.learningDesc}
            href={`/${locale}/learning`}
            linkLabel={dict.common.viewAll}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {learningItems.slice(0, 3).map((item) => (
              <LearningCard
                key={item.id}
                item={item}
                locale={locale}
                types={dict.learningTypes}
              />
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-3xl bg-forest px-6 py-10 text-ivory sm:px-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-gold/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight">
                {dict.home.communityTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                {dict.home.communityDesc}
              </p>
            </div>
            <Link
              href={`/${locale}/about`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-dark transition hover:bg-gold-soft"
            >
              {dict.home.communityCta}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </section>
      </Container>
    </>
  );
}
