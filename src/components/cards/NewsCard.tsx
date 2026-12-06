import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, NewsItem } from "@/types/content";
import { formatDate, pick } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface NewsCardProps {
  article: NewsItem;
  locale: Locale;
  regions: Dictionary["regions"];
}

export function NewsCard({ article, locale, regions }: NewsCardProps) {
  return (
    <a
      href={article.sourceUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:border-leaf/40 hover:shadow-[0_16px_36px_-24px_rgba(23,77,53,0.55)]"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="gold">{regions[article.region]}</Badge>
        <Badge tone="muted">{pick(locale, article.category)}</Badge>
      </div>

      <h3 className="mt-4 text-base font-semibold leading-snug text-forest-dark">
        {pick(locale, article.title)}
      </h3>

      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
        {pick(locale, article.summary)}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-muted">
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <span className="truncate">{article.sourceName}</span>
          <ArrowUpRight
            className="size-3.5 shrink-0 text-leaf transition group-hover:text-forest"
            aria-hidden
          />
        </span>
        <time dateTime={article.publishedAt} className="shrink-0">
          {formatDate(article.publishedAt, locale)}
        </time>
      </div>
    </a>
  );
}
