import { cookies } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const VISIT_COOKIE = "mrn-visit-counted";
const noStoreHeaders = { "Cache-Control": "no-store" };

export async function GET() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return Response.json(
      { error: "Visitor count is not configured" },
      { status: 503, headers: noStoreHeaders },
    );
  }

  const { data, error } = await supabase.rpc("get_site_visit_count");
  if (error) {
    console.error("Could not read the site visit count:", error.message);
    return Response.json(
      { error: "Visitor count is unavailable" },
      { status: 500, headers: noStoreHeaders },
    );
  }

  const count = Number(data);
  if (!Number.isSafeInteger(count) || count < 0) {
    console.error("The site visit count returned an invalid value:", data);
    return Response.json(
      { error: "Visitor count is unavailable" },
      { status: 500, headers: noStoreHeaders },
    );
  }

  return Response.json({ count }, { headers: noStoreHeaders });
}

export async function POST() {
  const cookieStore = await cookies();
  if (cookieStore.get(VISIT_COOKIE)) {
    return Response.json({ counted: false }, { headers: noStoreHeaders });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return Response.json(
      { error: "Visitor count is not configured" },
      { status: 503, headers: noStoreHeaders },
    );
  }

  const { error } = await supabase.rpc("record_site_visit");
  if (error) {
    console.error("Could not record the site visit:", error.message);
    return Response.json(
      { error: "Visitor count is unavailable" },
      { status: 500, headers: noStoreHeaders },
    );
  }

  cookieStore.set(VISIT_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return Response.json({ counted: true }, { headers: noStoreHeaders });
}
