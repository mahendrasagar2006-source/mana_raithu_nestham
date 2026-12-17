import { cacheLife, cacheTag } from "next/cache";
import {
  latestDate,
  localizeCommodity,
  normalizeArrivalDate,
} from "@/lib/mandi";
import type { MandiPriceItem, MandiPriceSnapshot } from "@/types/content";

const MANDI_API_URL =
  "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070";

const MANDI_STATES = ["Telangana", "Andhra Pradesh"] as const;
export const MANDI_PRICES_CACHE_TAG = "mandi-prices";

/**
 * data.gov.in publishes this sample key in its own API documentation. It lets
 * the page load real AGMARKNET rates without any setup, but it is rate limited
 * (10 rows per request), so the fetcher pages through the feed. Set
 * DATA_GOV_IN_API_KEY with a personal key to lift that limit.
 */
const PUBLIC_DATA_GOV_IN_API_KEY =
  "579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b";

// Request a large page; the public sample key may cap this to 10 rows.
const PAGE_SIZE = 500;
// Cap pages to keep requests fast (public key returns ~10 rows per request).
const MAX_PAGES_PER_REQUEST = 10;
const REQUEST_TIMEOUT_MS = 12000;

interface ApiRecord {
  [key: string]: string | number | undefined;
}

interface ApiResponse {
  records?: ApiRecord[];
  total?: number | string;
  count?: number | string;
  status?: string;
  message?: string;
  error?: string | { message?: string };
}

