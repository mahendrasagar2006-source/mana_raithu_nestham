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
      setVisible(false);
      return;
    }
    try {
      if (sessionStorage.getItem(SEEN_KEY) === "1") {
        setVisible(false);
        setStage("done");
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
    window.setTimeout(() => {
      setVisible(false);
      setStage("done");
    }, 1500);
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
      {/* Two curtain panels. Each shows half of the agricultural scene and
          slides away to reveal the real homepage behind. */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <CurtainPanel side="left" opening={opening} />
        <CurtainPanel side="right" opening={opening} />

        {/* Center seam / clasp */}
        <div
          className="absolute left-1/2 top-0 bottom-0 z-20 flex -translate-x-1/2 flex-col items-center"
          style={{
            opacity: opening ? 0 : 1,
            transition: "opacity 350ms ease",
          }}
        >
          <div className="h-full w-px bg-gradient-to-b from-gold/10 via-gold/70 to-gold/10" />
          <div className="absolute top-1/2 -translate-y-1/2">
            <div className="grid size-14 place-items-center rounded-full border-2 border-gold/60 bg-forest-dark/85 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:size-16">
              <Sprout className="size-7 text-gold sm:size-8" />
            </div>
          </div>
        </div>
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
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold/90 sm:text-xs">
            <span aria-hidden="true" className="h-px w-6 bg-gold/50 sm:w-10" />
            Mana Raithu Nestham
            <span aria-hidden="true" className="h-px w-6 bg-gold/50 sm:w-10" />
          </p>

          <div className="mb-5 grid size-20 place-items-center rounded-full border-2 border-gold/50 bg-ivory/95 p-2 shadow-[0_14px_44px_-10px_rgba(0,0,0,0.55)] sm:mb-6 sm:size-24">
            <Image
              src="/logo.png.png"
              alt="Mana Raithu Nestham logo"
              width={96}
              height={96}
              priority
              className="h-full w-full object-contain"
            />
          </div>

          <p className="font-telugu text-[1.7rem] font-semibold leading-snug text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-4xl md:text-5xl">
            <span aria-hidden="true" className="mr-2 inline-block">
              🌾
            </span>
            రైతు సోదరులకు నమస్కారం
            <span aria-hidden="true" className="ml-2 inline-block">
              🙏
            </span>
          </p>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-gold drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-5xl md:text-6xl">
            Mana Raithu Nestham
          </h1>

          <p className="mt-4 font-telugu text-base font-medium text-ivory/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)] sm:text-xl">
            రైతుల కోసం మన డిజిటల్ వేదిక
          </p>

          <div
            aria-hidden="true"
            className="mt-7 flex items-center gap-3 text-gold/70 sm:mt-8"
          >
            <span className="h-px w-10 bg-gold/40 sm:w-14" />
            <Sprout className="size-4 sm:size-5" />
            <span className="h-px w-10 bg-gold/40 sm:w-14" />
          </div>

          <button
            type="button"
            onClick={handleEnter}
            className="group mt-7 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-gold px-8 py-3.5 font-telugu text-base font-semibold text-forest-dark shadow-[0_18px_44px_-14px_rgba(214,169,67,0.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:mt-8 sm:px-10 sm:py-4 sm:text-lg"
          >
            <span>ప్రవేశించండి</span>
            <span className="font-sans text-sm font-medium tracking-wide text-forest-dark/70 transition-transform duration-200 group-hover:translate-x-0.5">
              (Enter)
            </span>
          </button>

          <p className="mt-6 text-[11px] tracking-[0.18em] text-ivory/60 uppercase">
            A digital home for the farming community
          </p>
        </div>
      </div>
    </div>
  );
}

function CurtainPanel({
  side,
  opening,
}: {
  side: "left" | "right";
  opening: boolean;
}) {
  const isLeft = side === "left";
  return (
    <div
      className="absolute inset-y-0 w-1/2 overflow-hidden"
      style={{
        left: isLeft ? 0 : "50%",
        transform: opening
          ? `translateX(${isLeft ? "-102%" : "102%"})`
          : "translateX(0)",
        transition: opening
          ? "transform 1300ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "none",
        boxShadow: opening
          ? "none"
          : isLeft
            ? "10px 0 40px rgba(0,0,0,0.35)"
            : "-10px 0 40px rgba(0,0,0,0.35)",
      }}
    >
      {/* Agricultural background image - positioned to form one continuous scene */}
      <div
        className="absolute inset-y-0"
        style={{
          width: "200%",
          left: isLeft ? 0 : "-100%",
        }}
      >
        <Image
          src="/images/hero-fields.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Dark green overlay for readability and a rich, natural tone */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,54,38,0.55) 0%, rgba(15,54,38,0.35) 35%, rgba(15,54,38,0.45) 65%, rgba(15,54,38,0.72) 100%)",
        }}
      />

      {/* Warm golden light from above (sunrise over fields feel) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 15%, rgba(214,169,67,0.28), transparent 70%)",
        }}
      />

      {/* Curtain fabric folds */}
      <CurtainFolds side={side} />

      {/* Inner edge gold trim */}
      <div
        className="absolute top-0 bottom-0 w-[3px]"
        style={{
          [isLeft ? "right" : "left"]: 0,
          background:
            "linear-gradient(to bottom, transparent, rgba(214,169,67,0.75) 15%, rgba(243,227,182,0.9) 50%, rgba(214,169,67,0.75) 85%, transparent)",
        }}
      />

      {/* Outer edge soft shadow */}
      <div
        className="absolute top-0 bottom-0 w-10"
        style={{
          [isLeft ? "left" : "right"]: 0,
          background: isLeft
            ? "linear-gradient(to right, rgba(0,0,0,0.25), transparent)"
            : "linear-gradient(to left, rgba(0,0,0,0.25), transparent)",
        }}
      />
    </div>
  );
}

function CurtainFolds({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  // Fold positions measured from the inner (center) edge outward
  const folds = ["6%", "18%", "30%", "42%", "54%", "66%", "78%", "90%"];

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {folds.map((pos, i) => (
        <span
          key={pos}
          className="absolute top-0 bottom-0"
          style={{
            [isLeft ? "right" : "left"]: pos,
            width: "2px",
            background:
              i % 2 === 0
                ? "linear-gradient(to bottom, transparent, rgba(0,0,0,0.18) 20%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.18) 80%, transparent)"
                : "linear-gradient(to bottom, transparent, rgba(255,255,255,0.10) 20%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.10) 80%, transparent)",
            filter: "blur(0.5px)",
          }}
        />
      ))}

      {/* Gentle fabric wave shading */}
      <div
        className="absolute inset-0"
        style={{
          background: isLeft
            ? "repeating-linear-gradient(90deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.0) 28px, rgba(255,255,255,0.03) 56px, rgba(0,0,0,0.04) 84px)"
            : "repeating-linear-gradient(90deg, rgba(0,0,0,0.04) 0px, rgba(255,255,255,0.03) 28px, rgba(0,0,0,0.0) 56px, rgba(0,0,0,0.06) 84px)",
          opacity: 0.9,
        }}
      />

      {/* Top valance drape */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/35 to-transparent" />
      {/* Bottom ground shadow */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent" />

      {/* Small traditional diamond motifs along inner edge */}
      <div
        className="absolute top-6 bottom-6 flex w-5 flex-col items-center justify-between py-6 sm:top-10 sm:bottom-10"
        style={{ [isLeft ? "right" : "left"]: "10px" }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            className="size-1.5 rotate-45 border border-gold/40 bg-gold/10"
          />
        ))}
      </div>
    </div>
  );
}
