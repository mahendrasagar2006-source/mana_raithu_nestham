import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Pencil,
  X,
} from "lucide-react";
import { moderateNewsAction } from "@/app/admin/actions";
import { fetchNewsRows } from "@/lib/admin/data";
import {
  formatAdminDate,
  localizedPreview,
  statusTone,
} from "@/lib/admin/format";
import { cn } from "@/lib/utils";

export default async function AdminNewsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const result = await fetchNewsRows();

  const rows = result.data ?? [];
  const pending = rows.filter(
    (row) => row.approval_status === "pending",
  );
  const reviewed = rows.filter(
    (row) => row.approval_status !== "pending",
  );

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
              News queue
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-charcoal/60">
              Review articles collected by n8n. Approved and published items
              appear on the public news page.
            </p>
          </div>
          <Link
            href="/en/news"
            target="_blank"
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-charcoal/15 bg-white px-4 py-2.5 text-sm font-medium text-charcoal/75 transition hover:bg-sand"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Public news page
          </Link>
        </div>
      </div>

      {result.error ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {result.error}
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

      <section className="rounded-xl border border-charcoal/10 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-charcoal/10 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-charcoal">
            Pending review
          </h2>
          <span className="rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#7a5a13]">
            {pending.length}
          </span>
        </div>

        {pending.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-charcoal/50">
            The queue is clear. New articles will appear here after the n8n
            collector runs.
          </p>
        ) : (
          <ul className="divide-y divide-charcoal/5">
            {pending.map((article) => {
              const id = String(article.id);

              return (
                <li
                  key={id}
                  className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-charcoal">
                      {localizedPreview(article.title)}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-charcoal/50">
                      <span>{String(article.source_name || "Unknown source")}</span>
                      <span aria-hidden>·</span>
                      <span className="capitalize">
                        {String(article.region).replace("-", " ")}
                      </span>
                      <span aria-hidden>·</span>
                      <span>{formatAdminDate(article.collected_at)}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <form action={moderateNewsAction}>
                      <input type="hidden" name="id" value={id} />
                      <input type="hidden" name="decision" value="approve" />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-md bg-forest px-3 py-1.5 text-xs font-semibold text-ivory transition hover:bg-forest-dark"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden />
                        Approve &amp; publish
                      </button>
                    </form>
                    <form action={moderateNewsAction}>
                      <input type="hidden" name="id" value={id} />
                      <input type="hidden" name="decision" value="reject" />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-md border border-charcoal/15 bg-white px-3 py-1.5 text-xs font-medium text-charcoal/70 transition hover:bg-sand"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden />
                        Reject
                      </button>
                    </form>
                    <Link
                      href={`/admin/news/${id}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-charcoal/15 bg-white px-2.5 py-1.5 text-xs font-medium text-charcoal/70 transition hover:bg-sand"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden />
                      Edit
                    </Link>
                    {article.source_url ? (
                      <a
                        href={String(article.source_url)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-leaf transition hover:bg-leaf/10"
                      >
                        Source
                        <ExternalLink className="h-3 w-3" aria-hidden />
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="overflow-hidden rounded-xl border border-charcoal/10 bg-white shadow-sm">
        <div className="border-b border-charcoal/10 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-charcoal">
            Recently reviewed
          </h2>
        </div>

        {reviewed.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-charcoal/50">
            Nothing has been reviewed yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal/10 bg-sand/50 text-[11px] uppercase tracking-wider text-charcoal/50">
                  <th className="px-5 py-3 font-semibold">Article</th>
                  <th className="px-4 py-3 font-semibold">Approval</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Collected</th>
                  <th className="px-4 py-3 pr-5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/5">
                {reviewed.map((article) => {
                  const id = String(article.id);

                  return (
                    <tr key={id} className="align-middle hover:bg-sand/30">
                      <td className="max-w-[320px] px-5 py-3.5">
                        <p className="line-clamp-2 font-medium text-charcoal">
                          {localizedPreview(article.title)}
                        </p>
                        <p className="mt-0.5 text-xs text-charcoal/45">
                          {String(article.source_name || "Unknown source")}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                            statusTone(article.approval_status),
                          )}
                        >
                          {String(article.approval_status)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                            statusTone(article.status),
                          )}
                        >
                          {String(article.status)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-charcoal/55">
                        {formatAdminDate(article.collected_at)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 pr-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {article.status === "published" ? (
                            <form action={moderateNewsAction}>
                              <input type="hidden" name="id" value={id} />
                              <input
                                type="hidden"
                                name="decision"
                                value="unpublish"
                              />
                              <button
                                type="submit"
                                className="rounded-md border border-charcoal/15 bg-white px-2.5 py-1.5 text-xs font-medium text-charcoal/70 transition hover:bg-sand"
                              >
                                Unpublish
                              </button>
                            </form>
                          ) : null}
                          <Link
                            href={`/admin/news/${id}`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-charcoal/15 bg-white px-2.5 py-1.5 text-xs font-medium text-charcoal/70 transition hover:bg-sand"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden />
                            Edit
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="text-xs leading-relaxed text-charcoal/45">
        Approving publishes an article with its original publication date.
        Rejecting keeps it as an internal draft. Unpublishing removes it from the
        public site without deleting it.
      </p>
    </div>
  );
}
