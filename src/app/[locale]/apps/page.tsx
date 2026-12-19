import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppCard } from "@/components/cards/AppCard";
import { WebsiteCard } from "@/components/cards/WebsiteCard";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  filterVisibleApps,
  filterVisibleWebsites,
  getApps,
  getWebsites,
} from "@/services/content";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/apps">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.sections.apps.title,
    description: dict.sections.apps.subtitle,
  };
}

export default async function AppsPage({
  params,
}: PageProps<"/[locale]/apps">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const [allApps, allWebsites] = await Promise.all([getApps(), getWebsites()]);
  const apps = filterVisibleApps(allApps);
  const websites = filterVisibleWebsites(allWebsites);
  const labels = dict.common;

  return (
    <>
      <PageHero
        eyebrow={dict.nav.apps}
        title={dict.sections.apps.title}
        subtitle={dict.sections.apps.subtitle}
      />

      <Container className="space-y-14 py-12 sm:py-16">
        <section>
          <SectionHeading
            eyebrow={`${apps.length} ${dict.sections.apps.appsHeading}`}
            title={dict.sections.apps.appsHeading}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {apps.length > 0 ? (
              apps.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  locale={locale}
                  labels={labels}
                />
              ))
            ) : (
              <div className="md:col-span-2 lg:col-span-3">
                <EmptyState message={dict.sections.apps.empty} />
              </div>
            )}
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow={`${websites.length} ${dict.sections.apps.websitesHeading}`}
            title={dict.sections.apps.websitesHeading}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {websites.length > 0 ? (
              websites.map((website) => (
                <WebsiteCard
                  key={website.id}
                  website={website}
                  locale={locale}
                  labels={labels}
                />
              ))
            ) : (
              <div className="md:col-span-2 lg:col-span-3">
                <EmptyState message={dict.sections.apps.empty} />
              </div>
            )}
          </div>
        </section>
      </Container>
    </>
  );
}
