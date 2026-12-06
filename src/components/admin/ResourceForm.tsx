"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2, Save } from "lucide-react";
import { saveResourceAction } from "@/app/admin/actions";
import type { ResourceFormState } from "@/lib/admin/form-state";
import type { AdminField, AdminResource } from "@/lib/admin/resources";
import { DeleteForm } from "@/components/admin/DeleteForm";

const initialState: ResourceFormState = {};

type LocalizedValue = { en: string; te: string };

function asLocalized(value: unknown): LocalizedValue {
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    return {
      en: typeof record.en === "string" ? record.en : "",
      te: typeof record.te === "string" ? record.te : "",
    };
  }

  return { en: "", te: "" };
}

function toLocalDateTime(value: unknown): string {
  if (typeof value !== "string" || !value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const pad = (part: number) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function inputValue(field: AdminField, initial: Record<string, unknown>): string {
  const value = initial[field.name];

  if (field.type === "datetime") return toLocalDateTime(value);
  if (value === null || value === undefined) return field.defaultValue ?? "";
  return String(value);
}

const inputClass =
  "mt-1.5 w-full rounded-lg border border-charcoal/15 bg-white px-3 py-2 text-sm text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-leaf focus:ring-2 focus:ring-leaf/20";
const labelClass = "block text-sm font-medium text-charcoal";
const teluguFont = "[font-family:var(--font-noto-telugu)]";

function LocalizedInputs({
  field,
  initial,
  error,
}: {
  field: AdminField;
  initial: Record<string, unknown>;
  error?: string;
}) {
  const value = asLocalized(initial[field.name]);
  const isTextarea =
    field.type === "localizedTextarea" || field.type === "textarea";
  const rows = field.rows ?? 4;

  return (
    <div>
      <p className={labelClass}>
        {field.label}
        {field.required ? (
          <span className="ml-1 text-red-600" aria-hidden>
            *
          </span>
        ) : null}
      </p>
      <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${field.name}__en`}
            className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-charcoal/50"
          >
            English
          </label>
          {isTextarea ? (
            <textarea
              id={`${field.name}__en`}
              name={`${field.name}__en`}
              rows={rows}
              required={field.required}
              defaultValue={value.en}
              placeholder={field.placeholder}
              className={inputClass}
            />
          ) : (
            <input
              id={`${field.name}__en`}
              name={`${field.name}__en`}
              type="text"
              required={field.required}
              defaultValue={value.en}
              placeholder={field.placeholder}
              className={inputClass}
            />
          )}
        </div>
        <div>
          <label
            htmlFor={`${field.name}__te`}
            className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-charcoal/50"
          >
            తెలుగు
          </label>
          {isTextarea ? (
            <textarea
              id={`${field.name}__te`}
              name={`${field.name}__te`}
              rows={rows}
              defaultValue={value.te}
              placeholder="తెలుగు అనువాదం"
              className={`${inputClass} ${teluguFont}`}
            />
          ) : (
            <input
              id={`${field.name}__te`}
              name={`${field.name}__te`}
              type="text"
              defaultValue={value.te}
              placeholder="తెలుగు అనువాదం"
              className={`${inputClass} ${teluguFont}`}
            />
          )}
        </div>
      </div>
      {field.help ? (
        <p className="mt-1.5 text-xs text-charcoal/50">{field.help}</p>
      ) : null}
      {error ? <p className="mt-1.5 text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

function Field({
  field,
  initial,
  error,
}: {
  field: AdminField;
  initial: Record<string, unknown>;
  error?: string;
}) {
  if (
    field.type === "localizedText" ||
    field.type === "localizedTextarea"
  ) {
    return <LocalizedInputs field={field} initial={initial} error={error} />;
  }

  const value = inputValue(field, initial);

  return (
    <div>
      <label htmlFor={field.name} className={labelClass}>
        {field.label}
        {field.required ? (
          <span className="ml-1 text-red-600" aria-hidden>
            *
          </span>
        ) : null}
      </label>

      {field.type === "select" ? (
        <select
          id={field.name}
          name={field.name}
          required={field.required}
          defaultValue={value}
          className={inputClass}
        >
          {field.required ? null : <option value="">None</option>}
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : field.type === "checkbox" ? (
        <label className="mt-2 flex items-center gap-2 text-sm text-charcoal/80">
          <input
            id={field.name}
            name={field.name}
            type="checkbox"
            defaultChecked={initial[field.name] === true}
            className="h-4 w-4 rounded border-charcoal/25 text-forest focus:ring-leaf/30"
          />
          {field.placeholder ?? "Enabled"}
        </label>
      ) : field.type === "textarea" ? (
        <textarea
          id={field.name}
          name={field.name}
          rows={field.rows ?? 4}
          required={field.required}
          defaultValue={value}
          placeholder={field.placeholder}
          className={inputClass}
        />
      ) : (
        <input
          id={field.name}
          name={field.name}
          type={
            field.type === "url"
              ? "url"
              : field.type === "datetime"
                ? "datetime-local"
                : field.type === "number"
                  ? "number"
                  : "text"
          }
          inputMode={field.type === "number" ? "decimal" : undefined}
          required={field.required}
          defaultValue={value}
          placeholder={field.placeholder}
          className={inputClass}
        />
      )}

      {field.help ? (
        <p className="mt-1.5 text-xs text-charcoal/50">{field.help}</p>
      ) : null}
      {error ? <p className="mt-1.5 text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

export function ResourceForm({
  config,
  mode,
  id,
  initial = {},
}: {
  config: AdminResource;
  mode: "create" | "edit";
  id?: string;
  initial?: Record<string, unknown>;
}) {
  const [state, formAction, pending] = useActionState(
    saveResourceAction,
    initialState,
  );

  const fieldErrors = state.fieldErrors ?? {};

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-6">
        <input type="hidden" name="resource" value={config.slug} />
        {id ? <input type="hidden" name="id" value={id} /> : null}

        {state.error ? (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {state.error}
          </p>
        ) : null}

        {config.slug === "news" ? (
          <p className="rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-charcoal/75">
            Approval status:{" "}
            <span className="font-semibold capitalize">
              {String(initial.approval_status ?? "pending")}
            </span>
            . Use the news queue to approve, reject or unpublish this article.
          </p>
        ) : null}

        <div className="rounded-xl border border-charcoal/10 bg-white p-5 shadow-sm sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {config.fields.map((field) => (
              <div
                key={field.name}
                className={field.fullWidth ? "sm:col-span-2" : undefined}
              >
                <Field
                  field={field}
                  initial={initial}
                  error={fieldErrors[field.name]}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
          <Link
            href={config.listPath}
            className="inline-flex items-center justify-center rounded-lg border border-charcoal/15 bg-white px-4 py-2.5 text-sm font-medium text-charcoal/75 transition hover:bg-sand"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Save className="h-4 w-4" aria-hidden />
            )}
            {pending
              ? "Saving..."
              : mode === "create"
                ? `Create ${config.singular.toLowerCase()}`
                : "Save changes"}
          </button>
        </div>
      </form>

      {id ? (
        <div className="rounded-xl border border-red-200 bg-red-50/60 p-5">
          <h2 className="text-sm font-semibold text-red-800">Danger zone</h2>
          <p className="mt-1 text-sm text-red-700/80">
            Deleting removes this {config.singular.toLowerCase()} from the site
            permanently.
          </p>
          <div className="mt-3">
            <DeleteForm resource={config.slug} id={id} label={config.singular} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
