import Image from "next/image";
import type { FarmerStoryItem, Locale } from "@/types/content";
import { initials, pick } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface FarmerCardProps {
  farmer: FarmerStoryItem;
  locale: Locale;
}

export function FarmerCard({ farmer, locale }: FarmerCardProps) {
  return (
    <article className="relative flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_20px_40px_-28px_rgba(23,77,53,0.55)]">
      <span
        aria-hidden
        className="pointer-events-none absolute right-5 top-2 font-serif text-6xl leading-none text-gold-soft"
      >
        &ldquo;
      </span>

      <div className="flex items-center gap-3">
        <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-forest text-sm font-semibold text-ivory">
          {farmer.imageUrl ? (
            <Image
              src={farmer.imageUrl}
              alt={farmer.farmerName}
              fill
              sizes="48px"
              className="object-cover"
            />
          ) : (
            initials(farmer.farmerName)
          )}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg font-medium text-forest-dark">
            {farmer.farmerName}
          </h3>
          <p className="truncate text-xs text-muted">
            {[farmer.village, farmer.district].filter(Boolean).join(", ")}
          </p>
        </div>
      </div>

      <Badge tone="gold" className="mt-4 w-fit">
        {pick(locale, farmer.crop)}
      </Badge>

      <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-muted">
        {pick(locale, farmer.story)}
      </p>
    </article>
  );
}
