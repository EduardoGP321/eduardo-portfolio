"use client";

import { useRef } from "react";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from("[data-exp-spine]", {
        scaleY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 78%",
          end: "bottom 70%",
          scrub: 0.3,
        },
      });

      gsap.from("[data-exp-item]", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="experiencia"
      ref={sectionRef}
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
        />

        <div ref={timelineRef} className="relative mt-14 space-y-12">
          <div
            data-exp-spine
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-[#34D399] via-[#FB923C] via-[#EC4899] to-transparent sm:left-[9px]"
          />

          {t.experience.items.map((item) => (
            <article
              key={item.company}
              data-exp-item
              className="relative pl-8 sm:pl-12"
            >
              <span
                aria-hidden="true"
                className="absolute top-2 left-0 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background sm:h-4 sm:w-4"
              />

              <div className="rounded-2xl border border-border bg-surface p-6 transition-colors duration-250 hover:border-accent/40 sm:p-8">
                <div className="flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {item.company}
                    </h3>
                    {item.companyFull ? (
                      <p className="mt-0.5 text-xs text-muted">
                        {item.companyFull}
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm font-medium text-accent">
                      {item.role}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 text-xs text-muted sm:items-end">
                    <span className=" font-medium text-foreground">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
