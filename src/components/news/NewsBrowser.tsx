"use client";

import { useState } from "react";
import { NewsCard } from "@/components/cards/NewsCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, NewsItem, RegionKey } from "@/types/content";
import { cn } from "@/lib/utils";

type RegionFilter = RegionKey | "all";

const regionOrder: RegionKey[] = [
  "telangana",
  "andhra-pradesh",
  "national",
  "international",
];

interface NewsBrowserProps {
  items: NewsItem[];
  locale: Locale;
  dict: Dictionary;
}

export function NewsBrowser({ items, locale, dict }: NewsBrowserProps) {
  const [region, setRegion] = useState<RegionFilter>("all");

  const filtered =
    region === "all" ? items : items.filter((item) => item.region === region);

  const filters: RegionFilter[] = ["all", ...regionOrder];

  return (
    <div>
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {filters.map((filter) => {
          const active = region === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setRegion(filter)}
              aria-pressed={active}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition",
                active
                  ? "border-forest bg-forest text-ivory"
                  : "border-line bg-white text-muted hover:border-leaf hover:text-forest",
              )}
            >
              {filter === "all" ? dict.common.all : dict.regions[filter]}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-muted">
        {filtered.length} {dict.nav.news}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              locale={locale}
              regions={dict.regions}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <EmptyState message={dict.sections.news.empty} />
        </div>
      )}
    </div>
  );
}
