"use client";

import { useRef } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { RollText } from "@/components/ui/RollText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from("[data-contact-reveal]", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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
    <section id="contacto" ref={sectionRef} className="py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="06"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div
          data-contact-reveal
          className="mt-14 grid gap-10 border-t border-dashed border-border-dashed pt-12 lg:mt-20 lg:grid-cols-12 lg:items-center lg:pt-16"
        >
          <div className="flex flex-wrap items-stretch gap-3 lg:col-span-7">
            <a
              href={siteConfig.cvUrl}
              download="CV-Eduardo-Gomez-Palacios"
              className="group flex min-w-[225px] items-center justify-between gap-6 bg-brand px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-accent"
            >
              <span className="inline-flex items-center gap-2.5">
                <Download className="h-4 w-4" aria-hidden="true" />
                <RollText>{t.contact.downloadCv}</RollText>
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="group flex min-w-[215px] items-center justify-between gap-6 border border-border-strong bg-contrast px-6 py-4 text-sm font-medium text-white transition-colors hover:border-brand hover:bg-brand dark:bg-surface dark:text-foreground dark:hover:bg-brand dark:hover:text-white"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <RollText>{t.contact.sendEmail}</RollText>
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <dl className="divide-y divide-dashed divide-border-dashed border border-border bg-surface lg:col-span-5">
            <div className="p-5 sm:p-6">
              <dt className=" text-[11px] tracking-[0.06em] text-muted uppercase">
                01 / {t.contact.directEmailLabel}
              </dt>
              <dd className="mt-1.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm font-medium text-foreground transition-colors hover:text-brand sm:text-base"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>

            <div className="p-5 sm:p-6">
              <dt className=" text-[11px] tracking-[0.06em] text-muted uppercase">
                02 / {t.contact.locationLabel}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-foreground sm:text-base">
                {siteConfig.location}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
