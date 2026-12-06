import type { ReactNode } from "react";
import { Sprout } from "lucide-react";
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
          <span className="mt-1 hidden size-12 shrink-0 place-items-center rounded-2xl bg-gold text-forest-dark sm:grid">
            <Sprout className="size-6" aria-hidden />
          </span>
          <div className="max-w-3xl">
            {eyebrow ? (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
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
