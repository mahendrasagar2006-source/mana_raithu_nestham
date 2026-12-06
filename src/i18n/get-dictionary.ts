import type { Locale } from "@/types/content";
import en from "./dictionaries/en.json";
import te from "./dictionaries/te.json";

const dictionaries = { en, te };

export type Dictionary = typeof en;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] as Dictionary;
}
