export type AdminFieldType =
  | "text"
  | "textarea"
  | "localizedText"
  | "localizedTextarea"
  | "datetime"
  | "number"
  | "url"
  | "checkbox"
  | "select";

export type AdminField = {
  name: string;
  label: string;
  type: AdminFieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  rows?: number;
  fullWidth?: boolean;
  emptyValue?: "null" | "empty";
  defaultValue?: string;
  options?: readonly { value: string; label: string }[];
};

export type AdminColumnKind = "text" | "localized" | "date" | "status";

export type AdminColumn = {
  key: string;
  label: string;
  kind?: AdminColumnKind;
};

export type AdminResource = {
  slug: string;
  table: string;
  label: string;
  singular: string;
  description: string;
  nav: boolean;
  listPath: string;
  actorColumn?: string;
  orderBy: { column: string; ascending?: boolean };
  columns: readonly AdminColumn[];
  fields: readonly AdminField[];
};

export const statusOptions = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
] as const;

export const regionOptions = [
  { value: "telangana", label: "Telangana" },
  { value: "andhra-pradesh", label: "Andhra Pradesh" },
  { value: "national", label: "National" },
  { value: "international", label: "International" },
] as const;

const statusField: AdminField = {
  name: "status",
  label: "Status",
  type: "select",
  required: true,
  defaultValue: "draft",
  options: statusOptions,
};

