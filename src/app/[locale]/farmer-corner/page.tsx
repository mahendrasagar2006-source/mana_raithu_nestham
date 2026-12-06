import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FarmerCard } from "@/components/cards/FarmerCard";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFarmerStories } from "@/services/content";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/farmer-corner">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.sections.farmers.title,
    description: dict.sections.farmers.subtitle,
  };
}

export default async function FarmerCornerPage({
  params,
}: PageProps<"/[locale]/farmer-corner">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const farmers = await getFarmerStories();

  return (
    <>
      <PageHero
        eyebrow={dict.nav.farmers}
        title={dict.sections.farmers.title}
        subtitle={dict.sections.farmers.subtitle}
      />

      <Container className="py-12 sm:py-16">
        {farmers.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {farmers.map((farmer) => (
              <FarmerCard key={farmer.id} farmer={farmer} locale={locale} />
            ))}
          </div>
        ) : (
          <EmptyState message={dict.sections.farmers.empty} />
        )}
      </Container>
    </>
  );
}
