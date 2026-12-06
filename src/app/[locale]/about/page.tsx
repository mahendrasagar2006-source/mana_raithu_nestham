import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Mail, MapPin, Phone, Sprout } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.about.title,
    description: dict.about.subtitle,
  };
}

export default async function AboutPage({
  params,
}: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        eyebrow={dict.nav.about}
        title={dict.about.title}
        subtitle={dict.about.subtitle}
      />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <section>
              <h2 className="text-xl font-semibold tracking-tight text-forest-dark sm:text-2xl">
                {dict.about.missionTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {dict.about.mission}
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-xl font-semibold tracking-tight text-forest-dark sm:text-2xl">
                {dict.about.whatWeDoTitle}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {dict.about.whatWeDo.map((item, index) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-line bg-white p-5"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-leaf/10 text-leaf">
                      <span className="text-xs font-bold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <h3 className="mt-4 text-sm font-semibold text-forest-dark">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-10 rounded-2xl border border-gold/40 bg-gold-soft/40 p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold text-forest-dark">
                  <Sprout className="size-5" aria-hidden />
                </span>
                <p className="text-sm leading-relaxed text-forest-dark">
                  {dict.common.languageNote}
                </p>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-3xl border border-line bg-white p-6">
              <h2 className="text-lg font-semibold text-forest-dark">
                {dict.about.valuesTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {dict.about.values.map((value) => (
                  <li key={value} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-leaf/10 text-leaf">
                      <Check className="size-3" aria-hidden />
                    </span>
                    <span className="text-sm leading-relaxed text-muted">
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl bg-forest p-6 text-ivory">
              <h2 className="text-lg font-semibold">
                {dict.about.contactTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                {dict.about.contactDescription}
              </p>

              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-start gap-2.5 text-ivory/85 transition hover:text-ivory"
                  >
                    <Mail
                      className="mt-0.5 size-4 shrink-0 text-gold"
                      aria-hidden
                    />
                    <span className="break-all">{siteConfig.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-ivory/85">
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-gold"
                    aria-hidden
                  />
                  <span>{siteConfig.phone}</span>
                </li>
                <li className="flex items-start gap-2.5 text-ivory/85">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-gold"
                    aria-hidden
                  />
                  <span>{siteConfig.regions}</span>
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </Container>
    </>
  );
}
