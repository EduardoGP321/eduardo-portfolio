"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Cortinilla inicial ligera en azul cobalto (#1E3FD8) sin WebGL:
 * trazo limpio "hello" + contador editorial y barrido vertical acelerado por GPU.
 */
export function HelloIntroCurtain() {
  const [dismissed, setDismissed] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const reducedMotion = useReducedMotion();
  const { locale } = useLanguage();

  useGSAP(
    () => {
      if (reducedMotion || dismissed) return;
      const path = pathRef.current;
      const curtain = curtainRef.current;
      const counter = counterRef.current;
      if (!path || !curtain) return;

      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 1,
      });

      const progress = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => setDismissed(true),
      });

      tl.to(
        path,
        {
          strokeDashoffset: 0,
          duration: 1.15,
          ease: "power2.inOut",
        },
        0
      )
        .to(
          progress,
          {
            value: 100,
            duration: 1.15,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter) {
                counter.textContent = String(Math.round(progress.value)).padStart(
                  3,
                  "0"
                );
              }
            },
          },
          0
        )
        .to(
          curtain,
          {
            yPercent: -100,
            duration: 0.65,
            ease: "power4.inOut",
          },
          "+=0.18"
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
      yPercent: -100,
      duration: 0.35,
      ease: "power3.inOut",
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
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#1E3FD8] p-6 text-white will-change-transform sm:p-10"
    >
      <div className="flex items-center justify-between border-b border-dashed border-white/30 pb-4  text-xs tracking-[0.06em] uppercase">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 bg-white" />
          EDUARDO GÓMEZ PALACIOS
        </span>
        <span ref={counterRef}>000</span>
      </div>

      <div className="mx-auto w-full max-w-md px-6 sm:max-w-lg">
        <svg
          viewBox="0 0 640 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            d="M 74 174 C 118 148, 166 96, 166 56 C 166 36, 144 34, 134 56 C 122 84, 118 134, 118 176 C 122 146, 146 116, 170 116 C 190 116, 192 140, 190 164 C 188 180, 206 184, 224 166 C 244 148, 260 128, 254 114 C 248 100, 224 108, 220 132 C 216 158, 234 180, 264 174 C 294 168, 332 104, 338 56 C 342 36, 320 34, 310 56 C 298 84, 294 134, 298 164 C 302 182, 326 182, 344 164 C 368 140, 396 96, 402 56 C 406 36, 384 34, 374 56 C 362 84, 358 134, 362 164 C 366 182, 390 182, 412 160 C 424 148, 434 130, 444 120 C 458 106, 484 110, 492 132 C 500 156, 482 180, 456 178 C 430 176, 422 152, 430 130 C 438 108, 466 106, 492 122 C 516 136, 540 128, 562 114"
            stroke="#FFFFFF"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-0"
          />
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-dashed border-white/30 pt-4  text-xs tracking-[0.06em] uppercase">
        <span className="text-white/70">PORTFOLIO — 2026</span>
        <button
          type="button"
          onClick={handleSkip}
          className="cursor-pointer border border-white/40 px-3 py-1 text-[11px] text-white transition-colors hover:bg-white hover:text-[#1E3FD8]"
        >
          {locale === "es" ? "Saltar" : "Skip"}
        </button>
      </div>
    </div>
  );
}
