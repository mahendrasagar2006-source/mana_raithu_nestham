import { ArrowUpRight, MapPin } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { EventItem, Locale } from "@/types/content";
import {
  cn,
  formatDay,
  formatMonthShort,
  isPastDate,
  pick,
} from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface EventCardProps {
  event: EventItem;
  locale: Locale;
  labels: Dictionary["common"];
  now: number;
}

export function EventCard({ event, locale, labels, now }: EventCardProps) {
  const past = isPastDate(event.endDate ?? event.eventDate, now);
  const title = pick(locale, event.title);
  const description = pick(locale, event.description);
  const webpageUrl = event.officialUrl ?? event.registrationUrl;
  const place = [event.district, event.state].filter(Boolean).join(", ");

  return (
    <article className="group flex h-full gap-4 rounded-3xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-leaf/40 hover:shadow-[0_20px_40px_-28px_rgba(23,77,53,0.55)]">
      <div
        className={cn(
          "flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-2xl text-center",
          past ? "bg-sand text-muted" : "bg-gold-soft text-forest-dark",
        )}
      >
        <span className="text-xl font-semibold leading-none">
          {formatDay(event.eventDate)}
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider">
          {formatMonthShort(event.eventDate, locale)}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-medium leading-snug text-forest-dark">
            {webpageUrl ? (
              <a
                href={webpageUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-leaf hover:underline"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          <Badge
            tone={past ? "muted" : "leaf"}
            className="shrink-0 whitespace-nowrap"
          >
            {past ? labels.past : labels.upcoming}
          </Badge>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-leaf" aria-hidden />
            {event.location}
          </span>
          {place ? <span className="text-muted/80">{place}</span> : null}
          {event.officialUrl || event.registrationUrl ? (
            <span className="ml-auto flex flex-wrap items-center gap-3">
              {event.officialUrl ? (
                <a
                  href={event.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-forest transition hover:text-leaf"
                >
                  {labels.officialLink}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              ) : null}
              {event.registrationUrl ? (
                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-forest transition hover:text-leaf"
                >
                  {labels.register}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              ) : null}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
