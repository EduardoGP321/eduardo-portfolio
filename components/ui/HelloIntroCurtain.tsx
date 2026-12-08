"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

const LazyHelloScene = dynamic(
  () =>
    import("@/components/canvas/HelloCurtainScene").then(
      (mod) => mod.HelloCurtainScene
    ),
  { ssr: false }
);

/**
 * Cortinilla de bienvenida estilo Apple Mac "hello" con trazo cursivo multicolor
 * animado con GSAP y partículas espectrales en Three.js.
 */
export function HelloIntroCurtain() {
  const [dismissed, setDismissed] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const reducedMotion = useReducedMotion();
  const { locale } = useLanguage();

  useGSAP(
    () => {
      if (reducedMotion || dismissed) return;
      const path = pathRef.current;
      const curtain = curtainRef.current;
      if (!path || !curtain) return;

      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 1,
      });

      const tl = gsap.timeline({
        onComplete: () => setDismissed(true),
      });

      tl.to(path, {
        strokeDashoffset: 0,
        duration: 1.55,
        ease: "power2.inOut",
      }).to(
        curtain,
        {
          yPercent: -100,
          opacity: 0,
          duration: 0.7,
          ease: "power4.inOut",
        },
        "+=0.35"
      );

      timelineRef.current = tl;
    },
    { scope: curtainRef, dependencies: [reducedMotion, dismissed] }
  );

  const handleSkip = () => {
    timelineRef.current?.kill();
    if (!curtainRef.current) {
      setDismissed(true);
      return;
    }
    gsap.to(curtainRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
      onComplete: () => setDismissed(true),
    });
  };

  if (reducedMotion || dismissed) {
    return null;
  }

  return (
    <div
      ref={curtainRef}
      role="status"
      aria-label="Hello"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Degradado ambiental suave inspirado en el arranque de macOS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(52,211,153,0.16),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(99,102,241,0.18),transparent_50%)]"
      />

      {/* Escena Three.js de partículas en el espectro de color */}
      <div className="pointer-events-none absolute inset-0">
        <LazyHelloScene />
      </div>

      {/* Trazo cursivo "hello" animado con GSAP */}
      <div className="relative z-10 w-full max-w-xl px-8 sm:max-w-2xl">
        <svg
          viewBox="0 0 640 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full drop-shadow-sm"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="apple-hello-gradient"
              x1="60"
              y1="140"
              x2="580"
              y2="110"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0E7490" />
              <stop offset="18%" stopColor="#34D399" />
              <stop offset="34%" stopColor="#FACC15" />
              <stop offset="50%" stopColor="#FB923C" />
              <stop offset="65%" stopColor="#F43F5E" />
              <stop offset="78%" stopColor="#EC4899" />
              <stop offset="90%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          <path
            ref={pathRef}
            d="M 74 174 C 118 148, 166 96, 166 56 C 166 36, 144 34, 134 56 C 122 84, 118 134, 118 176 C 122 146, 146 116, 170 116 C 190 116, 192 140, 190 164 C 188 180, 206 184, 224 166 C 244 148, 260 128, 254 114 C 248 100, 224 108, 220 132 C 216 158, 234 180, 264 174 C 294 168, 332 104, 338 56 C 342 36, 320 34, 310 56 C 298 84, 294 134, 298 164 C 302 182, 326 182, 344 164 C 368 140, 396 96, 402 56 C 406 36, 384 34, 374 56 C 362 84, 358 134, 362 164 C 366 182, 390 182, 412 160 C 424 148, 434 130, 444 120 C 458 106, 484 110, 492 132 C 500 156, 482 180, 456 178 C 430 176, 422 152, 430 130 C 438 108, 466 106, 492 122 C 516 136, 540 128, 562 114"
            stroke="url(#apple-hello-gradient)"
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-0"
          />
        </svg>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-6 bottom-6 z-20 cursor-pointer rounded-full border border-border bg-surface/80 px-3.5 py-1.5  text-[11px] font-medium text-muted backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-foreground"
      >
        {locale === "es" ? "Saltar" : "Skip"}
      </button>
    </div>
  );
}
