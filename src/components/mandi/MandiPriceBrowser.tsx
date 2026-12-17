"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Dictionary } from "@/i18n/get-dictionary";
import { commodityRank, formatRupees, localizeState } from "@/lib/mandi";
import { cn, formatDate, pick } from "@/lib/utils";
import type { Locale, MandiPriceItem, MandiPriceSnapshot } from "@/types/content";

const PAGE_SIZE = 25;

const MANDI_STATES = ["Telangana", "Andhra Pradesh"] as const;
const MANDI_API_URL =
  "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070";
// Public sample key published in data.gov.in docs; used only as a browser fallback.
const PUBLIC_DATA_GOV_IN_API_KEY =
  "579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b";

interface MandiPriceBrowserProps {
  items: MandiPriceItem[];
  locale: Locale;
  dict: Dictionary;
}

type ApiRecord = Record<string, string | number | undefined>;

function toNumber(value: number | string | undefined): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function readField(record: ApiRecord, keys: string[]): string {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return "";
}

function normalizeArrivalDate(value: string): string {
  const trimmed = value.trim();
  const m = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  const iso = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const p = new Date(trimmed);
  return Number.isNaN(p.getTime()) ? "" : p.toISOString().slice(0, 10);
}

function localizeCommodityName(value: string): { en: string; te: string } {
  // Minimal fallback; server provides richer Telugu names.
  return { en: value, te: value };
}

function stableId(key: string): string {
  let hash = 2166136261;
  for (let i = 0; i < key.length; i += 1) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `agmarknet-${(hash >>> 0).toString(36)}`;
}

