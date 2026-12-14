"use server";

import { updateTag } from "next/cache";
import { MANDI_PRICES_CACHE_TAG } from "@/services/mandi";

export async function refreshMandiPrices() {
  updateTag(MANDI_PRICES_CACHE_TAG);
}
