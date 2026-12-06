"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import type { LoginState, ResourceFormState } from "@/lib/admin/form-state";
import {
  getAdminResource,
  type AdminResource,
} from "@/lib/admin/resources";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function readText(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

function isValidUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function buildPayload(
  config: AdminResource,
  formData: FormData,
): { payload: Record<string, unknown>; fieldErrors: Record<string, string> } {
  const payload: Record<string, unknown> = {};
  const fieldErrors: Record<string, string> = {};

  for (const field of config.fields) {
    if (field.type === "localizedText" || field.type === "localizedTextarea") {
      const en = readText(formData, `${field.name}__en`);
      const te = readText(formData, `${field.name}__te`);

      if (field.required && !en) {
        fieldErrors[field.name] = `${field.label} (English) is required.`;
        continue;
      }

      payload[field.name] = { en, te };
      continue;
    }

    if (field.type === "checkbox") {
      payload[field.name] = formData.get(field.name) === "on";
      continue;
    }

    const raw = readText(formData, field.name);

    if (!raw) {
      if (field.required) {
        fieldErrors[field.name] = `${field.label} is required.`;
        continue;
      }

      payload[field.name] = field.emptyValue === "empty" ? "" : null;
      continue;
    }

    if (field.type === "number") {
      const number = Number(raw);
      if (!Number.isFinite(number)) {
        fieldErrors[field.name] = `${field.label} must be a number.`;
        continue;
      }
      payload[field.name] = number;
      continue;
    }

    if (field.type === "datetime") {
      const date = new Date(raw);
      if (Number.isNaN(date.getTime())) {
        fieldErrors[field.name] = `${field.label} must be a valid date.`;
        continue;
      }
      payload[field.name] = date.toISOString();
      continue;
    }

    if (field.type === "select") {
      if (field.options && !field.options.some((option) => option.value === raw)) {
        fieldErrors[field.name] = `${field.label} has an invalid value.`;
        continue;
      }
      payload[field.name] = raw;
      continue;
    }

    if (field.type === "url" && !isValidUrl(raw)) {
      fieldErrors[field.name] =
        `${field.label} must start with http:// or https://.`;
      continue;
    }

    payload[field.name] = raw;
  }

  return { payload, fieldErrors };
}

function friendlySaveError(config: AdminResource, message: string): string {
  if (/row-level security|permission denied/i.test(message)) {
    return "Your account does not have permission to change this content.";
  }

  return `Could not save the ${config.singular.toLowerCase()}: ${message}`;
}

export async function signInAdmin(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = readText(formData, "email");
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Enter both your email address and password." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      error:
        "Supabase is not configured. Add the project URL and anon key to your environment first.",
    };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: "Invalid email or password. Please try again." };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Could not start a session. Please try again." };
  }

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("id, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || !profile.is_active) {
    await supabase.auth.signOut();
    return {
      error:
        "This account is not registered as an active admin. Ask the site owner to add you to admin_profiles.",
    };
  }

  revalidatePath("/admin", "layout");
  redirect("/admin");
}

export async function signOutAdmin() {
  const supabase = await createSupabaseServerClient();
  if (supabase) await supabase.auth.signOut();

  revalidatePath("/admin", "layout");
  redirect("/admin/login");
}

export async function saveResourceAction(
  _previousState: ResourceFormState,
  formData: FormData,
): Promise<ResourceFormState> {
  const session = await requireAdmin();

  const slug = readText(formData, "resource");
  const id = readText(formData, "id");
  const config = getAdminResource(slug);

  if (!config) return { error: "Unknown content type." };

  const { payload, fieldErrors } = buildPayload(config, formData);
  if (Object.keys(fieldErrors).length > 0) {
    return {
      fieldErrors,
      error: "Please fix the highlighted fields and save again.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: "Supabase is not configured yet." };

  if (id) {
    const { data, error } = await supabase
      .from(config.table)
      .update(payload)
      .eq("id", id)
      .select("id")
      .maybeSingle();

    if (error) return { error: friendlySaveError(config, error.message) };
    if (!data) return { error: "This record no longer exists." };
  } else {
    if (config.actorColumn) payload[config.actorColumn] = session.profile.id;

    const { error } = await supabase.from(config.table).insert(payload);
    if (error) return { error: friendlySaveError(config, error.message) };
  }

  revalidatePath("/", "layout");
  redirect(config.listPath);
}

export async function deleteResourceAction(formData: FormData) {
  await requireAdmin();

  const slug = readText(formData, "resource");
  const id = readText(formData, "id");
  const config = getAdminResource(slug);

  if (!config || !id) redirect("/admin");

  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect(config.listPath);

  const { error } = await supabase
    .from(config.table)
    .delete()
    .eq("id", id);

  revalidatePath("/", "layout");

  if (error) {
    redirect(
      `${config.listPath}?error=${encodeURIComponent(
        "Could not delete this record. Please try again.",
      )}`,
    );
  }

  redirect(config.listPath);
}

export async function moderateNewsAction(formData: FormData) {
  const session = await requireAdmin();

  const id = readText(formData, "id");
  const decision = readText(formData, "decision");

  if (!id) redirect("/admin/news");

  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin/news");

  if (decision === "delete") {
    const { error } = await supabase
      .from("news_articles")
      .delete()
      .eq("id", id);

    revalidatePath("/", "layout");

    if (error) {
      redirect(
        `/admin/news?error=${encodeURIComponent(
          "Could not delete this article. Please try again.",
        )}`,
      );
    }

    redirect("/admin/news");
  }

  const now = new Date().toISOString();
  const update: Record<string, unknown> = {
    reviewed_by: session.profile.id,
    reviewed_at: now,
  };

  if (decision === "approve") {
    update.approval_status = "approved";
    update.status = "published";

    const { data: article } = await supabase
      .from("news_articles")
      .select("published_at")
      .eq("id", id)
      .maybeSingle();

    update.published_at = article?.published_at ?? now;
  } else if (decision === "reject") {
    update.approval_status = "rejected";
    update.status = "draft";
  } else if (decision === "unpublish") {
    update.status = "draft";
  } else {
    redirect("/admin/news");
  }

  const { error } = await supabase
    .from("news_articles")
    .update(update)
    .eq("id", id);

  revalidatePath("/", "layout");

  if (error) {
    redirect(
      `/admin/news?error=${encodeURIComponent(
        "Could not update this article. Please try again.",
      )}`,
    );
  }

  redirect("/admin/news");
}
