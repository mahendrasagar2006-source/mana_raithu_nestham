"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Dictionary } from "@/i18n/get-dictionary";
import { commodityRank, formatRupees, localizeState } from "@/lib/mandi";
import { cn, formatDate, pick } from "@/lib/utils";
import type { Locale, MandiPriceItem, MandiPriceSnapshot } from "@/types/content";

const PAGE_SIZE = 25;

interface MandiPriceBrowserProps {
  items: MandiPriceItem[];
  locale: Locale;
  dict: Dictionary;
}

export function MandiPriceBrowser({
  items,
  locale,
  dict,
}: MandiPriceBrowserProps) {
  const labels = dict.sections.mandi;

  const [search, setSearch] = useState("");
  const [state, setState] = useState("all");
  const [commodity, setCommodity] = useState("all");
  const [page, setPage] = useState(1);
  const [loadingLive, setLoadingLive] = useState(true);
  const [liveItems, setLiveItems] = useState<MandiPriceItem[] | null>(null);

  // Always fetch the live API on mount so the page shows the latest daily prices
  // even when the server-side cache is serving a previous snapshot (or nothing).
  useEffect(() => {
    let cancelled = false;
    async function loadLive() {
      try {
        const res = await fetch("/api/mandi-prices", { cache: "no-store" });
        const data = (await res.json()) as MandiPriceSnapshot & { error?: string };
        if (!cancelled && res.ok && data.source === "agmarknet" && data.prices?.length) {
          const latest = data.priceDate || data.prices[0]?.arrivalDate || "";
          const serverLatest = items[0]?.arrivalDate || "";
          // Prefer live data when it's newer than the server snapshot, or when
          // the server had nothing to show.
          if (items.length === 0 || latest >= serverLatest) {
            setLiveItems(data.prices);
          }
        }
      } catch (err) {
        console.error("Live mandi price fetch failed:", err);
      } finally {
        if (!cancelled) setLoadingLive(false);
      }
    }
    void loadLive();
    return () => {
      cancelled = true;
    };
  }, [items]);

  const serverLatest = items.reduce(
    (max, item) => (item.arrivalDate > max ? item.arrivalDate : max),
    "",
  );
  const liveLatest = (liveItems ?? []).reduce(
    (max, item) => (item.arrivalDate > max ? item.arrivalDate : max),
    "",
  );
  const sourceItems =
    liveItems && (items.length === 0 || liveLatest >= serverLatest)
      ? liveItems
      : items;

  // Keep the list focused on the latest available market day (daily prices),
  // with a small lookback so the table isn't empty on mornings before publish.
  const dailyItems = useMemo(() => {
    if (sourceItems.length === 0) return sourceItems;
    const latest = sourceItems.reduce(
      (max, item) => (item.arrivalDate > max ? item.arrivalDate : max),
      "",
    );
    if (!latest) return sourceItems;
    // Include records from the latest 2 market days to avoid an empty table
    // when some commodities report a day earlier.
    const cutoff = new Date(`${latest}T00:00:00Z`);
    if (Number.isNaN(cutoff.getTime())) return sourceItems;
    cutoff.setUTCDate(cutoff.getUTCDate() - 1);
    const cutoffIso = cutoff.toISOString().slice(0, 10);
    const recent = sourceItems.filter((item) => item.arrivalDate >= cutoffIso);
    return recent.length > 0 ? recent : sourceItems;
  }, [sourceItems]);

  const displayDate =
    dailyItems.reduce(
      (max, item) => (item.arrivalDate > max ? item.arrivalDate : max),
      "",
    ) || "";

  const states = useMemo(() => {
    const unique = Array.from(
      new Set(dailyItems.map((item) => item.state).filter(Boolean)),
    );

    return unique.sort((a, b) => {
      const rank = (value: string) => {
        const key = value.toLowerCase();
        if (key.includes("telangana")) return 0;
        if (key.includes("andhra")) return 1;
        return 2;
      };
      return rank(a) - rank(b) || a.localeCompare(b);
    });
  }, [dailyItems]);

  const commodities = useMemo(() => {
    const unique = new Map<string, string>();

    for (const item of dailyItems) {
      if (!unique.has(item.commodity.en)) {
        unique.set(item.commodity.en, pick(locale, item.commodity));
      }
    }

    return Array.from(unique.entries()).sort(
      (a, b) =>
        commodityRank(a[0]) - commodityRank(b[0]) ||
        a[1].localeCompare(b[1], locale === "te" ? "te-IN" : "en-IN"),
    );
  }, [dailyItems, locale]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return dailyItems
      .filter((item) => {
        if (state !== "all" && item.state !== state) return false;
        if (commodity !== "all" && item.commodity.en !== commodity) return false;
        if (!query) return true;

        return [
          item.commodity.en,
          item.commodity.te,
          item.variety,
          item.market,
          item.district,
          item.state,
          localizeState(item.state, locale),
        ].some((value) => value.toLowerCase().includes(query));
      })
      .sort(
        (a, b) =>
          b.arrivalDate.localeCompare(a.arrivalDate) ||
          commodityRank(a.commodity.en) - commodityRank(b.commodity.en) ||
          pick(locale, a.commodity).localeCompare(
            pick(locale, b.commodity),
            locale === "te" ? "te-IN" : "en-IN",
          ) ||
          a.market.localeCompare(b.market),
      );
  }, [dailyItems, search, state, commodity, locale]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const clearFilters = () => {
    setSearch("");
    setState("all");
    setCommodity("all");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-line bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <p className="text-xs font-medium text-muted">
            {displayDate
              ? `${labels.updatedOn} ${formatDate(displayDate, locale)}`
              : labels.sourceUnavailable}
          </p>
          {loadingLive ? (
            <p className="text-xs text-muted" aria-live="polite">
              {labels.refreshing}
            </p>
          ) : null}
        </div>
        <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_auto]">
          <label className="relative block">
            <span className="sr-only">{labels.searchPlaceholder}</span>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder={labels.searchPlaceholder}
              className="w-full rounded-xl border border-line bg-ivory/60 py-2.5 pl-10 pr-3 text-sm text-charcoal outline-none transition placeholder:text-muted/70 focus:border-leaf focus:bg-white"
            />
          </label>

          <select
            value={state}
            onChange={(event) => {
              setState(event.target.value);
              setPage(1);
            }}
            aria-label={labels.allStates}
            className="rounded-xl border border-line bg-ivory/60 px-3 py-2.5 text-sm text-charcoal outline-none transition focus:border-leaf focus:bg-white"
          >
            <option value="all">{labels.allStates}</option>
            {states.map((value) => (
              <option key={value} value={value}>
                {localizeState(value, locale)}
              </option>
            ))}
          </select>

          <select
            value={commodity}
            onChange={(event) => {
              setCommodity(event.target.value);
              setPage(1);
            }}
            aria-label={labels.commodity}
            className="rounded-xl border border-line bg-ivory/60 px-3 py-2.5 text-sm text-charcoal outline-none transition focus:border-leaf focus:bg-white"
          >
            <option value="all">{labels.commodity}</option>
            {commodities.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={clearFilters}
            className="rounded-xl border border-line bg-sand/60 px-4 py-2.5 text-sm font-semibold text-forest transition hover:border-leaf hover:bg-sand"
          >
            {labels.clear}
          </button>
        </div>

        <p className="mt-3 text-xs text-muted">{labels.priceUnit}</p>
      </div>

      {sourceItems.length === 0 ? (
        <EmptyState message={loadingLive ? labels.refreshing : labels.empty} />
      ) : filtered.length === 0 ? (
        <EmptyState message={labels.noResults} />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_40px_-32px_rgba(23,77,53,0.55)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-sand/60 text-[11px] uppercase tracking-wider text-muted">
                  <th className="px-5 py-3.5 font-semibold">{labels.commodity}</th>
                  <th className="px-4 py-3.5 font-semibold">{labels.market}</th>
                  <th className="px-4 py-3.5 text-right font-semibold">
                    {labels.min}
                  </th>
                  <th className="px-4 py-3.5 text-right font-semibold">
                    {labels.modal}
                  </th>
                  <th className="px-4 py-3.5 text-right font-semibold">
                    {labels.max}
                  </th>
                  <th className="px-5 py-3.5 text-right font-semibold">
                    {labels.date}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70">
                {visible.map((item) => (
                  <tr
                    key={item.id}
                    className="align-top transition hover:bg-sand/30"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-forest-dark">
                        {pick(locale, item.commodity)}
                      </p>
                      {item.variety ? (
                        <p className="mt-0.5 text-xs text-muted">
                          {item.variety}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-charcoal">{item.market}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {[item.district, localizeState(item.state, locale)]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right text-charcoal/75">
                      {formatRupees(item.minPrice, locale)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold text-forest">
                      {formatRupees(item.modalPrice, locale)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right text-charcoal/75">
                      {formatRupees(item.maxPrice, locale)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs text-muted">
                      {formatDate(item.arrivalDate, locale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t border-line px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">
              {labels.showing} {start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)}{" "}
              {labels.of} {filtered.length} {labels.records}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                disabled={currentPage === 1}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
                  currentPage === 1
                    ? "cursor-not-allowed border-line text-muted/40"
                    : "border-line text-forest hover:border-leaf hover:bg-sand/60",
                )}
              >
                <ArrowLeft className="size-3.5" aria-hidden />
                {labels.previous}
              </button>

              <span className="min-w-14 text-center text-xs font-medium text-muted">
                {currentPage} / {pageCount}
              </span>

              <button
                type="button"
                onClick={() =>
                  setPage((value) => Math.min(pageCount, value + 1))
                }
                disabled={currentPage === pageCount}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
                  currentPage === pageCount
                    ? "cursor-not-allowed border-line text-muted/40"
                    : "border-line text-forest hover:border-leaf hover:bg-sand/60",
                )}
              >
                {labels.next}
                <ArrowRight className="size-3.5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
