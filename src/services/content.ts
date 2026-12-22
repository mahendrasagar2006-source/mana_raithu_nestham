import { apps } from "@/data/apps";
import { events } from "@/data/events";
import { farmers } from "@/data/farmers";
import { news } from "@/data/news";
import { schemes } from "@/data/schemes";
import { websites } from "@/data/websites";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  AppItem,
  EventItem,
  FarmerStoryItem,
  Locale,
  LocalizedText,
  NewsItem,
  SchemeItem,
  WebsiteItem,
} from "@/types/content";
import type {
  AppRow,
  EventRow,
  FarmerStoryRow,
  NewsRow,
  SchemeRow,
  WebsiteRow,
} from "@/types/database";

const EMPTY_TEXT: LocalizedText = { en: "", te: "" };
const VISIBLE_APP_IDS = new Set([
  "app-rythuvaaradhi",
  "app-plantix",
  "app-damini",
  "app-kisan-suvidha",
  "app-dehaat",
]);
const VISIBLE_APP_TITLES = new Set([
  "rythuvaaradhi",
  "రైతు వారధి",
  "plantix",
  "ప్లాంటిక్స్",
  "damini: lightning alert",
  "damini lightning alert",
  "దామిని: పిడుగుల హెచ్చరిక",
  "kisan suvidha",
  "కిసాన్ సువిధ",
  "dehaat",
  "దేహాత్",
]);

export function filterVisibleApps(items: AppItem[]): AppItem[] {
  return items.filter(
    (app) =>
      VISIBLE_APP_IDS.has(app.id) ||
      [app.title.en, app.title.te].some((title) =>
        VISIBLE_APP_TITLES.has(title.trim().toLowerCase()),
      ),
  );
}

const VISIBLE_WEBSITE_IDS = new Set([
  "web-agmarknet",
  "web-ai-crop-prediction",
  "web-ap-agri",
  "web-telangana-agri",
  "web-telangana-farmer-registry",
]);
const VISIBLE_WEBSITE_TITLES = new Set([
  "agmarknet",
  "అగ్మార్క్‌నెట్",
  "ai crop prediction",
  "ai పంట సూచన",
  "andhra pradesh agriculture department",
  "ఆంధ్రప్రదేశ్ వ్యవసాయ శాఖ",
  "telangana agriculture department",
  "తెలంగాణ వ్యవసాయ శాఖ",
  "telangana farmer registry",
  "తెలంగాణ రైతు రిజిస్ట్రీ",
]);

export function filterVisibleWebsites(
  items: WebsiteItem[],
): WebsiteItem[] {
  return items.filter(
    (website) =>
      VISIBLE_WEBSITE_IDS.has(website.id) ||
      [website.title.en, website.title.te].some((title) =>
        VISIBLE_WEBSITE_TITLES.has(title.trim().toLowerCase()),
      ),
  );
}

function localized(value: unknown, fallback = ""): LocalizedText {
  if (value && typeof value === "object" && "en" in value && "te" in value) {
    return value as LocalizedText;
  }
  if (typeof value === "string" && value.length > 0) {
    return { en: value, te: value };
  }
  return { en: fallback, te: fallback };
}

export async function getEvents(): Promise<EventItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return events;

  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("status", "published")
    .order("event_date", { ascending: true });

  if (error || !data) return events;

  return (data as EventRow[]).map((row) => ({
    id: row.id,
    title: localized(row.title),
    description: localized(row.description),
    eventDate: row.event_date,
    endDate: row.end_date ?? undefined,
    location: row.location ?? "",
    district: row.district ?? "",
    state: row.state ?? undefined,
    imageUrl: row.image_url ?? undefined,
    officialUrl: row.official_url ?? undefined,
    registrationUrl: row.registration_url ?? undefined,
    status: row.status,
  }));
}

export async function getApps(): Promise<AppItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return filterVisibleApps(apps);

  const { data, error } = await supabase
    .from("apps")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error || !data) return filterVisibleApps(apps);

  const publishedApps = (data as AppRow[]).map((row) => ({
    id: row.id,
    title: localized(row.title),
    description: localized(row.description),
    category: localized(row.category, "App"),
    platform: row.platform ?? "",
    downloadUrl: row.download_url ?? undefined,
    officialUrl: row.official_url ?? undefined,
    imageUrl: row.image_url ?? undefined,
    status: row.status,
  }));

  return filterVisibleApps(publishedApps);
}

