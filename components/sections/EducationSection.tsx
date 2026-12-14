"use client";

import { useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from("[data-edu-reveal]", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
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
      id="educacion"
      ref={sectionRef}
      className="border-b border-border py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow={t.education.eyebrow}
          title={t.education.title}
        />

        <div className="mt-14 grid gap-10 border-t border-dashed border-border-dashed pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-14 lg:pt-16">
          <div data-edu-reveal className="space-y-6 lg:col-span-5">
            <article className="border border-border bg-surface p-7 sm:p-8">
              <p className="inline-flex items-center gap-2  text-xs tracking-[0.06em] text-brand uppercase">
                <span className="h-2 w-2 bg-brand" />
                {t.education.eyebrow}
              </p>
              <h3 className="mt-5 text-2xl leading-[1.15] font-normal tracking-[-0.02em] text-foreground">
                {t.education.degree}
              </h3>
              <p className="mt-2 text-sm font-medium text-brand">
                {t.education.specialty}
              </p>
              <div className="mt-6 border-t border-dashed border-border-dashed pt-4">
                <p className="text-sm text-foreground">
                  {t.education.institution}
                </p>
                <p className="mt-1  text-xs text-muted">
                  {t.education.location}
                </p>
              </div>
            </article>

            <article className="border border-border bg-surface p-7 sm:p-8">
              <p className="inline-flex items-center gap-2  text-xs tracking-[0.06em] text-brand uppercase">
                <span className="h-2 w-2 bg-brand" />
                {t.education.languagesTitle}
              </p>
              <ul className="mt-5 divide-y divide-dashed divide-border-dashed">
                {t.education.languages.map((lang) => (
                  <li
                    key={lang}
                    className="py-3 text-sm font-medium text-foreground first:pt-0 last:pb-0"
                  >
                    {lang}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div data-edu-reveal className="lg:col-span-7">
            <p className="inline-flex items-center gap-2  text-xs tracking-[0.06em] text-foreground uppercase">
              <span className="h-2 w-2 bg-brand" />
              {t.education.certificationsTitle}
              <span className="text-muted">
                / (0{t.education.certifications.length})
              </span>
            </p>

            <ul className="mt-6 divide-y divide-dashed divide-border-dashed border-t border-b border-dashed border-border-dashed">
              {t.education.certifications.map((cert, idx) => (
                <li
                  key={cert.title}
                  className="grid grid-cols-[36px_1fr] items-baseline gap-3 py-5 transition-colors hover:bg-brand/[0.04] sm:grid-cols-[44px_1fr_auto] sm:gap-6"
                >
                  <span className=" text-xs text-brand">
                    0{idx + 1}
                  </span>
                  <span className="text-base font-normal tracking-[-0.015em] text-foreground">
                    {cert.title}
                  </span>
                  <span className="col-start-2 inline-flex w-fit items-center gap-2 border border-dashed border-border-dashed px-2.5 py-1  text-[11px] tracking-[0.04em] text-muted uppercase sm:col-start-auto">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