const resources: AdminResource[] = [
  {
    slug: "events",
    table: "events",
    label: "Events",
    singular: "Event",
    description: "Training sessions, fairs and field days shown on the public site.",
    nav: true,
    listPath: "/admin/events",
    actorColumn: "created_by",
    orderBy: { column: "event_date", ascending: false },
    columns: [
      { key: "title", label: "Title", kind: "localized" },
      { key: "event_date", label: "Date", kind: "date" },
      { key: "location", label: "Location" },
      { key: "district", label: "District" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      {
        name: "title",
        label: "Title",
        type: "localizedText",
        required: true,
        fullWidth: true,
      },
      {
        name: "description",
        label: "Description",
        type: "localizedTextarea",
        rows: 5,
        fullWidth: true,
      },
      {
        name: "event_date",
        label: "Starts at",
        type: "datetime",
        required: true,
      },
      { name: "end_date", label: "Ends at", type: "datetime" },
      {
        name: "location",
        label: "Location",
        type: "text",
        placeholder: "Village or venue",
        emptyValue: "empty",
      },
      {
        name: "district",
        label: "District",
        type: "text",
        placeholder: "e.g. Warangal",
        emptyValue: "empty",
      },
      { name: "image_url", label: "Image URL", type: "url" },
      { name: "registration_url", label: "Registration URL", type: "url" },
      statusField,
    ],
  },
  {
    slug: "apps",
    table: "apps",
    label: "Apps",
    singular: "App",
    description: "Mobile applications recommended for farmers.",
    nav: true,
    listPath: "/admin/apps",
    actorColumn: "created_by",
    orderBy: { column: "created_at", ascending: false },
    columns: [
      { key: "title", label: "Title", kind: "localized" },
      { key: "category", label: "Category", kind: "localized" },
      { key: "platform", label: "Platform" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      {
        name: "title",
        label: "Title",
        type: "localizedText",
        required: true,
        fullWidth: true,
      },
      {
        name: "description",
        label: "Description",
        type: "localizedTextarea",
        rows: 4,
        fullWidth: true,
      },
      { name: "category", label: "Category", type: "localizedText" },
      {
        name: "platform",
        label: "Platform",
        type: "text",
        placeholder: "Android, iOS or Web",
      },
      { name: "download_url", label: "Download URL", type: "url" },
      { name: "official_url", label: "Official URL", type: "url" },
      { name: "image_url", label: "Image URL", type: "url" },
      statusField,
    ],
  },
  {
    slug: "websites",
    table: "websites",
    label: "Websites",
    singular: "Website",
    description: "Government and agriculture portals worth bookmarking.",
    nav: true,
    listPath: "/admin/websites",
    actorColumn: "created_by",
    orderBy: { column: "created_at", ascending: false },
    columns: [
      { key: "title", label: "Title", kind: "localized" },
      { key: "category", label: "Category", kind: "localized" },
      { key: "official_url", label: "URL" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      {
        name: "title",
        label: "Title",
        type: "localizedText",
        required: true,
        fullWidth: true,
      },
      {
        name: "description",
        label: "Description",
        type: "localizedTextarea",
        rows: 4,
        fullWidth: true,
      },
      { name: "category", label: "Category", type: "localizedText" },
      {
        name: "official_url",
        label: "Official URL",
        type: "url",
        required: true,
        fullWidth: true,
      },
      { name: "image_url", label: "Image URL", type: "url" },
      statusField,
    ],
  },
  {
    slug: "farmer-stories",
    table: "farmer_stories",
    label: "Farmer stories",
    singular: "Farmer story",
    description: "Success stories and field experiences from farmers.",
    nav: true,
    listPath: "/admin/farmer-stories",
    actorColumn: "created_by",
    orderBy: { column: "created_at", ascending: false },
    columns: [
      { key: "farmer_name", label: "Farmer" },
      { key: "village", label: "Village" },
      { key: "district", label: "District" },
      { key: "crop", label: "Crop", kind: "localized" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      {
        name: "farmer_name",
        label: "Farmer name",
        type: "text",
        required: true,
      },
      {
        name: "village",
        label: "Village",
        type: "text",
        emptyValue: "empty",
      },
      {
        name: "district",
        label: "District",
        type: "text",
        emptyValue: "empty",
      },
      { name: "crop", label: "Crop", type: "localizedText" },
      {
        name: "story",
        label: "Story",
        type: "localizedTextarea",
        rows: 7,
        fullWidth: true,
      },
      { name: "image_url", label: "Image URL", type: "url" },
      statusField,
    ],
  },
  {
    slug: "schemes",
    table: "schemes",
    label: "Schemes",
    singular: "Scheme",
    description: "Government schemes, eligibility, benefits and application links.",
    nav: true,
    listPath: "/admin/schemes",
    actorColumn: "created_by",
    orderBy: { column: "created_at", ascending: false },
    columns: [
      { key: "title", label: "Title", kind: "localized" },
      { key: "department", label: "Department", kind: "localized" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      {
        name: "title",
        label: "Title",
        type: "localizedText",
        required: true,
        fullWidth: true,
      },
      {
        name: "description",
        label: "Description",
        type: "localizedTextarea",
        rows: 4,
        fullWidth: true,
      },
      { name: "department", label: "Department", type: "localizedText" },
      {
        name: "eligibility",
        label: "Eligibility",
        type: "localizedTextarea",
        rows: 3,
        fullWidth: true,
      },
      {
        name: "benefits",
        label: "Benefits",
        type: "localizedTextarea",
        rows: 3,
        fullWidth: true,
      },
      {
        name: "application_url",
        label: "Application URL",
        type: "url",
        fullWidth: true,
      },
      { name: "image_url", label: "Image URL", type: "url" },
      statusField,
    ],
  },
  {
    slug: "learning",
    table: "learning_resources",
    label: "Learning",
    singular: "Learning resource",
    description: "Guides, articles and videos for the learning center.",
    nav: true,
    listPath: "/admin/learning",
    actorColumn: "created_by",
    orderBy: { column: "created_at", ascending: false },
    columns: [
      { key: "title", label: "Title", kind: "localized" },
      { key: "content_type", label: "Type" },
      { key: "crop_category", label: "Crop", kind: "localized" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      {
        name: "title",
        label: "Title",
        type: "localizedText",
        required: true,
        fullWidth: true,
      },
      {
        name: "description",
        label: "Description",
        type: "localizedTextarea",
        rows: 3,
        fullWidth: true,
      },
      {
        name: "content_type",
        label: "Content type",
        type: "select",
        required: true,
        defaultValue: "article",
        options: [
          { value: "guide", label: "Guide" },
          { value: "article", label: "Article" },
          { value: "video", label: "Video" },
        ],
      },
      { name: "crop_category", label: "Crop category", type: "localizedText" },
      {
        name: "article_content",
        label: "Article content",
        type: "localizedTextarea",
        rows: 10,
        fullWidth: true,
      },
      { name: "video_url", label: "Video URL", type: "url" },
      { name: "image_url", label: "Image URL", type: "url" },
      statusField,
    ],
  },
  {
    slug: "news",
    table: "news_articles",
    label: "News articles",
    singular: "News article",
    description: "Collected news waiting for review and approval.",
    nav: false,
    listPath: "/admin/news",
    orderBy: { column: "collected_at", ascending: false },
    columns: [
      { key: "title", label: "Title", kind: "localized" },
      { key: "source_name", label: "Source" },
      { key: "region", label: "Region" },
      { key: "approval_status", label: "Approval", kind: "status" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      {
        name: "title",
        label: "Title",
        type: "localizedText",
        required: true,
        fullWidth: true,
      },
      {
        name: "summary",
        label: "Summary",
        type: "localizedTextarea",
        rows: 4,
        fullWidth: true,
      },
      {
        name: "source_name",
        label: "Source name",
        type: "text",
        required: true,
        emptyValue: "empty",
      },
      {
        name: "source_url",
        label: "Source URL",
        type: "url",
        required: true,
        fullWidth: true,
      },
      {
        name: "region",
        label: "Region",
        type: "select",
        required: true,
        defaultValue: "national",
        options: regionOptions,
      },
      { name: "category", label: "Category", type: "localizedText" },
      { name: "image_url", label: "Image URL", type: "url" },
      { name: "published_at", label: "Published at", type: "datetime" },
      statusField,
    ],
  },
];

const resourceMap = new Map(resources.map((resource) => [resource.slug, resource]));

export function getAdminResource(slug: string): AdminResource | undefined {
  return resourceMap.get(slug);
}

export function listAdminResources(): AdminResource[] {
  return resources.filter((resource) => resource.nav);
}
