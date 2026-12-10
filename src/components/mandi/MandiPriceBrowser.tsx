"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Search,
  Store,
  Wheat,
} from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatRupees, localizeState } from "@/lib/mandi";
import { cn, formatDate, pick } from "@/lib/utils";
import type { Locale, MandiPriceItem } from "@/types/content";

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

  const states = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((item) => item.state).filter(Boolean)),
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
  }, [items]);

  const commodities = useMemo(() => {
    const unique = new Map<string, string>();

    for (const item of items) {
      if (!unique.has(item.commodity.en)) {
        unique.set(item.commodity.en, pick(locale, item.commodity));
      }
    }

    return Array.from(unique.entries()).sort((a, b) =>
      a[1].localeCompare(b[1], locale === "te" ? "te-IN" : "en-IN"),
    );
  }, [items, locale]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items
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
          pick(locale, a.commodity).localeCompare(
            pick(locale, b.commodity),
            locale === "te" ? "te-IN" : "en-IN",
          ) || a.market.localeCompare(b.market),
      );
  }, [items, search, state, commodity, locale]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const stats = useMemo(() => {
    const markets = new Set(
      items.map((item) => `${item.state}|${item.district}|${item.market}`),
    );
    const dates = items.map((item) => item.arrivalDate).sort();

    return [
      {
        label: labels.totalRecords,
        value: String(items.length),
        icon: Wheat,
      },
      {
        label: labels.totalCommodities,
        value: String(new Set(items.map((item) => item.commodity.en)).size),
        icon: Wheat,
      },
      {
        label: labels.totalMarkets,
        value: String(markets.size),
        icon: Store,
      },
      {
        label: labels.latestDate,
        value: dates[dates.length - 1]
          ? formatDate(dates[dates.length - 1], locale)
          : "—",
        icon: CalendarDays,
      },
    ];
  }, [items, labels, locale]);

  const clearFilters = () => {
    setSearch("");
    setState("all");
    setCommodity("all");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-line bg-white p-4 sm:p-5"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-leaf/10 text-leaf">
                <Icon className="size-4" aria-hidden />
              </span>
              <p className="mt-3 font-display text-xl font-medium leading-none text-forest-dark">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-muted">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-line bg-white p-4 sm:p-5">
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

        <p className="mt-3 text-xs text-muted">
          {filtered.length} {labels.records} · {labels.priceUnit}
        </p>
      </div>

      {items.length === 0 ? (
        <EmptyState message={labels.empty} />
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
