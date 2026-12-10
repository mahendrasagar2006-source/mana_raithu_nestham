import { cacheLife } from "next/cache";
import { getSampleMandiPrices } from "@/data/mandi-prices";
import {
  latestDate,
  localizeCommodity,
  normalizeArrivalDate,
} from "@/lib/mandi";
import type { MandiPriceItem, MandiPriceSnapshot } from "@/types/content";

const MANDI_API_URL =
  "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070";

const MANDI_STATES = ["Telangana", "Andhra Pradesh"] as const;
const PAGE_SIZE = 1000;
const MAX_PAGES_PER_STATE = 3;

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
    item.modalPrice,
  ]
    .join("|")
    .toLowerCase();
}

async function fetchStatePrices(
  apiKey: string,
  state: string,
): Promise<MandiPriceItem[]> {
  const prices: MandiPriceItem[] = [];

  for (let page = 0; page < MAX_PAGES_PER_STATE; page += 1) {
    const url = new URL(MANDI_API_URL);
    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", String(PAGE_SIZE));
    url.searchParams.set("offset", String(page * PAGE_SIZE));
    url.searchParams.set("filters[state.keyword]", state);

    const response = await fetch(url, {
      signal: AbortSignal.timeout(9000),
    });

    if (!response.ok) {
      throw new Error(`${state} mandi feed returned ${response.status}`);
    }

    const payload = (await response.json()) as ApiResponse;
    const records = payload.records ?? [];

    records.forEach((record, index) => {
      const commodity = record.commodity?.trim();
      const market = record.market?.trim();

      if (!commodity || !market) return;

      const minPrice = toNumber(record.min_price);
      const maxPrice = toNumber(record.max_price);
      const modalPrice = toNumber(record.modal_price);

      if (minPrice <= 0 && maxPrice <= 0 && modalPrice <= 0) return;

      const arrivalDate =
        normalizeArrivalDate(record.arrival_date) ||
        new Date().toISOString().slice(0, 10);

      prices.push({
        id: `agmarknet-${state}-${page}-${index}`,
        commodity: localizeCommodity(commodity),
        variety: record.variety?.trim() ?? "",
        market,
        district: record.district?.trim() ?? "",
        state: record.state?.trim() || state,
        minPrice,
        maxPrice,
        modalPrice,
        arrivalDate,
      });
    });

    const total = Number(payload.total ?? records.length);
    const loaded = (page + 1) * PAGE_SIZE;

    if (records.length < PAGE_SIZE || loaded >= total) break;
  }

  return prices;
}

export async function getMandiPrices(): Promise<MandiPriceSnapshot> {
  "use cache";
  cacheLife("hours");

  const apiKey = process.env.DATA_GOV_IN_API_KEY?.trim();

  if (apiKey) {
    try {
      const responses = await Promise.allSettled(
        MANDI_STATES.map((state) => fetchStatePrices(apiKey, state)),
      );

      const seen = new Set<string>();
      const prices: MandiPriceItem[] = [];

      for (const response of responses) {
        if (response.status !== "fulfilled") {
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

      if (prices.length > 0) {
        return {
          prices,
          priceDate: latestDate(prices.map((item) => item.arrivalDate)),
          updatedAt: new Date().toISOString(),
          source: "agmarknet",
        };
      }
    } catch (error) {
      console.warn(
        "Could not load the AGMARKNET mandi price feed:",
        error instanceof Error ? error.message : error,
      );
    }
  }

  const fallback = getSampleMandiPrices();

  return {
    prices: fallback,
    priceDate: latestDate(fallback.map((item) => item.arrivalDate)),
    updatedAt: new Date().toISOString(),
    source: "sample",
  };
}
