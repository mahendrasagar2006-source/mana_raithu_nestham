import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AdminNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
          404
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-forest">
          This admin page does not exist
        </h1>
        <p className="mt-2 text-sm text-charcoal/60">
          The record may have been deleted, or the link is incorrect.
        </p>
        <Link
          href="/admin"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-forest-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