export async function getWebsites(): Promise<WebsiteItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return filterVisibleWebsites(websites);

  const { data, error } = await supabase
    .from("websites")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error || !data) return filterVisibleWebsites(websites);

  const publishedWebsites = (data as WebsiteRow[]).map((row) => ({
    id: row.id,
    title: localized(row.title),
    description: localized(row.description),
    category: localized(row.category, "Website"),
    officialUrl: row.official_url,
    imageUrl: row.image_url ?? undefined,
    status: row.status,
  }));

  return filterVisibleWebsites(publishedWebsites);
}

export async function getNews(): Promise<NewsItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return news;

  const { data, error } = await supabase
    .from("news_articles")
    .select("*")
    .eq("status", "published")
    .eq("approval_status", "approved")
    .order("published_at", { ascending: false });

  if (error || !data) return news;

  const databaseNews = (data as NewsRow[]).map((row) => ({
    id: row.id,
    title: localized(row.title),
    summary: localized(row.summary),
    sourceName: row.source_name ?? "Source",
    sourceUrl: row.source_url,
    region: row.region ?? "national",
    category: localized(row.category, "News"),
    publishedAt: row.published_at ?? row.collected_at ?? "",
    imageUrl: row.image_url ?? undefined,
    approvalStatus: row.approval_status,
    status: row.status,
  }));

  const databaseIds = new Set(databaseNews.map((item) => item.id));
  const fallbackNews = news.filter((item) => !databaseIds.has(item.id));
  return [...databaseNews, ...fallbackNews];
}

export async function getSchemes(): Promise<SchemeItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return schemes;

  const { data, error } = await supabase
    .from("schemes")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error || !data) return schemes;

  const databaseSchemes = (data as SchemeRow[]).map((row) => ({
    id: row.id,
    title: localized(row.title),
    description: localized(row.description),
    department: localized(row.department, "Government"),
    eligibility: localized(row.eligibility),
    benefits: localized(row.benefits),
    applicationUrl: row.application_url ?? undefined,
    imageUrl: row.image_url ?? undefined,
    status: row.status,
  }));

  const canonicalTitles = new Set(
    schemes.map((scheme) => scheme.title.en.trim().toLowerCase()),
  );
  const canonicalAliases = [
    "pm-kisan",
    "pmfby",
    "fasal bima",
    "kisan credit card",
    "soil health",
    "agricultural mechanization",
    "sub-mission",
    "e-nam",
    "national agriculture market",
    "krishi sinch",
    "agriculture infrastructure fund",
  ];
  const databaseExtras = databaseSchemes.filter(
    (scheme) => {
      const title = scheme.title.en.trim().toLowerCase();
      return (
        !canonicalTitles.has(title) &&
        !title.includes("pradhan mantri kisan samman nidhi") &&
        !title.includes("rythu") &&
        !title.includes("sukhibhava") &&
        !canonicalAliases.some((alias) => title.includes(alias))
      );
    },
  );

  return [...schemes, ...databaseExtras];
}

export async function getFarmerStories(): Promise<FarmerStoryItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return farmers;

  const { data, error } = await supabase
    .from("farmer_stories")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error || !data) return farmers;

  return (data as FarmerStoryRow[]).map((row) => ({
    id: row.id,
    farmerName: row.farmer_name,
    village: row.village ?? "",
    district: row.district ?? "",
    crop: localized(row.crop, "Farming"),
    story: localized(row.story),
    imageUrl:
      row.image_url ??
      (row.farmer_name.trim().toLowerCase() === "thimmappa"
        ? "/images/thimmappa.jpg"
        : undefined),
    status: row.status,
  }));
}

export function sortEventsByDate(
  items: EventItem[],
  direction: "asc" | "desc" = "asc",
): EventItem[] {
  const sorted = [...items].sort(
    (a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime(),
  );
  return direction === "asc" ? sorted : sorted.reverse();
}

const TELUGU_STATES = new Set([
  "telangana",
  "andhra pradesh",
  "andhra",
  "ap",
  "ts",
]);

function isTeluguState(state: string | undefined): boolean {
  return state ? TELUGU_STATES.has(state.trim().toLowerCase()) : false;
}

/**
 * Upcoming events are shown Telugu-state (Telangana / Andhra Pradesh) first,
 * then all other states, and by nearest date within each group.
 */
export function sortEventsByPriority(
  items: EventItem[],
  direction: "asc" | "desc" = "asc",
): EventItem[] {
  return [...items].sort((a, b) => {
    const statePriority =
      Number(isTeluguState(b.state)) - Number(isTeluguState(a.state));

    if (statePriority !== 0) return statePriority;

    const dateDiff =
      new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime();
    return direction === "asc" ? dateDiff : -dateDiff;
  });
}

export function sortNewsByDate(items: NewsItem[]): NewsItem[] {
  return [...items].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export type { Locale };
export { EMPTY_TEXT };
