import type {
  ApprovalStatus,
  ContentStatus,
  LearningType,
  LocalizedText,
  RegionKey,
} from "@/types/content";

export interface EventRow {
  id: string;
  title: LocalizedText;
  description: LocalizedText | null;
  event_date: string;
  end_date: string | null;
  location: string | null;
  district: string | null;
  state: string | null;
  image_url: string | null;
  official_url: string | null;
  registration_url: string | null;
  status: ContentStatus;
}

export interface AppRow {
  id: string;
  title: LocalizedText;
  description: LocalizedText | null;
  category: LocalizedText | null;
  platform: string | null;
  download_url: string | null;
  official_url: string | null;
  image_url: string | null;
  status: ContentStatus;
}

export interface WebsiteRow {
  id: string;
  title: LocalizedText;
  description: LocalizedText | null;
  category: LocalizedText | null;
  official_url: string;
  image_url: string | null;
  status: ContentStatus;
}

export interface NewsRow {
  id: string;
  title: LocalizedText;
  summary: LocalizedText | null;
  source_name: string | null;
  source_url: string;
  canonical_url: string | null;
  image_url: string | null;
  region: RegionKey | null;
  category: LocalizedText | null;
  published_at: string | null;
  collected_at: string | null;
  approval_status: ApprovalStatus;
  status: ContentStatus;
}

export interface SchemeRow {
  id: string;
  title: LocalizedText;
  description: LocalizedText | null;
  department: LocalizedText | null;
  eligibility: LocalizedText | null;
  benefits: LocalizedText | null;
  application_url: string | null;
  image_url: string | null;
  status: ContentStatus;
}

export interface FarmerStoryRow {
  id: string;
  farmer_name: string;
  village: string | null;
  district: string | null;
  crop: LocalizedText | null;
  story: LocalizedText | null;
  image_url: string | null;
  status: ContentStatus;
}

export interface LearningRow {
  id: string;
  title: LocalizedText;
  description: LocalizedText | null;
  content_type: LearningType | null;
  crop_category: LocalizedText | null;
  article_content: LocalizedText | null;
  video_url: string | null;
  image_url: string | null;
  status: ContentStatus;
}
