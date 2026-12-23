import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/types/content";
import { siteConfig } from "@/lib/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { VisitorCount } from "@/components/layout/VisitorCount";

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
    { key: "mandi", path: "mandi-prices" },
    { key: "schemes", path: "schemes" },
    { key: "about", path: "about" },
  ] as const;

  const hrefFor = (path: string) =>
    path ? `/${locale}/${path}` : `/${locale}`;

  return (
    <footer className="mt-20 border-t border-line bg-sand text-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center">
                <BrandLogo alt={dict.site.name} />
              </span>
              <div className="leading-tight">
                <p className="font-semibold tracking-tight">
                  {dict.site.name}
                </p>
                <p className="text-xs text-muted">{dict.site.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {dict.site.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-ivory px-3 py-1 text-[11px] text-muted">
              {dict.common.languageNote}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-forest">
              {dict.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {explore.map((item) => (
                <li key={item.key}>
                  <Link
                    href={hrefFor(item.path)}
                    className="text-sm text-muted transition hover:text-forest"
                  >
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-forest">
              {dict.footer.more}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {more.map((item) => (
                <li key={item.key}>
                  <Link
                    href={hrefFor(item.path)}
                    className="text-sm text-muted transition hover:text-forest"
                  >
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-forest">
              {dict.about.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition hover:text-forest"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden />
                <span className="block">{siteConfig.regions}</span>
              </li>
              <li className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  className="inline-flex items-center gap-2.5 transition hover:text-forest"
                >
                  <Image
                    src="/images/linkedin.png"
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    className="size-6 shrink-0 object-contain"
                  />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (opens in a new tab)"
                  className="inline-flex items-center gap-2.5 transition hover:text-forest"
                >
                  <Image
                    src="/images/instagram.png"
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    className="size-6 shrink-0 object-contain"
                  />
                  <span>Instagram</span>
                </a>
                <a
                  href={siteConfig.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube (opens in a new tab)"
                  className="inline-flex items-center gap-2.5 transition hover:text-forest"
                >
                  <Image
                    src="/images/youtube.png"
                    alt=""
                    aria-hidden="true"
                    width={30}
                    height={24}
                    className="h-6 w-[30px] shrink-0 object-contain"
                  />
                  <span>YouTube</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <p>
              © {year} {dict.site.name}. {dict.site.tagline}.
            </p>
            <VisitorCount
              locale={locale}
              label={dict.footer.visitors}
              unavailableLabel={dict.footer.visitorsUnavailable}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href="/admin" className="transition hover:text-forest">
              {dict.footer.admin}
            </Link>
            <span aria-hidden className="text-muted/40">
              ·
            </span>
            <p>{dict.common.languageNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}