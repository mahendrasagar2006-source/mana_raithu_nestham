import type { Locale, LocalizedText } from "@/types/content";

/** Official AGMARKNET daily price feed used by the Mandi Prices page. */
export const AGMARKNET_HOME_URL = "https://agmarknet.gov.in/";

/**
 * CommodityOnline publishes the same AGMARKNET rates but blocks automated
 * reads (Cloudflare 403) and only shows ten free rows, so we link users to it
 * for cross-checking instead of scraping it.
 */
export const COMMODITYONLINE_MANDI_URL =
  "https://www.commodityonline.com/mandiprices";

/**
 * Telugu names for the commodities that appear most often in the
 * Telangana / Andhra Pradesh mandi feed. Unknown commodities fall back to
 * the English name reported by AGMARKNET.
 */
const teluguCommodities: Record<string, string> = {
  paddy: "వరి",
  "paddy(dhan)(common)": "వరి",
  "paddy(dhan)(basmati)": "వరి",
  "paddy(dhan)(grade-a)": "వరి",
  rice: "బియ్యం",
  wheat: "గోధుమ",
  maize: "మొక్కజొన్న",
  jowar: "జొన్న",
  bajra: "సజ్జ",
  ragi: "రాగి",
  cotton: "పత్తి",
  groundnut: "వేరుశనగ",
  soyabean: "సోయాబీన్",
  "red gram": "కందులు",
  "green gram": "పెసలు",
  "black gram": "మినుములు",
  "bengal gram": "శనగలు",
  "bengal gram(gram)(whole)": "శనగలు",
  "horse gram": "ఉలవలు",
  "cow pea": "అలసందలు",
  turmeric: "పసుపు",
  chilli: "మిరప",
  "chilli red": "ఎండు మిరప",
  "chilly red": "ఎండు మిరప",
  "dry chillies": "ఎండు మిరప",
  onion: "ఉల్లిపాయ",
  tomato: "టమాటా",
  potato: "బంగాళదుంప",
  brinjal: "వంకాయ",
  "bottle gourd": "సొరకాయ",
  "bitter gourd": "కాకరకాయ",
  "ridgeguard(tori)": "బీరకాయ",
  cabbage: "క్యాబేజీ",
  cauliflower: "కాలీఫ్లవర్",
  carrot: "క్యారెట్",
  "green peas": "పచ్చి బటాణీ",
  "sweet potato": "చిలగడదుంప",
  "sweet orange": "బత్తాయి",
  orange: "నారింజ",
  lemon: "నిమ్మ",
  mango: "మామిడి",
  banana: "అరటి",
  papaya: "బొప్పాయి",
  "papaya(raw)": "బొప్పాయి",
  coconut: "కొబ్బరి",
  copra: "కొబ్బరి పిప్పి",
  sesamum: "నువ్వులు",
  "sesamum(sesame,gigilum,till)": "నువ్వులు",
  sunflower: "పొద్దుతిరుగుడు",
  castor: "ఆముదం",
  "castor seed": "ఆముదం",
  mustard: "ఆవాలు",
  coriander: "ధనియాలు",
  "corriander seed": "ధనియాలు",
  cumin: "జీలకర్ర",
  tamarind: "చింతపండు",
  garlic: "వెల్లుల్లి",
  ginger: "అల్లం",
  "sweet lime": "బత్తాయి",
  sapota: "సపోటా",
  guava: "జామ",
  "drumstick": "మునగకాయ",
  "beans": "చిక్కుడుకాయలు",
  "ladyfinger": "బెండకాయ",
  "bhindi(ladies finger)": "బెండకాయ",
  "pumpkin": "గుమ్మడికాయ",
  "cucumber": "దోసకాయ",
  "ashgourd": "బూడిద గుమ్మడి",
  "beetroot": "బీట్‌రూట్",
  "radish": "ముల్లంగి",
  "spinach": "పాలకూర",
  "amaranthus": "తోటకూర",
  "seetapal": "సీతాఫలం",
};

function commodityKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function localizeCommodity(value: string): LocalizedText {
  const key = commodityKey(value);
  return { en: value, te: teluguCommodities[key] ?? value };
}

export function localizeState(value: string, locale: Locale): string {
  if (locale !== "te") return value;

  const key = value.trim().toLowerCase();
  if (key.includes("telangana")) return "తెలంగాణ";
  if (key.includes("andhra")) return "ఆంధ్రప్రదేశ్";
  return value;
}

export function formatRupees(value: number, locale: Locale): string {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat(locale === "te" ? "te-IN" : "en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * AGMARKNET reports arrival dates as dd/mm/yyyy. Store them as ISO dates so
 * they sort correctly and can be rendered with the shared date helpers.
 */
export function normalizeArrivalDate(value: unknown): string {
  if (typeof value !== "string") return "";

  const trimmed = value.trim();
  if (!trimmed) return "";

  const dayFirst = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (dayFirst) {
    const [, day, month, year] = dayFirst;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const iso = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;

  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }

  return "";
}

export function latestDate(values: string[]): string {
  const valid = values.filter(Boolean).sort();
  return valid[valid.length - 1] ?? new Date().toISOString().slice(0, 10);
}
