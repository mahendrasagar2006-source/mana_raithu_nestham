import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil, Plus } from "lucide-react";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { fetchResourceRows } from "@/lib/admin/data";
import {
  formatAdminDate,
  localizedPreview,
  statusTone,
} from "@/lib/admin/format";
import {
  getAdminResource,
  type AdminColumn,
} from "@/lib/admin/resources";
import { cn } from "@/lib/utils";

function renderCell(column: AdminColumn, row: Record<string, unknown>) {
  const value = row[column.key];

  if (column.kind === "localized") {
    return <span className="line-clamp-2">{localizedPreview(value)}</span>;
  }

  if (column.kind === "date") {
    return <span className="whitespace-nowrap">{formatAdminDate(value)}</span>;
  }

  if (column.kind === "status") {
    return (
      <span
        className={cn(
          "inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
          statusTone(value),
        )}
      >
        {String(value ?? "—")}
      </span>
    );
  }

  return (
    <span className="line-clamp-2">
      {value === null || value === undefined || value === ""
        ? "—"
        : String(value)}
    </span>
  );
}

export default async function AdminResourceListPage({
  params,
  searchParams,
}: {
  params: Promise<{ resource: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { resource } = await params;
  const config = getAdminResource(resource);

  if (!config || !config.nav) notFound();

  const query = await fetchResourceRows(config);
  const { error } = await searchParams;

  const rows = query.data ?? [];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal/50 transition hover:text-forest"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          Dashboard
        </Link>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-forest sm:text-3xl">
              {config.label}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-charcoal/60">
              {config.description}
            </p>
          </div>
          <Link
            href={`${config.listPath}/new`}
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-forest-dark"
          >
            <Plus className="h-4 w-4" aria-hidden />
            New {config.singular.toLowerCase()}
          </Link>
        </div>
      </div>

      {query.error ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {query.error}
        </p>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-charcoal/10 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-charcoal/10 px-5 py-3.5">
          <p className="text-sm font-medium text-charcoal">
            {rows.length} {rows.length === 1 ? "record" : "records"}
          </p>
          <p className="text-xs text-charcoal/45">
            Draft and archived items are only visible here.
          </p>
        </div>

        {rows.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-medium text-charcoal">
              No {config.label.toLowerCase()} yet
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-charcoal/50">
              Create the first one, or check back after connecting the content
              database.
            </p>
            <Link
              href={`${config.listPath}/new`}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-ivory transition hover:bg-forest-dark"
            >
              <Plus className="h-4 w-4" aria-hidden />
              New {config.singular.toLowerCase()}
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal/10 bg-sand/50 text-[11px] uppercase tracking-wider text-charcoal/50">
                  {config.columns.map((column) => (
                    <th
                      key={column.key}
                      className="px-4 py-3 font-semibold first:pl-5 last:pr-5"
                    >
                      {column.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 pr-5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/5">
                {rows.map((row) => {
                  const id = String(row.id);

                  return (
                    <tr key={id} className="align-top hover:bg-sand/30">
                      {config.columns.map((column) => (
                        <td
                          key={column.key}
                          className="max-w-[260px] px-4 py-3.5 text-charcoal/75 first:pl-5"
                        >
                          {renderCell(column, row)}
                        </td>
                      ))}
                      <td className="whitespace-nowrap px-4 py-3.5 pr-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`${config.listPath}/${id}`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-charcoal/15 bg-white px-2.5 py-1.5 text-xs font-medium text-charcoal/70 transition hover:bg-sand"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden />
                            Edit
                          </Link>
                          <DeleteForm
                            resource={config.slug}
                            id={id}
                            label={config.singular}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
