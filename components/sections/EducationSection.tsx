"use client";

import { useRef } from "react";
import { Award, GraduationCap, Languages } from "lucide-react";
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

      gsap.from("[data-edu-card]", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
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
      id="educacion"
      ref={sectionRef}
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.education.eyebrow}
          title={t.education.title}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <article
              data-edu-card
              className="rounded-2xl border border-border bg-surface p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 text-accent">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <span className=" text-xs tracking-wider uppercase">
                  {t.education.eyebrow}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {t.education.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">
                {t.education.specialty}
              </p>
              <p className="mt-3 text-sm text-muted">{t.education.institution}</p>
              <p className="mt-1 text-xs text-muted/80">
                {t.education.location}
              </p>
            </article>

            <article
              data-edu-card
              className="rounded-2xl border border-border bg-surface p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 text-accent">
                <Languages className="h-5 w-5" aria-hidden="true" />
                <h3 className=" text-xs tracking-wider uppercase">
                  {t.education.languagesTitle}
                </h3>
              </div>
              <ul className="mt-4 space-y-2">
                {t.education.languages.map((lang) => (
                  <li key={lang} className="text-sm text-foreground">
                    {lang}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article
            data-edu-card
            className="rounded-2xl border border-border bg-surface p-6 sm:p-7 lg:col-span-7"
          >
            <div className="flex items-center gap-3 text-accent">
              <Award className="h-5 w-5" aria-hidden="true" />
              <h3 className=" text-xs tracking-wider uppercase">
                {t.education.certificationsTitle}
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-border">
              {t.education.certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col justify-between gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <span className="text-sm font-medium text-foreground">
                    {cert.title}
                  </span>
                  <span className=" text-xs text-muted">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
