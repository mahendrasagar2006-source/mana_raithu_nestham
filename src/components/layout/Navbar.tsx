"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  GraduationCap,
  Info,
  Landmark,
  Menu,
  MapPin,
  Newspaper,
  Smartphone,
  Sprout,
  Users,
  X,
} from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/types/content";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavbarProps {
  locale: Locale;
  labels: Dictionary["nav"];
  siteName: string;
  tagline: string;
}

const primaryItems = [
  { key: "home", path: "" },
  { key: "events", path: "events" },
  { key: "apps", path: "apps" },
  { key: "farmers", path: "farmer-corner" },
  { key: "news", path: "news" },
  { key: "schemes", path: "schemes" },
  { key: "learning", path: "learning" },
] as const;

const mobileIcons = {
  home: Sprout,
  events: CalendarDays,
  apps: Smartphone,
  farmers: Users,
  news: Newspaper,
  schemes: Landmark,
  learning: GraduationCap,
  about: Info,
} as const;

export function Navbar({
  locale,
  labels,
  siteName,
  tagline,
}: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [logoMissing, setLogoMissing] = useState(false);

  const hrefFor = (path: string) =>
    path ? `/${locale}/${path}` : `/${locale}`;

  const isActive = (path: string) => {
    const href = hrefFor(path);
    if (path === "") return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div className="bg-forest-dark text-ivory/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-[11px] sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden />
            {locale === "te"
              ? "తెలంగాణ • ఆంధ్రప్రదేశ్"
              : "Telangana • Andhra Pradesh"}
          </span>
          <span className="hidden sm:inline">
            {locale === "te" ? "తెలుగు • ఇంగ్లీష్" : "Telugu • English"}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
          <Link
            href={`/${locale}`}
            onClick={() => setOpen(false)}
            className="flex min-w-0 items-center gap-3"
          >
            <span className="grid size-11 shrink-0 place-items-center lg:size-12">
              {logoMissing ? (
                <span className="grid size-full place-items-center rounded-xl bg-forest text-ivory">
                  <Sprout className="size-5" aria-hidden />
                </span>
              ) : (
                <Image
                  src="/logo.png.png"
                  alt={siteName}
                  width={96}
                  height={96}
                  priority
                  onError={() => setLogoMissing(true)}
                  className="h-full w-full object-contain"
                />
              )}
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[15px] font-semibold tracking-tight text-forest-dark">
                {siteName}
              </span>
              <span className="truncate text-[11px] text-muted">
                {tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {primaryItems.map((item) => (
              <Link
                key={item.key}
                href={hrefFor(item.path)}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition",
                  isActive(item.path)
                    ? "bg-forest/10 text-forest"
                    : "text-muted hover:bg-sand hover:text-forest",
                )}
              >
                {labels[item.key]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-xl border border-line bg-white text-forest lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-line bg-ivory lg:hidden">
            <nav className="mx-auto grid max-w-6xl gap-1 px-4 py-4 sm:px-6">
              {[...primaryItems, { key: "about", path: "about" } as const].map(
                (item) => {
                  const Icon = mobileIcons[item.key];
                  return (
                    <Link
                      key={item.key}
                      href={hrefFor(item.path)}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition",
                        isActive(item.path)
                          ? "bg-forest text-ivory"
                          : "text-charcoal hover:bg-sand",
                      )}
                    >
                      <Icon className="size-4" aria-hidden />
                      {labels[item.key]}
                    </Link>
                  );
                },
              )}
              <div className="mt-2 border-t border-line pt-3">
                <LanguageSwitcher
                  locale={locale}
                  onNavigate={() => setOpen(false)}
                />
              </div>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
