import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone, Sprout } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/types/content";
import { siteConfig } from "@/lib/site";

async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export async function Footer({ locale, dict }: FooterProps) {
  const year = await getCopyrightYear();

  const explore = [
    { key: "home", path: "" },
    { key: "events", path: "events" },
    { key: "apps", path: "apps" },
    { key: "farmers", path: "farmer-corner" },
  ] as const;

  const more = [
    { key: "news", path: "news" },
    { key: "schemes", path: "schemes" },
    { key: "learning", path: "learning" },
    { key: "about", path: "about" },
  ] as const;

  const hrefFor = (path: string) =>
    path ? `/${locale}/${path}` : `/${locale}`;

  return (
    <footer className="mt-20 bg-forest-dark text-ivory">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-gold text-forest-dark">
                <Sprout className="size-5" aria-hidden />
              </span>
              <div className="leading-tight">
                <p className="font-semibold tracking-tight">
                  {dict.site.name}
                </p>
                <p className="text-xs text-ivory/60">{dict.site.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
              {dict.site.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-ivory/20 px-3 py-1 text-[11px] text-ivory/70">
              {dict.common.languageNote}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
              {dict.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {explore.map((item) => (
                <li key={item.key}>
                  <Link
                    href={hrefFor(item.path)}
                    className="text-sm text-ivory/75 transition hover:text-ivory"
                  >
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
              {dict.footer.more}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {more.map((item) => (
                <li key={item.key}>
                  <Link
                    href={hrefFor(item.path)}
                    className="text-sm text-ivory/75 transition hover:text-ivory"
                  >
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
              {dict.about.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition hover:text-ivory"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <span>{siteConfig.regions}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {dict.site.name}. {dict.site.tagline}.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href="/admin" className="transition hover:text-ivory">
              {dict.footer.admin}
            </Link>
            <span aria-hidden className="text-ivory/30">
              ·
            </span>
            <p>{dict.common.languageNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
