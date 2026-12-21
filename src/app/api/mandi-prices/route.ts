import { connection, NextResponse } from "next/server";
import { getMandiPrices } from "@/services/mandi";

/**
 * Serve the shared cached AGMARKNET snapshot so page loads and refreshes do
 * not trigger duplicate upstream requests.
 */
export async function GET() {
  try {
    await connection();
    const snapshot = await getMandiPrices();
    if (snapshot.source !== "agmarknet" || snapshot.prices.length === 0) {
      return NextResponse.json(
        {
          ...snapshot,
          error: "Could not fetch live mandi prices.",
        },
        {
          status: 502,
          headers: {
            "Cache-Control": "no-store, max-age=0",
          },
        },
      );
    }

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