async function fetchDirectFromDataGovIn(): Promise<MandiPriceItem[]> {
  const all: MandiPriceItem[] = [];

  for (const state of MANDI_STATES) {
    try {
      // First page: discover total and real page size (public key caps at 10).
      const firstUrl = new URL(MANDI_API_URL);
      firstUrl.searchParams.set("api-key", PUBLIC_DATA_GOV_IN_API_KEY);
      firstUrl.searchParams.set("format", "json");
      firstUrl.searchParams.set("limit", "500");
      firstUrl.searchParams.set("offset", "0");
      firstUrl.searchParams.set("filters[state]", state);

      const firstRes = await fetch(firstUrl.toString(), { cache: "no-store" });
      if (!firstRes.ok) continue;
      const firstPayload = (await firstRes.json()) as {
        records?: ApiRecord[];
        total?: number | string;
        count?: number | string;
      };
      const firstRecords = firstPayload.records ?? [];
      if (firstRecords.length === 0) continue;

      const pageSize = firstRecords.length;
      const reportedTotal = Number(firstPayload.total ?? firstPayload.count ?? firstRecords.length);
      const total =
        Number.isFinite(reportedTotal) && reportedTotal > 0 ? reportedTotal : firstRecords.length;

      const recordBatches: ApiRecord[][] = [firstRecords];
      const offsets: number[] = [];
      for (let offset = pageSize; offset < total; offset += pageSize) {
        offsets.push(offset);
        if (offsets.length >= 120) break;
      }

      // Fetch remaining pages in small batches to load all mandi prices.
      const BATCH = 5;
      for (let i = 0; i < offsets.length; i += BATCH) {
        const batch = offsets.slice(i, i + BATCH);
        const results = await Promise.allSettled(
          batch.map(async (offset) => {
            const url = new URL(MANDI_API_URL);
            url.searchParams.set("api-key", PUBLIC_DATA_GOV_IN_API_KEY);
            url.searchParams.set("format", "json");
            url.searchParams.set("limit", "500");
            url.searchParams.set("offset", String(offset));
            url.searchParams.set("filters[state]", state);
            const res = await fetch(url.toString(), { cache: "no-store" });
            if (!res.ok) return [] as ApiRecord[];
            const payload = (await res.json()) as { records?: ApiRecord[] };
            return payload.records ?? [];
          }),
        );
        let gotAny = false;
        for (const result of results) {
          if (result.status === "fulfilled" && result.value.length > 0) {
            recordBatches.push(result.value);
            gotAny = true;
          }
        }
        if (!gotAny) break;
      }

      for (const records of recordBatches) {
        for (const record of records) {
          const commodity = readField(record, ["commodity", "Commodity"]);
          const market = readField(record, ["market", "Market"]);
          const recState = readField(record, ["state", "State"]) || state;
          if (!commodity || !market) continue;
          if (!MANDI_STATES.includes(recState as (typeof MANDI_STATES)[number])) continue;
          const minPrice = toNumber(record.min_price ?? record.Min_Price);
          const maxPrice = toNumber(record.max_price ?? record.Max_Price);
          const modalPrice = toNumber(record.modal_price ?? record.Modal_Price);
          if (minPrice <= 0 && maxPrice <= 0 && modalPrice <= 0) continue;
          const arrivalDate = normalizeArrivalDate(
            readField(record, ["arrival_date", "Arrival_Date", "arrivalDate"]),
          );
          if (!arrivalDate) continue;
          const variety = readField(record, ["variety", "Variety"]);
          const district = readField(record, ["district", "District"]);
          const key = [recState, district, market, commodity, variety, arrivalDate, minPrice, modalPrice, maxPrice]
            .join("|")
            .toLowerCase();
          all.push({
            id: stableId(key),
            commodity: localizeCommodityName(commodity),
            variety,
            market,
            district,
            state: recState,
            minPrice,
            maxPrice,
            modalPrice,
            arrivalDate,
          });
        }
      }
    } catch (err) {
      console.error(`Direct mandi fetch failed for ${state}:`, err);
      // continue with other state / whatever we have
    }
  }

  // dedupe
  const seen = new Set<string>();
  const deduped: MandiPriceItem[] = [];
  for (const item of all) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    deduped.push(item);
  }
  deduped.sort(
    (a, b) =>
      b.arrivalDate.localeCompare(a.arrivalDate) ||
      a.commodity.en.localeCompare(b.commodity.en) ||
      a.market.localeCompare(b.market),
  );
  return deduped;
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

  // Always fetch live prices on mount so the page shows the latest daily prices
  // even when the server-side cache is serving a previous snapshot (or nothing).
  // Strategy: kick off a direct browser fetch from data.gov.in (official AGMARKNET
  // source, CORS-enabled) AND our /api route in parallel; use whichever returns
  // valid prices first. This avoids depending on server env/config.
  useEffect(() => {
    let cancelled = false;

    function score(prices: MandiPriceItem[]): string {
      const latest = prices.reduce(
        (max, p) => (p.arrivalDate > max ? p.arrivalDate : max),
        "",
      );
      // Prefer newer date, then more records.
      return `${latest}|${String(prices.length).padStart(6, "0")}`;
    }

    function applyIfBetter(prices: MandiPriceItem[]) {
      if (cancelled || prices.length === 0) return;
      setLiveItems((current) => {
        const currentBest = current ?? items;
        return score(prices) >= score(currentBest) ? prices : current;
      });
    }

    async function loadFromApi(): Promise<MandiPriceItem[]> {
      const res = await fetch("/api/mandi-prices", { cache: "no-store" });
      if (!res.ok) return [];
      const data = (await res.json()) as MandiPriceSnapshot & { error?: string };
      if (data.source === "agmarknet" && Array.isArray(data.prices)) {
        return data.prices;
      }
      return [];
    }

    async function loadDirect(): Promise<MandiPriceItem[]> {
      return fetchDirectFromDataGovIn();
    }

    async function loadLive() {
      try {
        // Run both in parallel; apply whichever succeeds first, then let the
        // other fill in if it brings more/newer data.
        const apiPromise = loadFromApi()
          .then((prices) => {
            applyIfBetter(prices);
            return prices;
          })
          .catch((err) => {
            console.error("Mandi /api fetch failed:", err);
            return [] as MandiPriceItem[];
          });

        const directPromise = loadDirect()
          .then((prices) => {
            applyIfBetter(prices);
            return prices;
          })
          .catch((err) => {
            console.error("Direct data.gov.in fetch failed:", err);
            return [] as MandiPriceItem[];
          });

        await Promise.all([apiPromise, directPromise]);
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
