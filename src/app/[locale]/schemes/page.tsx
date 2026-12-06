import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SchemeCard } from "@/components/cards/SchemeCard";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSchemes } from "@/services/content";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/schemes">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.sections.schemes.title,
    description: dict.sections.schemes.subtitle,
  };
}

export default async function SchemesPage({
  params,
}: PageProps<"/[locale]/schemes">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const schemes = await getSchemes();

  return (
    <>
      <PageHero
        eyebrow={dict.nav.schemes}
        title={dict.sections.schemes.title}
        subtitle={dict.sections.schemes.subtitle}
      />

      <Container className="py-12 sm:py-16">
        {schemes.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {schemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                locale={locale}
                labels={dict.common}
              />
            ))}
          </div>
        ) : (
          <EmptyState message={dict.sections.schemes.empty} />
        )}
      </Container>
    </>
  );
}
