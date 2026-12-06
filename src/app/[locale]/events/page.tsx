import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/cards/EventCard";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getNow } from "@/lib/now";
import { isPastDate } from "@/lib/utils";
import {
  getEvents,
  sortEventsByDate,
  sortEventsByPriority,
} from "@/services/content";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/events">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.sections.events.title,
    description: dict.sections.events.subtitle,
  };
}

export default async function EventsPage({
  params,
}: PageProps<"/[locale]/events">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const [events, now] = await Promise.all([getEvents(), getNow()]);

  const upcoming = sortEventsByPriority(
    events.filter(
      (event) => !isPastDate(event.endDate ?? event.eventDate, now),
    ),
    "asc",
  );
  const past = sortEventsByDate(
    events.filter((event) =>
      isPastDate(event.endDate ?? event.eventDate, now),
    ),
    "desc",
  ).slice(0, 6);

  const labels = dict.common;

  return (
    <>
      <PageHero
        eyebrow={dict.nav.events}
        title={dict.sections.events.title}
        subtitle={dict.sections.events.subtitle}
      />

      <Container className="space-y-14 py-12 sm:py-16">
        <section>
          <SectionHeading
            eyebrow={`${upcoming.length} ${labels.upcoming}`}
            title={labels.upcoming}
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {upcoming.length > 0 ? (
              upcoming.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  locale={locale}
                  labels={labels}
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

        {past.length > 0 ? (
          <section>
            <SectionHeading
              eyebrow={`${past.length} ${labels.past}`}
              title={labels.past}
            />
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {past.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  locale={locale}
                  labels={labels}
                  now={now}
                />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </>
  );
}