function toNumber(value: number | string | undefined): number {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function recordKey(item: MandiPriceItem): string {
  return [
    item.state,
    item.district,
    item.market,
    item.commodity.en,
    item.variety,
    item.arrivalDate,
    item.minPrice,
    item.modalPrice,
    item.maxPrice,
  ]
    .join("|")
    .toLowerCase();
}

/** Stable, short id so React keys do not change between refreshes. */
function stableId(key: string): string {
  let hash = 2166136261;

  for (let index = 0; index < key.length; index += 1) {
    hash ^= key.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return `agmarknet-${(hash >>> 0).toString(36)}`;
}

function readField(record: ApiRecord, keys: string[]): string {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return "";
}

function parseRecords(
  records: ApiRecord[],
  fallbackState: string,
): MandiPriceItem[] {
  const prices: MandiPriceItem[] = [];

  for (const record of records) {
    const commodity = readField(record, ["commodity", "Commodity"]);
    const market = readField(record, ["market", "Market"]);
    const state = readField(record, ["state", "State"]) || fallbackState;

    if (!commodity || !market) continue;
    if (!MANDI_STATES.includes(state as (typeof MANDI_STATES)[number])) {
      continue;
    }

    const minPrice = toNumber(record.min_price ?? record.Min_Price);
    const maxPrice = toNumber(record.max_price ?? record.Max_Price);
    const modalPrice = toNumber(record.modal_price ?? record.Modal_Price);

    if (minPrice <= 0 && maxPrice <= 0 && modalPrice <= 0) continue;

    const arrivalDate = normalizeArrivalDate(
      readField(record, ["arrival_date", "Arrival_Date", "arrivalDate"]),
    );
    if (!arrivalDate) continue;

    const item: MandiPriceItem = {
      id: "",
      commodity: localizeCommodity(commodity),
      variety: readField(record, ["variety", "Variety"]),
      market,
      district: readField(record, ["district", "District"]),
      state,
      minPrice,
      maxPrice,
      modalPrice,
      arrivalDate,
    };

    item.id = stableId(recordKey(item));
    prices.push(item);
  }

  return prices;
}

async function fetchStatePrices(
  apiKey: string,
  state: string,
): Promise<MandiPriceItem[]> {
  const filterKeys = ["filters[State]", "filters[state]", "filters[state.keyword]"] as const;
  let lastError: Error | null = null;

  for (const filterKey of filterKeys) {
    try {
      const prices = await fetchStatePricesWithFilter(apiKey, state, filterKey);
      if (prices.length > 0) return prices;
      // Empty result may mean the filter key wasn't accepted; try the next one.
      lastError = new Error(`${state} mandi feed returned no records using ${filterKey}`);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }
  }

  throw lastError ?? new Error(`${state} mandi feed returned no records`);
}

async function fetchStatePricesWithFilter(
  apiKey: string,
  state: string,
  filterKey: string,
): Promise<MandiPriceItem[]> {
  const prices: MandiPriceItem[] = [];
  let offset = 0;
  let total = Number.POSITIVE_INFINITY;
  let pages = 0;

  while (offset < total && pages < MAX_PAGES_PER_REQUEST) {
    const url = new URL(MANDI_API_URL);
    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", String(PAGE_SIZE));
    url.searchParams.set("offset", String(offset));
    if (filterKey && state) {
      url.searchParams.set(filterKey, state);
    }
    // data.gov.in is case-sensitive for this field; wrong case yields empty results.
    url.searchParams.set("sort[Arrival_Date]", "desc");

    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "ManaRaithuNestham/1.0 (+mandi-prices)",
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!response.ok) {
      if (prices.length > 0) break;
      throw new Error(`${state || "All states"} mandi feed returned ${response.status}`);
    }

    const payload = (await response.json()) as ApiResponse;
    const records = payload.records ?? [];
    const payloadError =
      typeof payload.error === "string"
        ? payload.error
        : payload.error?.message ?? payload.message;

    if (payloadError && records.length === 0) {
      if (prices.length > 0) break;
      throw new Error(`${state || "All states"} mandi feed error: ${payloadError}`);
    }

    if (records.length === 0) break;

    const parsed = parseRecords(records, state);
    prices.push(...parsed);
    pages += 1;

    // data.gov.in caps `count` (often at 10 with the public sample key), so
    // advance by the rows actually returned instead of by the requested limit.
    offset += records.length;
    const reportedTotal = Number(payload.total ?? payload.count ?? offset);
    total = Number.isFinite(reportedTotal) && reportedTotal > 0 ? reportedTotal : offset;

    // When scanning the national feed (no state filter) with a rate-limited
    // key, stop early once we've collected a reasonable number of local rows.
    if (!state && prices.length >= 120) break;
  }

  return prices;
}

async function fetchAllStatePrices(apiKey: string): Promise<MandiPriceItem[]> {
  const responses = await Promise.allSettled(
    MANDI_STATES.map((state) => fetchStatePrices(apiKey, state)),
  );

  const seen = new Set<string>();
  const prices: MandiPriceItem[] = [];
  const errors: string[] = [];

  for (const response of responses) {
    if (response.status === "rejected") {
      errors.push(
        response.reason instanceof Error
          ? response.reason.message
          : String(response.reason),
      );
      continue;
    }

    for (const item of response.value) {
      const key = recordKey(item);
      if (seen.has(key)) continue;
      seen.add(key);
      prices.push(item);
    }
  }

  if (prices.length === 0) {
    // Some API deployments ignore state filters; fall back to paging the feed
    // and keeping only Telangana/Andhra Pradesh rows.
    try {
      const fallback = await fetchStatePricesWithFilter(apiKey, "", "");
      for (const item of fallback) {
        const key = recordKey(item);
        if (seen.has(key)) continue;
        seen.add(key);
        prices.push(item);
      }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }

  if (prices.length === 0 && errors.length > 0) {
    throw new Error(errors.join("; "));
  }

  return prices;
}

/**
 * Fetches live AGMARKNET rates directly from data.gov.in. Throws rather than
 * returning invented prices so callers never store an empty or fake snapshot.
 */
export async function fetchMandiPricesFresh(): Promise<MandiPriceSnapshot> {
  const configuredKey = process.env.DATA_GOV_IN_API_KEY?.trim();
  const apiKeys = configuredKey
    ? [configuredKey, PUBLIC_DATA_GOV_IN_API_KEY].filter(
        (key, index, keys) => keys.indexOf(key) === index,
      )
    : [PUBLIC_DATA_GOV_IN_API_KEY];

  let prices: MandiPriceItem[] = [];
  const errors: string[] = [];

  for (const apiKey of apiKeys) {
    try {
      prices = await fetchAllStatePrices(apiKey);
      if (prices.length > 0) break;
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }

  if (prices.length === 0) {
    throw new Error(
      errors.length > 0
        ? `AGMARKNET mandi price feed unavailable: ${errors.join(" | ")}`
        : "AGMARKNET returned no mandi price records for Telangana or Andhra Pradesh",
    );
  }

  prices.sort(
    (a, b) =>
      b.arrivalDate.localeCompare(a.arrivalDate) ||
      a.commodity.en.localeCompare(b.commodity.en) ||
      a.market.localeCompare(b.market) ||
      a.variety.localeCompare(b.variety),
  );

  return {
    prices,
    priceDate: latestDate(prices.map((item) => item.arrivalDate)),
    updatedAt: new Date().toISOString(),
    source: "agmarknet",
  };
}

/**
 * Cached mandi price snapshot for the public page. Revalidated by tag (refresh
 * button) and on the cache schedule below.
 */
async function loadMandiPrices(): Promise<MandiPriceSnapshot> {
  "use cache";
  cacheTag(MANDI_PRICES_CACHE_TAG);
  // AGMARKNET publishes daily; revalidate hourly so the page picks up the new
  // day's snapshot automatically, and allow serving a day-old snapshot if the
  // upstream feed is briefly unavailable.
  cacheLife({ stale: 900, revalidate: 3600, expire: 172800 });

  return fetchMandiPricesFresh();
}

export async function getMandiPrices(): Promise<MandiPriceSnapshot> {
  try {
    return await loadMandiPrices();
  } catch (error) {
    console.warn(
      "Could not load the AGMARKNET mandi price feed:",
      error instanceof Error ? error.message : error,
    );

    // Keep the timestamp empty so the page never reads an unstable
    // `new Date()` during prerendering. The UI hides the date badge when there
    // are no prices.
    return {
      prices: [],
      priceDate: "",
      updatedAt: "",
      source: "unavailable",
    };
  }
}
