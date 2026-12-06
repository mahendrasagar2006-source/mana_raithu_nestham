"use client";

import { Trash2 } from "lucide-react";
import { deleteResourceAction } from "@/app/admin/actions";

export function DeleteForm({
  resource,
  id,
  label,
}: {
  resource: string;
  id: string;
  label: string;
}) {
  return (
    <form
      action={deleteResourceAction}
      onSubmit={(event) => {
        if (
          !window.confirm(
            `Delete this ${label.toLowerCase()}? This cannot be undone.`,
          )
        ) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="resource" value={resource} />
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
      >
        <Trash2 className="h-4 w-4" aria-hidden />
        Delete
      </button>
    </form>
  );
}
