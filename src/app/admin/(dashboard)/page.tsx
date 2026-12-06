import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Newspaper,
  Plus,
  Sprout,
} from "lucide-react";
import { moderateNewsAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { fetchDashboardData } from "@/lib/admin/data";
import {
  formatAdminDate,
  localizedPreview,
  statusTone,
} from "@/lib/admin/format";
import { listAdminResources } from "@/lib/admin/resources";
import { cn } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const session = await requireAdmin();
  const resources = listAdminResources();
  const result = await fetchDashboardData();

  const firstName =
    (session.profile.full_name || session.email || "there")
      .split(/\s+/)
      .filter(Boolean)[0] ?? "there";

  const counts = result.data?.counts ?? {};
  const pendingNews = result.data?.pendingNews ?? [];
  const totalContent = resources.reduce(
    (sum, resource) => sum + (counts[resource.slug] ?? 0),
    0,
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
            Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Here is what the community site looks like right now.
          </p>
        </div>
        <Link
          href="/en"
          target="_blank"
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-charcoal/15 bg-white px-4 py-2.5 text-sm font-medium text-charcoal/75 transition hover:bg-sand sm:self-auto"
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          View public site
        </Link>
      </div>

      {result.error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          <p className="font-semibold">Could not load dashboard data</p>
          <p className="mt-1">{result.error}</p>
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-charcoal/10 bg-forest p-5 text-ivory shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-ivory/60">
            Published content
          </p>
          <p className="mt-3 text-3xl font-semibold">{totalContent}</p>
          <p className="mt-1 text-xs text-ivory/60">
            Across {resources.length} content modules
          </p>
        </div>

        {resources.slice(0, 3).map((resource) => (
          <Link
            key={resource.slug}
            href={resource.listPath}
            className="group rounded-xl border border-charcoal/10 bg-white p-5 shadow-sm transition hover:border-leaf/40 hover:shadow"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-medium uppercase tracking-wider text-charcoal/50">
                {resource.label}
              </p>
              <ArrowRight
                className="h-4 w-4 text-charcoal/30 transition group-hover:translate-x-0.5 group-hover:text-leaf"
                aria-hidden
              />
            </div>
            <p className="mt-3 text-3xl font-semibold text-forest">
              {counts[resource.slug] ?? 0}
            </p>
            <p className="mt-1 text-xs text-charcoal/50">records</p>
          </Link>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="rounded-xl border border-charcoal/10 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-charcoal/10 px-5 py-4">
            <div className="flex items-center gap-2">
              <Newspaper className="h-4 w-4 text-leaf" aria-hidden />
              <h2 className="text-sm font-semibold text-charcoal">
                News waiting for review
              </h2>
            </div>
            <Link
              href="/admin/news"
              className="text-xs font-semibold text-leaf hover:text-forest"
            >
              Open queue
            </Link>
          </div>

          <div className="divide-y divide-charcoal/5">
            {pendingNews.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <CheckCircle2
                  className="mx-auto h-9 w-9 text-leaf/60"
                  aria-hidden
                />
                <p className="mt-3 text-sm font-medium text-charcoal">
                  Nothing is waiting for review
                </p>
                <p className="mt-1 text-xs text-charcoal/50">
                  New articles from the n8n collector will appear here.
                </p>
              </div>
            ) : (
              pendingNews.map((article) => (
                <div
                  key={String(article.id)}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-charcoal">
                      {localizedPreview(article.title)}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-charcoal/50">
                      {String(article.source_name || "Unknown source")} ·{" "}
                      {formatAdminDate(article.collected_at)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <form action={moderateNewsAction}>
                      <input
                        type="hidden"
                        name="id"
                        value={String(article.id)}
                      />
                      <input type="hidden" name="decision" value="approve" />
                      <button
                        type="submit"
                        className="rounded-md bg-forest px-3 py-1.5 text-xs font-semibold text-ivory transition hover:bg-forest-dark"
                      >
                        Approve
                      </button>
                    </form>
                    <form action={moderateNewsAction}>
                      <input
                        type="hidden"
                        name="id"
                        value={String(article.id)}
                      />
                      <input type="hidden" name="decision" value="reject" />
                      <button
                        type="submit"
                        className="rounded-md border border-charcoal/15 bg-white px-3 py-1.5 text-xs font-medium text-charcoal/70 transition hover:bg-sand"
                      >
                        Reject
                      </button>
                    </form>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-charcoal/10 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Sprout className="h-4 w-4 text-leaf" aria-hidden />
              <h2 className="text-sm font-semibold text-charcoal">
                Add something useful
              </h2>
            </div>
            <div className="mt-4 grid gap-2">
              {resources.slice(0, 4).map((resource) => (
                <Link
                  key={resource.slug}
                  href={`${resource.listPath}/new`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-charcoal/10 px-3 py-2.5 text-sm text-charcoal/80 transition hover:border-leaf/40 hover:bg-sand/60"
                >
                  <span className="inline-flex items-center gap-2">
                    <Plus className="h-3.5 w-3.5 text-leaf" aria-hidden />
                    New {resource.singular.toLowerCase()}
                  </span>
                  <span className="text-xs text-charcoal/40">
                    {counts[resource.slug] ?? 0} total
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gold/40 bg-gold/10 p-5">
            <h2 className="text-sm font-semibold text-charcoal">
              Review workflow
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
              Drafts stay hidden from the public site. News is collected as{" "}
              <span className="font-medium">pending</span> and only appears once
              an admin approves it.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium">
              {["pending", "approved", "published"].map((status) => (
                <span
                  key={status}
                  className={cn(
                    "rounded-full border px-2.5 py-1 capitalize",
                    statusTone(status),
                  )}
                >
                  {status}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-charcoal/50">
            All content
          </h2>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <Link
              key={resource.slug}
              href={resource.listPath}
              className="group flex items-center justify-between gap-3 rounded-xl border border-charcoal/10 bg-white px-4 py-3.5 shadow-sm transition hover:border-leaf/40"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-charcoal">
                  {resource.label}
                </p>
                <p className="mt-0.5 truncate text-xs text-charcoal/45">
                  {resource.description}
                </p>
              </div>
              <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-sand px-2 text-xs font-semibold text-charcoal/70">
                {counts[resource.slug] ?? 0}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
