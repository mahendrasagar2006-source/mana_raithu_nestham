import Image from "next/image";
import { ArrowUpRight, Download, Smartphone } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { AppItem, Locale } from "@/types/content";
import { pick } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

const appLogos: Record<string, string> = {
  rythuvaaradhi: "/images/rythu%20varadhi.png",
  plantix: "/images/plantix.png",
  "damini: lightning alert": "/images/Damini.jpg",
  "kisan suvidha": "/images/kisan%20suvidha.png",
};

interface AppCardProps {
  app: AppItem;
  locale: Locale;
  labels: Dictionary["common"];
}

export function AppCard({ app, locale, labels }: AppCardProps) {
  const logo = appLogos[app.title.en.trim().toLowerCase()];

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:border-leaf/40 hover:shadow-[0_16px_36px_-24px_rgba(23,77,53,0.55)]">
      <div className="flex items-start justify-between gap-3">
        {logo ? (
          <span className="grid size-12 place-items-center overflow-hidden rounded-2xl border border-line bg-white p-1">
            <Image
              src={logo}
              alt={`${pick(locale, app.title)} logo`}
              width={48}
              height={48}
              className="size-full object-contain"
            />
          </span>
        ) : (
          <span className="grid size-12 place-items-center rounded-2xl bg-forest text-ivory">
            <Smartphone className="size-5" aria-hidden />
          </span>
        )}
        {app.platform ? (
          <Badge tone="muted">{app.platform}</Badge>
        ) : null}
      </div>

      <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-leaf">
        {pick(locale, app.category)}
      </p>

      <h3 className="mt-1 text-base font-semibold text-forest-dark">
        {pick(locale, app.title)}
      </h3>

      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
        {pick(locale, app.description)}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-xs font-semibold">
        {app.officialUrl ? (
          <a
            href={app.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 py-2 text-ivory transition hover:bg-forest-dark"
          >
            {labels.visit}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        ) : null}
        {app.downloadUrl ? (
          <a
            href={app.downloadUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-forest transition hover:border-leaf hover:bg-sand"
          >
            {labels.download}
            <Download className="size-3.5" aria-hidden />
          </a>
        ) : null}
      </div>
    </article>
  );
}
