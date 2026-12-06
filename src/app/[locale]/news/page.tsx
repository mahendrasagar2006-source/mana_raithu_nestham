import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getNews, sortNewsByDate } from "@/services/content";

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

  const dict = getDictionary(locale);
  const items = sortNewsByDate(await getNews());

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
