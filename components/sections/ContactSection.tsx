"use client";

import { useRef } from "react";
import { Download, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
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
    <section
      id="contacto"
      ref={sectionRef}
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={t.contact.eyebrow}
                title={t.contact.title}
                subtitle={t.contact.subtitle}
              />

              <div
                data-contact-reveal
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href={siteConfig.cvUrl}
                  download="CV-Eduardo-Gomez-Palacios"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.contact.downloadCv}
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-5 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {t.contact.sendEmail}
                </a>
              </div>
            </div>

            <div
              data-contact-reveal
              className="space-y-5 border-t border-border pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background/70 text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className=" text-xs text-muted uppercase">
                    {t.contact.directEmailLabel}
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 inline-block text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background/70 text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className=" text-xs text-muted uppercase">
                    {t.contact.locationLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {siteConfig.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
