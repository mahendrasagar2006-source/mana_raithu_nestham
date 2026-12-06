import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertTriangle, ArrowLeft, Leaf, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminSession } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Sign in",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const session = await getAdminSession();

  if (session.status === "authenticated") redirect("/admin");

  const { notice } = await searchParams;
  const unconfigured = !isSupabaseConfigured || session.status === "unconfigured";
  const forbidden = session.status === "forbidden";

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-forest p-10 text-ivory lg:flex lg:flex-col lg:justify-between">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #D6A943 0, transparent 45%), radial-gradient(circle at 80% 70%, #39834A 0, transparent 50%)",
          }}
          aria-hidden
        />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-gold">
            <Leaf className="h-3.5 w-3.5" aria-hidden />
            Community admin
          </span>
          <h1 className="mt-8 max-w-md text-4xl font-semibold leading-tight">
            Mana Raithu Nestham
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75">
            Keep farmers informed with trusted events, schemes, learning
            material and reviewed daily agriculture news in Telugu and English.
          </p>
        </div>

        <div className="relative space-y-4">
          {[
            "Publish bilingual content in one place",
            "Review automatically collected news before it goes live",
            "Everything protected by Supabase role-based access",
          ].map((item) => (
            <p key={item} className="flex items-start gap-3 text-sm text-ivory/80">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              {item}
            </p>
          ))}
        </div>

        <p className="relative text-xs text-ivory/45">
          Authorised community team members only.
        </p>
      </aside>

      <main className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link
            href="/en"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal/60 transition hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to public site
          </Link>

          <div className="mt-8 lg:hidden">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
              Mana Raithu Nestham
            </p>
          </div>

          <h2 className="mt-2 text-2xl font-semibold text-forest sm:text-3xl">
            Admin sign in
          </h2>
          <p className="mt-2 text-sm text-charcoal/60">
            Use the email and password created for your community team account.
          </p>

          {unconfigured ? (
            <div className="mt-6 rounded-xl border border-gold/40 bg-gold/10 p-5 text-sm text-charcoal/75">
              <p className="flex items-center gap-2 font-semibold text-charcoal">
                <AlertTriangle className="h-4 w-4 text-[#8a6417]" aria-hidden />
                Supabase is not configured
              </p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5">
                <li>Create a Supabase project and run the migrations.</li>
                <li>
                  Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                  <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to your environment.
                </li>
                <li>Restart the dev server, then sign in here.</li>
              </ol>
              {notice === "unconfigured" ? (
                <p className="mt-3 text-xs text-charcoal/55">
                  The dashboard is unavailable until these steps are complete.
                </p>
              ) : null}
            </div>
          ) : (
            <>
              {forbidden ? (
                <p className="mt-6 rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-charcoal/80">
                  You are signed in, but this account is not registered as an
                  active admin. Ask the site owner to add you to{" "}
                  <code>admin_profiles</code>.
                </p>
              ) : null}

              <div className="mt-6">
                <LoginForm />
              </div>
            </>
          )}

          <p className="mt-8 text-xs leading-relaxed text-charcoal/45">
            Need access? Ask an existing admin to create an auth user for you and
            register it in the <code>admin_profiles</code> table.
          </p>
        </div>
      </main>
    </div>
  );
}
