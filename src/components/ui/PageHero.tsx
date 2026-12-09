import type { ReactNode } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "./Container";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest-dark text-ivory">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-leaf/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-gold/20 blur-3xl"
      />
      <Container className="relative py-12 sm:py-16">
        <div className="flex items-start gap-4">
          <span className="mt-1 hidden size-12 shrink-0 place-items-center sm:grid">
            <BrandLogo alt="" />
          </span>
          <div className="max-w-3xl">
            {eyebrow ? (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
                {subtitle}
              </p>
            ) : null}
            {children ? <div className="mt-6">{children}</div> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
