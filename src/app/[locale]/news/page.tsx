import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { sortNewsByDate } from "@/services/content";
import { getNewsDataArticles } from "@/services/newsdata";
import type { Locale } from "@/types/content";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/news">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.sections.news.title,
    description: dict.sections.news.subtitle,
  };
}

export default async function NewsPage({
  params,
}: PageProps<"/[locale]/news">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <Suspense fallback={<NewsFallback locale={locale} />}>
      <NewsContent locale={locale} />
    </Suspense>
  );
}

function NewsFallback({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const labels = dict.sections.news;

  return (
    <>
      <PageHero
        eyebrow={dict.nav.news}
        title={labels.title}
        subtitle={labels.subtitle}
      />
      <Container className="py-12 sm:py-16">
        <div aria-busy="true" aria-label={labels.title} className="space-y-4">
          <div className="h-10 w-48 animate-pulse rounded-full bg-sand/60" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl bg-sand/60"
              />
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}

async function NewsContent({ locale }: { locale: Locale }) {
  await connection();

  const dict = getDictionary(locale);
  const items = sortNewsByDate(await getNewsDataArticles());

  return (
    <>
      <PageHero
        eyebrow={dict.nav.news}
        title={dict.sections.news.title}
        subtitle={dict.sections.news.subtitle}
      />

      <Container className="py-12 sm:py-16">
        <NewsBrowser items={items} locale={locale} dict={dict} />
      </Container>
    </>
  );
}
