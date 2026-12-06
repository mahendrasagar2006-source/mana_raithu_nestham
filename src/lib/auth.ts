import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AdminProfile = {
  id: string;
  full_name: string | null;
  role: "admin" | "editor";
  is_active: boolean;
};

export type AdminSession =
  | { status: "unconfigured" }
  | { status: "unauthenticated" }
  | { status: "forbidden"; email: string | null }
  | {
      status: "authenticated";
      profile: AdminProfile;
      email: string | null;
    };

export const getAdminSession = cache(async (): Promise<AdminSession> => {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { status: "unconfigured" };

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return { status: "unauthenticated" };

  const { data: profile, error: profileError } = await supabase
    .from("admin_profiles")
    .select("id, full_name, role, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile || !profile.is_active) {
    return { status: "forbidden", email: user.email ?? null };
  }

  return {
    status: "authenticated",
    profile: profile as AdminProfile,
    email: user.email ?? null,
  };
});

export async function requireAdmin() {
  const session = await getAdminSession();

  if (session.status !== "authenticated") {
    redirect(
      session.status === "unconfigured"
        ? "/admin/login?notice=unconfigured"
        : "/admin/login",
    );
  }

  return session;
}
