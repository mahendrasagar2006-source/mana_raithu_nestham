"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2 } from "lucide-react";
import type { Locale } from "@/types/content";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: Locale;
  onNavigate?: () => void;
  className?: string;
}

export function LanguageSwitcher({
  locale,
  onNavigate,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const target: Locale = locale === "en" ? "te" : "en";

  const segments = (pathname || `/${locale}`).split("/");
  segments[1] = target;
  const href = segments.join("/") || `/${target}`;
  const label = target === "te" ? "తెలుగు" : "English";

  return (
    <Link
      href={href}
      hrefLang={target}
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000; samesite=lax`;
        onNavigate?.();
      }}
      aria-label={`Switch language to ${label}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-forest transition hover:border-leaf hover:bg-sand",
        className,
      )}
    >
      <Globe2 className="size-3.5" aria-hidden />
      {label}
    </Link>
  );
}
