import { BookOpen, FileText, Video } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { LearningItem, Locale, LearningType } from "@/types/content";
import { pick } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

const icons: Record<LearningType, typeof BookOpen> = {
  guide: BookOpen,
  article: FileText,
  video: Video,
};

interface LearningCardProps {
  item: LearningItem;
  locale: Locale;
  types: Dictionary["learningTypes"];
}

export function LearningCard({ item, locale, types }: LearningCardProps) {
  const Icon = icons[item.contentType];

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:border-leaf/40 hover:shadow-[0_16px_36px_-24px_rgba(23,77,53,0.55)]">
      <div className="flex items-center justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-leaf/10 text-leaf">
          <Icon className="size-5" aria-hidden />
        </span>
        <Badge tone="muted">{types[item.contentType]}</Badge>
      </div>

      <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-leaf">
        {pick(locale, item.cropCategory)}
      </p>

      <h3 className="mt-1 text-base font-semibold leading-snug text-forest-dark">
        {pick(locale, item.title)}
      </h3>

      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
        {pick(locale, item.description)}
      </p>
    </article>
  );
}
