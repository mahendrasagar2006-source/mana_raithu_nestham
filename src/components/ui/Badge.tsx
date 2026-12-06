import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "forest" | "leaf" | "gold" | "muted";

const tones: Record<Tone, string> = {
  forest: "bg-forest/10 text-forest",
  leaf: "bg-leaf/10 text-leaf",
  gold: "bg-gold-soft text-forest-dark",
  muted: "bg-sand text-muted",
};

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

export function Badge({ children, tone = "forest", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
