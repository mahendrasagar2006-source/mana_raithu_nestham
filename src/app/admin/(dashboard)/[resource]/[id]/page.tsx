import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { fetchResourceRow } from "@/lib/admin/data";
import { localizedPreview } from "@/lib/admin/format";
import { getAdminResource } from "@/lib/admin/resources";

export default async function AdminResourceEditPage({
  params,
}: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource, id } = await params;
  const config = getAdminResource(resource);

  if (!config || !config.nav) notFound();

  const result = await fetchResourceRow(config, id);
  if (!result.data) notFound();

  const row = result.data;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Link
          href={config.listPath}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal/50 transition hover:text-forest"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          {config.label}
        </Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-leaf">
          Editing
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl">
          {localizedPreview(row.title) !== "—"
            ? localizedPreview(row.title)
            : localizedPreview(row.farmer_name)}
        </h1>
      </div>

      <ResourceForm
        config={config}
        mode="edit"
        id={id}
        initial={row}
      />
    </div>
  );
}
