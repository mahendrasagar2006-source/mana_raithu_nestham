import { NextResponse } from "next/server";
import { fetchMandiPricesFresh } from "@/services/mandi";

/**
 * On-demand endpoint that fetches live mandi prices directly from AGMARKNET.
 * This bypasses the "use cache" snapshot so it can be used to verify the feed
 * and to power client-side refreshes. It is not cached by Next.js.
 */
export async function GET() {
  try {
    const snapshot = await fetchMandiPricesFresh();
    return NextResponse.json(snapshot, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        prices: [],
        priceDate: "",
        updatedAt: "",
        source: "unavailable",
        error: "Could not fetch live mandi prices.",
        detail: message,
      },
      {
        status: 502,
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      },
    );
  }
}
