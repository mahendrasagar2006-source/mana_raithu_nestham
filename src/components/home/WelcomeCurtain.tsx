"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Sprout } from "lucide-react";

type Stage = "welcome" | "opening" | "done";

const SEEN_KEY = "mrn-welcome-seen";

export function WelcomeCurtain() {
  const pathname = usePathname();
  const isHome =
    pathname === "/en" ||
    pathname === "/te" ||
    pathname === "/en/" ||
    pathname === "/te/";

  // Render on first paint so first-time home visitors see the welcome
  // immediately. An inline script + CSS hides it before paint for returning
  // same-session visitors or non-home routes; this effect then removes it.
  const [stage, setStage] = useState<Stage>("welcome");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!isHome) {
      return;
    }
    try {
      if (sessionStorage.getItem(SEEN_KEY) === "1") {
        const frame = window.requestAnimationFrame(() => {
          setVisible(false);
          setStage("done");
        });
        return () => window.cancelAnimationFrame(frame);
      }
    } catch {
      // sessionStorage unavailable; keep showing on home.
    }
  }, [isHome]);

  useEffect(() => {
    if (!visible || !isHome) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible, isHome]);

  const handleEnter = () => {
    if (stage !== "welcome") return;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // ignore
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setVisible(false);
      setStage("done");
      return;
    }

    setStage("opening");
    document.documentElement.dataset.mrnOpening = "true";
    window.setTimeout(() => {
      setVisible(false);
      setStage("done");
      delete document.documentElement.dataset.mrnOpening;
    }, 2300);
  };

  if (!visible || !isHome) return null;

  const opening = stage === "opening";

  return (
    <div
      className="mrn-welcome-curtain fixed inset-0 z-[100] overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Mana Raithu Nestham"
    >
      <div className="mrn-welcome-frame pointer-events-none absolute inset-3 z-20 sm:inset-5" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="mrn-welcome-glow pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="mrn-welcome-orb mrn-welcome-orb-one" />
        <span className="mrn-welcome-orb mrn-welcome-orb-two" />
        <span className="mrn-welcome-orb mrn-welcome-orb-three" />
        <span className="mrn-welcome-seed mrn-welcome-seed-one" />
        <span className="mrn-welcome-seed mrn-welcome-seed-two" />
        <span className="mrn-welcome-seed mrn-welcome-seed-three" />
        <span className="mrn-welcome-seed mrn-welcome-seed-four" />
        <span className="mrn-welcome-seed mrn-welcome-seed-five" />
      </div>

      {/* The curtain parts vertically from the center to reveal the homepage. */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <CurtainPanel opening={opening} />
      </div>

      {/* Welcome content (fades as curtains open) */}
      <div
        className="relative z-30 flex h-full flex-col items-center justify-center px-5 py-10 text-center sm:px-8"
        style={{
          opacity: opening ? 0 : 1,
          transform: opening ? "scale(0.985) translateY(-6px)" : "scale(1)",
          transition: opening
            ? "opacity 550ms ease, transform 700ms ease"
            : "none",
          pointerEvents: opening ? "none" : "auto",
        }}
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
          <p className="mrn-welcome-brand mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-forest/80 sm:text-xs">
            <span aria-hidden="true" className="h-px w-6 bg-gold/70 sm:w-10" />
            Mana Raithu Nestham
            <span aria-hidden="true" className="h-px w-6 bg-gold/70 sm:w-10" />
          </p>

          <div className="mrn-welcome-logo mb-5 grid size-28 place-items-center rounded-full border-2 border-gold/50 bg-white p-3 shadow-[0_14px_40px_-12px_rgba(23,77,53,0.25)] sm:mb-6 sm:size-36">
            <Image
              src="/logo.png.png"
              alt="Mana Raithu Nestham logo"
              width={160}
              height={160}
              priority
              className="h-full w-full object-contain"
            />
          </div>

          <p className="mrn-welcome-greeting font-telugu text-[1.7rem] font-semibold leading-snug text-forest-dark sm:text-4xl md:text-5xl">
            రైతు సోదరులకు నమస్కారం
          </p>

          <h1 className="mrn-welcome-title mt-4 font-display text-3xl font-semibold tracking-tight text-forest sm:text-5xl md:text-6xl">
            Mana Raithu Nestham
          </h1>

          <p className="mrn-welcome-subtitle mt-4 font-telugu text-base font-medium text-muted sm:text-xl">
            రైతుల కోసం మన డిజిటల్ వేదిక
          </p>

          <div
            aria-hidden="true"
            className="mrn-welcome-divider mt-7 flex items-center gap-3 text-gold/80 sm:mt-8"
          >
            <span className="h-px w-10 bg-gold/50 sm:w-14" />
            <Sprout className="size-4 text-leaf sm:size-5" />
            <span className="h-px w-10 bg-gold/50 sm:w-14" />
          </div>

          <button
            type="button"
            onClick={handleEnter}
            className="mrn-welcome-enter group relative mt-7 inline-flex items-center gap-3 rounded-full border border-forest/15 bg-forest px-8 py-3.5 font-telugu text-base font-semibold text-ivory shadow-[0_18px_40px_-14px_rgba(23,77,53,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-forest-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:mt-8 sm:px-10 sm:py-4 sm:text-lg"
          >
            <span>ప్రవేశించండి</span>
            <span className="font-sans text-sm font-medium tracking-wide text-ivory/75 transition-transform duration-200 group-hover:translate-x-0.5">
              (Enter)
            </span>
          </button>

          <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-muted/80">
            A digital home for the farming community
          </p>
        </div>
      </div>
    </div>
  );
}

function CurtainPanel({ opening }: { opening: boolean }) {
  return (
    <>
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-ivory"
        style={{
          transform: opening ? "scaleX(0)" : "scaleX(1)",
          transformOrigin: "left",
          transition: opening
            ? "transform 2200ms cubic-bezier(0.65, 0, 0.35, 1)"
            : "none",
          boxShadow: opening
            ? "none"
            : "0 8px 32px rgba(23,77,53,0.06)",
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-ivory"
        style={{
          transform: opening ? "scaleX(0)" : "scaleX(1)",
          transformOrigin: "right",
          transition: opening
            ? "transform 2200ms cubic-bezier(0.65, 0, 0.35, 1)"
            : "none",
          boxShadow: opening
            ? "none"
            : "0 8px 32px rgba(23,77,53,0.06)",
        }}
      />
    </>
  );
}
