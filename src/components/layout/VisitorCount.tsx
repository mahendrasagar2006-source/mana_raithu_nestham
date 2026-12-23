"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/types/content";

interface VisitorCountProps {
  locale: Locale;
  label: string;
  unavailableLabel: string;
}

let visitRegistration: Promise<void> | null = null;

function registerVisit(): Promise<void> {
  if (!visitRegistration) {
    visitRegistration = fetch("/api/visits", {
      method: "POST",
      cache: "no-store",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Visit registration returned ${response.status}`);
        }
      })
      .finally(() => {
        visitRegistration = null;
      });
  }

  return visitRegistration;
}

export function VisitorCount({
  locale,
  label,
  unavailableLabel,
}: VisitorCountProps) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function loadCount() {
      try {
        await registerVisit();
      } catch (error) {
        console.error("Could not register this site visit:", error);
      }

      try {
        const response = await fetch("/api/visits", { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`Visit count request returned ${response.status}`);
        }

        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("count" in result) ||
          typeof result.count !== "number" ||
          !Number.isSafeInteger(result.count) ||
          result.count < 0
        ) {
          throw new Error("Visit count response was invalid");
        }

        if (active) setCount(result.count);
      } catch (error) {
        console.error("Could not load the site visit count:", error);
      }
    }

    void loadCount();
    return () => {
      active = false;
    };
  }, []);

  const formattedCount =
    count === null
      ? unavailableLabel
      : new Intl.NumberFormat(locale === "te" ? "te-IN" : "en-IN").format(count);

  return (
    <p aria-live="polite">
      {label}: <span className="font-semibold text-forest">{formattedCount}</span>
    </p>
  );
}
