import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { getAdminResource } from "@/lib/admin/resources";

export default async function AdminResourceNewPage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;
  const config = getAdminResource(resource);

  if (!config || !config.nav) notFound();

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
        <h1 className="mt-3 text-2xl font-semibold text-forest sm:text-3xl">
          New {config.singular.toLowerCase()}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/60">
          Enter the details in English and Telugu. Only published items appear
          on the public site.
        </p>
      </div>

      <ResourceForm config={config} mode="create" />
    </div>
  );
}
