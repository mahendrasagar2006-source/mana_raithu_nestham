import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, SchemeItem } from "@/types/content";
import { pick } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface SchemeCardProps {
  scheme: SchemeItem;
  locale: Locale;
  labels: Dictionary["common"];
}

export function SchemeCard({ scheme, locale, labels }: SchemeCardProps) {
  const department = pick(locale, scheme.department);
  const eligibility = pick(locale, scheme.eligibility);
  const benefits = pick(locale, scheme.benefits);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:border-gold/60 hover:shadow-[0_16px_36px_-24px_rgba(23,77,53,0.55)]">
      <Badge tone="leaf" className="w-fit normal-case tracking-normal">
        {department}
      </Badge>

      <h3 className="mt-4 text-lg font-semibold leading-snug text-forest-dark">
        {pick(locale, scheme.title)}
      </h3>

      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
        {pick(locale, scheme.description)}
      </p>

      <dl className="mt-5 space-y-3 border-t border-line pt-4">
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
            {labels.eligibility}
          </dt>
          <dd className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">
            {eligibility}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
            {labels.benefits}
          </dt>
          <dd className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">
            {benefits}
          </dd>
        </div>
      </dl>

      {scheme.applicationUrl ? (
        <a
          href={scheme.applicationUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-ivory transition hover:bg-forest-dark"
        >
          {labels.apply}
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      ) : null}
    </article>
  );
}
