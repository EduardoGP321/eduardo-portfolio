"use client";

import { useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from("[data-about-reveal]", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="sobre-mi"
      ref={sectionRef}
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div data-about-reveal>
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-about-reveal className="space-y-5 lg:col-span-7">
            {t.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-muted sm:text-[1.0625rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl
            data-about-reveal
            className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {t.about.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
              >
                <dt className=" text-xs tracking-wider text-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
