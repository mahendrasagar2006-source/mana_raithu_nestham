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

const PAGE_SIZE = 1000;
const MAX_PAGES_PER_STATE = 20;
const REQUEST_TIMEOUT_MS = 15000;

interface ApiRecord {
  state?: string;
  district?: string;
  market?: string;
  commodity?: string;
  variety?: string;
  grade?: string;
  arrival_date?: string;
  min_price?: number | string;
  max_price?: number | string;
  modal_price?: number | string;
}

interface ApiResponse {
  records?: ApiRecord[];
  total?: number | string;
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

function parseRecords(
  records: ApiRecord[],
  fallbackState: string,
): MandiPriceItem[] {
  const prices: MandiPriceItem[] = [];

  for (const record of records) {
    const commodity = record.commodity?.trim();
    const market = record.market?.trim();
    const state = record.state?.trim() || fallbackState;

    if (!commodity || !market) continue;
    if (!MANDI_STATES.includes(state as (typeof MANDI_STATES)[number])) {
      continue;
    }

    const minPrice = toNumber(record.min_price);
    const maxPrice = toNumber(record.max_price);
    const modalPrice = toNumber(record.modal_price);

    if (minPrice <= 0 && maxPrice <= 0 && modalPrice <= 0) continue;

    const arrivalDate = normalizeArrivalDate(record.arrival_date);
    if (!arrivalDate) continue;

    const item: MandiPriceItem = {
      id: "",
      commodity: localizeCommodity(commodity),
      variety: record.variety?.trim() ?? "",
      market,
      district: record.district?.trim() ?? "",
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
  const prices: MandiPriceItem[] = [];
  let offset = 0;
  let total = Number.POSITIVE_INFINITY;

  for (
    let page = 0;
    page < MAX_PAGES_PER_STATE && offset < total;
    page += 1
  ) {
    const url = new URL(MANDI_API_URL);
    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", String(PAGE_SIZE));
    url.searchParams.set("offset", String(offset));
    url.searchParams.set("filters[state.keyword]", state);
    url.searchParams.set("sort[arrival_date]", "desc");

    const response = await fetch(url, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      throw new Error(`${state} mandi feed returned ${response.status}`);
    }

    const payload = (await response.json()) as ApiResponse;
    const records = payload.records ?? [];

    if (records.length === 0) break;

    prices.push(...parseRecords(records, state));

    // data.gov.in caps `count` (often at 10 with the public sample key), so
    // advance by the rows actually returned instead of by the requested limit.
    offset += records.length;
    total = Number(payload.total ?? offset);
  }

  return prices;
}

/**
 * Loads live AGMARKNET rates. Throws rather than returning invented prices so
 * the cache never stores an empty or fake snapshot.
 */
async function loadMandiPrices(): Promise<MandiPriceSnapshot> {
  "use cache";
  cacheTag(MANDI_PRICES_CACHE_TAG);
  // AGMARKNET publishes once a day; refresh every 15 minutes so the page picks
  // up the new snapshot quickly without hammering the public API key.
  cacheLife({ stale: 300, revalidate: 900, expire: 86400 });

  const apiKey =
    process.env.DATA_GOV_IN_API_KEY?.trim() || PUBLIC_DATA_GOV_IN_API_KEY;

  const responses = await Promise.allSettled(
    MANDI_STATES.map((state) => fetchStatePrices(apiKey, state)),
  );

  const seen = new Set<string>();
  const prices: MandiPriceItem[] = [];

  for (const response of responses) {
    if (response.status === "rejected") {
      console.warn(
        "Mandi price feed unavailable:",
        response.reason instanceof Error
          ? response.reason.message
          : response.reason,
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
    throw new Error(
      "AGMARKNET returned no mandi price records for Telangana or Andhra Pradesh",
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
