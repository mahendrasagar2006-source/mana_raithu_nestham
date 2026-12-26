import { getNews } from "@/services/content";
import type { NewsItem, RegionKey } from "@/types/content";

const AGRICULTURE_TITLE_QUERY =
  "agriculture OR agricultural OR farming OR farmers OR crop OR livestock OR fertilizer OR irrigation";
const TELANGANA_TITLE_QUERY =
  "(agriculture OR farming OR farmers OR crop) AND Telangana";
const ANDHRA_PRADESH_TITLE_QUERY =
  '(agriculture OR farming OR farmers OR crop) AND "Andhra Pradesh"';

interface NewsDataArticle {
  id: string;
  title: string;
  meta_description?: string;
  content?: string;
  url: string;
  published_at?: string;
  fetched_at?: string;
  category?: string[];
  media?: {
    image_url?: string;
  };
  source?: {
    name?: string;
  };
  ai?: {
    summary?: string;
    region?: string[];
  };
}

interface NewsDataResponse {
  status: string;
  results: unknown[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function getFirstString(value: unknown): string {
  return Array.isArray(value) ? value.map(getString).find(Boolean) ?? "" : "";
}

function getRegion(article: NewsDataArticle, summary: string): RegionKey {
  const text = [
    article.title,
    summary,
    ...(article.ai?.region ?? []),
  ]
    .join(" ")
    .toLowerCase();

  if (text.includes("telangana")) return "telangana";
  if (text.includes("andhra pradesh") || text.includes("andhra")) {
    return "andhra-pradesh";
  }
  return "national";
}

function parseArticle(
  value: unknown,
  regionOverride?: RegionKey,
): NewsItem | null {
  if (!isRecord(value)) return null;

  const id = getString(value.id);
  const title = getString(value.title);
  const sourceUrl = getString(value.url);
  const publishedAt = getString(value.published_at) || getString(value.fetched_at);

  if (!id || !title || !sourceUrl || !Number.isFinite(Date.parse(publishedAt))) {
    return null;
  }

  let articleUrl: URL;
  try {
    articleUrl = new URL(sourceUrl);
  } catch {
    return null;
  }
  if (articleUrl.protocol !== "https:" && articleUrl.protocol !== "http:") {
    return null;
  }

  const article: NewsDataArticle = {
    id,
    title,
    url: sourceUrl,
    meta_description: getString(value.meta_description),
    content: getString(value.content),
    published_at: publishedAt,
    category: Array.isArray(value.category)
      ? value.category.map(getString).filter(Boolean)
      : [],
    media: isRecord(value.media)
      ? { image_url: getString(value.media.image_url) }
      : undefined,
    source: isRecord(value.source)
      ? { name: getString(value.source.name) }
      : undefined,
    ai: isRecord(value.ai)
      ? {
          summary: getString(value.ai.summary),
          region: Array.isArray(value.ai.region)
            ? value.ai.region.map(getString).filter(Boolean)
            : [],
        }
      : undefined,
  };

  const summary =
    article.meta_description ||
    article.ai?.summary ||
    article.content?.slice(0, 320) ||
    title;
  const sourceName =
    article.source?.name || articleUrl.hostname.replace(/^www\./, "");
  const category =
    getFirstString(article.category).replace(/\b\w/g, (letter) =>
      letter.toUpperCase(),
    ) || "Agriculture";
  const imageUrl = getString(article.media?.image_url);

  return {
    id: `newsdata-${id}`,
    title: { en: title, te: title },
    summary: { en: summary, te: summary },
    sourceName,
    sourceUrl,
    region: regionOverride ?? getRegion(article, summary),
    category: { en: category, te: category },
    publishedAt,
    imageUrl: imageUrl || undefined,
    approvalStatus: "approved",
    status: "published",
  };
}

function isNewsDataResponse(value: unknown): value is NewsDataResponse {
  return (
    isRecord(value) &&
    value.status === "success" &&
    Array.isArray(value.results)
  );
}

async function fetchNewsDataArticles(
  apiKey: string,
  scope: "india" | "telangana" | "andhra-pradesh" | "international",
): Promise<NewsItem[] | null> {
  const url = new URL("https://newsdata.io/api/2/news");
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set(
    "q_in_title",
    scope === "telangana"
      ? TELANGANA_TITLE_QUERY
      : scope === "andhra-pradesh"
        ? ANDHRA_PRADESH_TITLE_QUERY
        : AGRICULTURE_TITLE_QUERY,
  );
  if (scope === "international") {
    url.searchParams.set("exclude_country", "in");
  } else {
    url.searchParams.set("country", "in");
  }
  url.searchParams.set("language", "en");
  url.searchParams.set("size", "10");
  url.searchParams.set("sort", "pubdatedesc");
  url.searchParams.set("timezone", "Asia/Kolkata");
  url.searchParams.set("remove_duplicate", "1");

  let response: Response;
  try {
    response = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
  } catch (error) {
    console.error(`[NewsData] ${scope} request failed.`, error);
    return null;
  }

  if (!response.ok) {
    console.error(
      `[NewsData] ${scope} request returned HTTP ${response.status}.`,
    );
    return null;
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    console.error(`[NewsData] ${scope} request returned invalid JSON.`, error);
    return null;
  }

  if (!isNewsDataResponse(payload)) {
    console.error(`[NewsData] ${scope} request returned an unexpected response.`);
    return null;
  }

  return payload.results
    .map((article) =>
      parseArticle(
        article,
        scope === "international"
          ? "international"
          : scope === "telangana" || scope === "andhra-pradesh"
            ? scope
            : undefined,
      ),
    )
    .filter((article): article is NewsItem => article !== null);
}

export async function getNewsDataArticles(): Promise<NewsItem[]> {
  const apiKey = process.env.NEWSDATA_API_KEY?.trim();
  if (!apiKey) return getNews();

  const feeds = await Promise.all([
    fetchNewsDataArticles(apiKey, "telangana"),
    fetchNewsDataArticles(apiKey, "andhra-pradesh"),
    fetchNewsDataArticles(apiKey, "international"),
    fetchNewsDataArticles(apiKey, "india"),
  ]);
  const articles = new Map<string, NewsItem>();

  for (const feed of feeds) {
    for (const article of feed ?? []) {
      if (!articles.has(article.id)) articles.set(article.id, article);
    }
  }

  return articles.size > 0 ? [...articles.values()] : getNews();
}
