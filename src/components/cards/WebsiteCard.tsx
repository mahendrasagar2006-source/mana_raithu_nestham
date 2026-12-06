import { ArrowUpRight, Globe2 } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, WebsiteItem } from "@/types/content";
import { pick } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface WebsiteCardProps {
  website: WebsiteItem;
  locale: Locale;
  labels: Dictionary["common"];
}

export function WebsiteCard({ website, locale, labels }: WebsiteCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:border-leaf/40 hover:shadow-[0_16px_36px_-24px_rgba(23,77,53,0.55)]">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-sand text-forest">
          <Globe2 className="size-5" aria-hidden />
        </span>
        <Badge tone="gold">{pick(locale, website.category)}</Badge>
      </div>

      <h3 className="mt-4 text-base font-semibold text-forest-dark">
        {pick(locale, website.title)}
      </h3>

      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
        {pick(locale, website.description)}
      </p>

      <a
        href={website.officialUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-xs font-semibold text-forest transition hover:text-leaf"
      >
        {labels.visit}
        <ArrowUpRight className="size-3.5" aria-hidden />
      </a>
    </article>
  );
}
