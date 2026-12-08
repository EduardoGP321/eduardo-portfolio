"use client";

import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.from("[data-heading-eyebrow]", {
        y: 12,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        clearProps: "transform,opacity",
      })
        .from(
          "[data-heading-title]",
          {
            yPercent: 100,
            opacity: 0,
            duration: 0.75,
            ease: "power4.out",
            clearProps: "transform,opacity",
          },
          "-=0.3"
        )
        .from(
          "[data-heading-rule]",
          {
            scaleX: 0,
            duration: 0.7,
            ease: "power3.inOut",
            clearProps: "transform",
          },
          "-=0.45"
        );

      if (subtitle) {
        tl.from(
          "[data-heading-subtitle]",
          {
            y: 14,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );
      }
    },
    { scope: containerRef, dependencies: [reducedMotion, subtitle] }
  );

  return (
    <div ref={containerRef} className="max-w-2xl">
      <p
        data-heading-eyebrow
        className=" text-xs font-medium tracking-[0.18em] text-accent uppercase"
      >
        {eyebrow}
      </p>

      <div className="mt-3 overflow-hidden">
        <h2
          data-heading-title
          className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          {title}
        </h2>
      </div>

      <div
        data-heading-rule
        aria-hidden="true"
        className="mt-4 h-[2px] w-16 origin-left rounded-full bg-gradient-to-r from-[#34D399] via-[#FB923C] to-[#6366F1]"
      />

      {subtitle ? (
        <p
          data-heading-subtitle
          className="mt-4 text-base leading-relaxed text-muted"
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
