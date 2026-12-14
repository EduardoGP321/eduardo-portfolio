"use client";

import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  index,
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
          start: "top 86%",
          once: true,
        },
      });

      tl.from("[data-heading-bullet]", {
        scale: 0,
        duration: 0.4,
        ease: "power3.out",
        clearProps: "transform",
      })
        .from(
          "[data-heading-eyebrow]",
          {
            opacity: 0,
            x: -8,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          "-=0.25"
        )
        .from(
          "[data-heading-title]",
          {
            yPercent: 112,
            duration: 0.75,
            ease: "power4.out",
            clearProps: "transform",
          },
          "-=0.3"
        );

      if (subtitle) {
        tl.from(
          "[data-heading-subtitle]",
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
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
    <div ref={containerRef} className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-4">
        <div className="inline-flex items-center gap-2.5">
          <span
            data-heading-bullet
            aria-hidden="true"
            className="h-2 w-2 shrink-0 bg-brand"
          />
          <p
            data-heading-eyebrow
            className=" text-xs font-medium tracking-[0.06em] text-foreground uppercase"
          >
            {eyebrow}
            {index ? (
              <span className="ml-2 text-muted">/ ({index})</span>
            ) : null}
          </p>
        </div>
      </div>

      <div className="lg:col-span-8">
        <div className="overflow-clip pb-1">
          <h2
            data-heading-title
            className="text-[clamp(2.15rem,4.6vw,4.4rem)] leading-[1.04] font-normal tracking-[-0.025em] text-foreground"
          >
            {title}
          </h2>
        </div>

        {subtitle ? (
          <p
            data-heading-subtitle
            className="mt-4 max-w-2xl text-base leading-[1.45] tracking-[-0.015em] text-muted sm:text-lg"
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
