import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-leaf">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-forest-dark">
        Page not found
      </h1>
      <p className="mt-2 text-lg text-muted">పేజీ కనుగొనబడలేదు</p>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you are looking for may have moved or no longer exists. Choose
        a language to continue.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/en"
          className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-forest-dark"
        >
          English home
        </Link>
        <Link
          href="/te"
          className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-forest transition hover:border-leaf hover:bg-sand"
        >
          తెలుగు హోమ్
        </Link>
      </div>
    </div>
  );
}
