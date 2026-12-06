import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { fetchResourceRow } from "@/lib/admin/data";
import { localizedPreview, statusTone } from "@/lib/admin/format";
import { getAdminResource } from "@/lib/admin/resources";
import { cn } from "@/lib/utils";

export default async function AdminNewsEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const config = getAdminResource("news");

  if (!config) notFound();

  const result = await fetchResourceRow(config, id);
  if (!result.data) notFound();

  const row = result.data;
  const sourceUrl =
    typeof row.source_url === "string" ? row.source_url : null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Link
          href="/admin/news"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal/50 transition hover:text-forest"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          News queue
        </Link>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
              Edit article
            </p>
            <h1 className="mt-1 max-w-3xl text-xl font-semibold text-forest sm:text-2xl">
              {localizedPreview(row.title)}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                  statusTone(row.approval_status),
                )}
              >
                {String(row.approval_status ?? "pending")}
              </span>
              <span
                className={cn(
                  "inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                  statusTone(row.status),
                )}
              >
                {String(row.status ?? "draft")}
              </span>
            </div>
          </div>
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-charcoal/15 bg-white px-4 py-2.5 text-sm font-medium text-charcoal/75 transition hover:bg-sand"
            >
              Open source
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          ) : null}
        </div>
      </div>

      <ResourceForm config={config} mode="edit" id={id} initial={row} />
    </div>
  );
}
