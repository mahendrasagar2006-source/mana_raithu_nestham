import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearningCard } from "@/components/cards/LearningCard";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLearning } from "@/services/content";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learning">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.sections.learning.title,
    description: dict.sections.learning.subtitle,
  };
}

export default async function LearningPage({
  params,
}: PageProps<"/[locale]/learning">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const items = await getLearning();

  return (
    <>
      <PageHero
        eyebrow={dict.nav.learning}
        title={dict.sections.learning.title}
        subtitle={dict.sections.learning.subtitle}
      />

      <Container className="py-12 sm:py-16">
        {items.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <LearningCard
                key={item.id}
                item={item}
                locale={locale}
                types={dict.learningTypes}
              />
            ))}
          </div>
        ) : (
          <EmptyState message={dict.sections.learning.empty} />
        )}
      </Container>
    </>
  );
}
