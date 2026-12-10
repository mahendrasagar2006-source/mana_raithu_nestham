import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, RefreshCw } from "lucide-react";
import { MandiPriceBrowser } from "@/components/mandi/MandiPriceBrowser";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { cn, formatDate } from "@/lib/utils";
import { getMandiPrices } from "@/services/mandi";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/mandi-prices">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.sections.mandi.title,
    description: dict.sections.mandi.subtitle,
  };
}

export default async function MandiPricesPage({
  params,
}: PageProps<"/[locale]/mandi-prices">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const labels = dict.sections.mandi;
  const snapshot = await getMandiPrices();

  return (
    <>
      <PageHero
        eyebrow={dict.nav.mandi}
        title={labels.title}
        subtitle={labels.subtitle}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-ivory">
            <CalendarDays className="size-3.5 text-gold" aria-hidden />
            {labels.updatedOn} {formatDate(snapshot.priceDate, locale)}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold",
              snapshot.source === "agmarknet"
                ? "bg-gold text-forest-dark"
                : "border border-white/15 bg-white/10 text-ivory/80",
            )}
          >
            <RefreshCw className="size-3.5" aria-hidden />
            {snapshot.source === "agmarknet"
              ? labels.sourceLive
              : labels.sourceSample}
          </span>
        </div>
      </PageHero>

      <Container className="py-12 sm:py-16">
        <MandiPriceBrowser
          items={snapshot.prices}
          locale={locale}
          dict={dict}
        />

        <p className="mt-8 rounded-2xl border border-line bg-sand/40 px-5 py-4 text-xs leading-relaxed text-muted">
          {labels.disclaimer}
        </p>
      </Container>
    </>
  );
}
