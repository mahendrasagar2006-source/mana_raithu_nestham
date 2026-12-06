import type { Locale } from "@/types/content";

export const locales = ["en", "te"] as const satisfies readonly Locale[];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
