import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { ArrowUpRight, CalendarDays, RefreshCw } from "lucide-react";
import { MandiPriceBrowser } from "@/components/mandi/MandiPriceBrowser";
import { MandiPriceRefreshButton } from "@/components/mandi/MandiPriceRefreshButton";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { COMMODITYONLINE_MANDI_URL } from "@/lib/mandi";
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

  return (
    <Suspense fallback={<MandiPricesFallback locale={locale} />}>
      <MandiPricesContent locale={locale} />
    </Suspense>
  );
}

function MandiPricesFallback({ locale }: { locale: "en" | "te" }) {
  const dict = getDictionary(locale);
  const labels = dict.sections.mandi;

  return (
    <>
      <PageHero
        eyebrow={dict.nav.mandi}
        title={labels.title}
        subtitle={labels.subtitle}
      />
      <Container className="py-12 sm:py-16">
        <div
          aria-busy="true"
          aria-label={labels.title}
          className="space-y-6"
        >
          <div className="h-20 animate-pulse rounded-2xl bg-sand/60" />
          <div className="h-[32rem] animate-pulse rounded-2xl bg-sand/60" />
        </div>
      </Container>
    </>
  );
}

async function MandiPricesContent({ locale }: { locale: "en" | "te" }) {
  await connection();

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
          {snapshot.prices.length > 0 ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-ivory">
              <CalendarDays className="size-3.5 text-gold" aria-hidden />
              {labels.updatedOn} {formatDate(snapshot.priceDate, locale)}
            </span>
          ) : null}
          <MandiPriceRefreshButton
            labels={{
              refresh: labels.refresh,
              refreshing: labels.refreshing,
              refreshFailed: labels.refreshFailed,
            }}
          />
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
              : labels.sourceUnavailable}
          </span>
        </div>
      </PageHero>

      <Container className="py-12 sm:py-16">
        <MandiPriceBrowser
          items={snapshot.prices}
          locale={locale}
          dict={dict}
        />

        <div className="mt-8 rounded-2xl border border-line bg-sand/40 px-5 py-4">
          <p className="text-xs leading-relaxed text-muted">
            {labels.disclaimer}
          </p>
          <a
            href={COMMODITYONLINE_MANDI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-forest underline-offset-4 hover:underline"
          >
            {labels.verifyOn}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
      </Container>
    </>
  );
}
