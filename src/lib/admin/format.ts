export function localizedPreview(value: unknown): string {
  if (typeof value === "string") return value || "—";

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const en = typeof record.en === "string" ? record.en : "";
    const te = typeof record.te === "string" ? record.te : "";
    return en || te || "—";
  }

  return "—";
}

export function formatAdminDate(value: unknown): string {
  if (typeof value !== "string" || !value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function statusTone(status: unknown): string {
  switch (status) {
    case "published":
    case "approved":
      return "bg-leaf/10 text-forest border-leaf/30";
    case "pending":
      return "bg-gold/15 text-[#7a5a13] border-gold/40";
    case "rejected":
    case "archived":
      return "bg-red-50 text-red-700 border-red-200";
    default:
      return "bg-sand text-charcoal/70 border-charcoal/15";
  }
}
