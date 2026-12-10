import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

const publicPaths = [
  "",
  "/about",
  "/apps",
  "/events",
  "/farmer-corner",
  "/news",
  "/mandi-prices",
  "/schemes",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    publicPaths.map((path) => ({
      url: new URL(`/${locale}${path}`, siteUrl).toString(),
      changeFrequency: path === "" ? "daily" : "weekly",
      priority: path === "" ? 1 : 0.7,
    })),
  );
}
