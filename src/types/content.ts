export type Locale = "en" | "te";

export type LocalizedText = Record<Locale, string>;

export type ContentStatus = "draft" | "published" | "archived";

export type ApprovalStatus = "pending" | "approved" | "rejected";

export type RegionKey =
  | "telangana"
  | "andhra-pradesh"
  | "national"
  | "international";

export interface EventItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  eventDate: string;
  endDate?: string;
  location: string;
  district: string;
  state?: string;
  imageUrl?: string;
  officialUrl?: string;
  registrationUrl?: string;
  status: ContentStatus;
}

export interface AppItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;
  platform: string;
  downloadUrl?: string;
  officialUrl?: string;
  imageUrl?: string;
  status: ContentStatus;
}

export interface WebsiteItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;
  officialUrl: string;
  imageUrl?: string;
  status: ContentStatus;
}

export interface NewsItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  sourceName: string;
  sourceUrl: string;
  region: RegionKey;
  category: LocalizedText;
  publishedAt: string;
  imageUrl?: string;
  approvalStatus: ApprovalStatus;
  status: ContentStatus;
}

export interface SchemeItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  department: LocalizedText;
  eligibility: LocalizedText;
  benefits: LocalizedText;
  applicationUrl?: string;
  imageUrl?: string;
  status: ContentStatus;
}

export interface FarmerStoryItem {
  id: string;
  farmerName: string;
  village: string;
  district: string;
  crop: LocalizedText;
  story: LocalizedText;
  imageUrl?: string;
  status: ContentStatus;
}

export interface MandiPriceItem {
  id: string;
  commodity: LocalizedText;
  variety: string;
  market: string;
  district: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  arrivalDate: string;
}

export type MandiPriceSource = "agmarknet" | "unavailable";

export interface MandiPriceSnapshot {
  prices: MandiPriceItem[];
  priceDate: string;
  updatedAt: string;
  source: MandiPriceSource;
}

export type LearningType = "guide" | "article" | "video";

export interface LearningItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  contentType: LearningType;
  cropCategory: LocalizedText;
  videoUrl?: string;
  articleContent?: LocalizedText;
  status: ContentStatus;
}
