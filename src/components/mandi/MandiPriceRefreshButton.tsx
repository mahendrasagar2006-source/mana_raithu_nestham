"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { refreshMandiPrices } from "@/app/[locale]/mandi-prices/actions";
import { cn } from "@/lib/utils";

interface MandiPriceRefreshButtonProps {
  labels: {
    refresh: string;
    refreshing: string;
    refreshFailed: string;
  };
}

export function MandiPriceRefreshButton({
  labels,
}: MandiPriceRefreshButtonProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [refreshFailed, setRefreshFailed] = useState(false);

  function handleRefresh() {
    setRefreshFailed(false);
    startTransition(async () => {
      try {
        // Expire the cached snapshot before loading it through the API route.
        await refreshMandiPrices();
        const res = await fetch("/api/mandi-prices", { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`Mandi price API returned ${res.status}`);
        }
        const data = (await res.json()) as { source?: string; prices?: unknown[] };
        if (data.source !== "agmarknet" || !Array.isArray(data.prices) || data.prices.length === 0) {
          throw new Error("Mandi price API returned no prices");
        }

        // The API route now populated the shared cache, so this reuses that data.
        router.refresh();
      } catch (error) {
        console.error("Could not refresh mandi prices:", error);
        setRefreshFailed(true);
      }
    });
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleRefresh}
        disabled={pending}
        aria-busy={pending}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-ivory transition hover:bg-white/20",
          pending && "cursor-wait opacity-70",
        )}
      >
        <RefreshCw className={cn("size-3.5", pending && "animate-spin")} aria-hidden />
        {pending ? labels.refreshing : labels.refresh}
      </button>
      {refreshFailed ? (
        <span role="alert" className="text-xs text-ivory">
          {labels.refreshFailed}
        </span>
      ) : null}
    </div>
  );
}
