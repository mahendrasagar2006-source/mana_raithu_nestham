import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { listAdminResources, type AdminResource } from "./resources";

export type AdminRow = Record<string, unknown>;

export type AdminQueryResult<T> =
  | { data: T; error: null }
  | { data: null; error: string };

export async function fetchResourceRows(
  config: AdminResource,
): Promise<AdminQueryResult<AdminRow[]>> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { data: null, error: "Supabase is not configured yet." };
  }

  const { data, error } = await supabase
    .from(config.table)
    .select("*")
    .order(config.orderBy.column, {
      ascending: config.orderBy.ascending ?? false,
    });

  if (error) return { data: null, error: error.message };

  return { data: (data ?? []) as AdminRow[], error: null };
}

export async function fetchResourceRow(
  config: AdminResource,
  id: string,
): Promise<AdminQueryResult<AdminRow>> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { data: null, error: "Supabase is not configured yet." };
  }

  const { data, error } = await supabase
    .from(config.table)
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) return { data: null, error: error.message };
  if (!data) return { data: null, error: "This record no longer exists." };

  return { data: data as AdminRow, error: null };
}

export async function fetchNewsRows(): Promise<AdminQueryResult<AdminRow[]>> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { data: null, error: "Supabase is not configured yet." };
  }

  const { data, error } = await supabase
    .from("news_articles")
    .select("*")
    .order("collected_at", { ascending: false })
    .limit(200);

  if (error) return { data: null, error: error.message };

  return { data: (data ?? []) as AdminRow[], error: null };
}

export type DashboardData = {
  counts: Record<string, number>;
  pendingNews: AdminRow[];
};

export async function fetchDashboardData(): Promise<
  AdminQueryResult<DashboardData>
> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { data: null, error: "Supabase is not configured yet." };
  }

  const resources = listAdminResources();

  const countResults = await Promise.all(
    resources.map(async (resource) => {
      const { count, error } = await supabase
        .from(resource.table)
        .select("*", { count: "exact", head: true });

      return { slug: resource.slug, count: count ?? 0, error: error?.message };
    }),
  );

  const failed = countResults.find((result) => result.error);
  if (failed) return { data: null, error: failed.error ?? "Query failed." };

  const counts = Object.fromEntries(
    countResults.map((result) => [result.slug, result.count]),
  );

  const { data: pendingNews, error: newsError } = await supabase
    .from("news_articles")
    .select("*")
    .eq("approval_status", "pending")
    .order("collected_at", { ascending: false })
    .limit(6);

  if (newsError) return { data: null, error: newsError.message };

  counts.news = pendingNews?.length ?? 0;

  return {
    data: { counts, pendingNews: (pendingNews ?? []) as AdminRow[] },
    error: null,
  };
}
