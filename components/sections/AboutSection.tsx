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
        y: 22,
        opacity: 0,
        duration: 0.7,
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

  const [leadParagraph, ...restParagraphs] = t.about.paragraphs;

  return (
    <section
      id="sobre-mi"
      ref={sectionRef}
      className="border-b border-border py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="01"
          eyebrow={t.about.eyebrow}
          title={t.about.title}
        />

        <div className="mt-14 border-t border-dashed border-border-dashed pt-12 lg:mt-20 lg:pt-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-7">
              {leadParagraph ? (
                <p
                  data-about-reveal
                  className="text-[clamp(1.25rem,2.1vw,1.85rem)] leading-[1.26] font-normal tracking-[-0.02em] text-foreground"
                >
                  {leadParagraph}
                </p>
              ) : null}

              <div data-about-reveal className="space-y-4 pt-2">
                {restParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-[1.5] tracking-[-0.015em] text-muted sm:text-[1.0625rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <dl
              data-about-reveal
              className="divide-y divide-dashed divide-border-dashed self-start border border-border bg-surface lg:col-span-5"
            >
              {t.about.highlights.map((item, idx) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[36px_1fr] items-baseline gap-3 p-5 transition-colors hover:bg-brand/[0.04] sm:p-6"
                >
                  <span className=" text-xs text-brand">
                    0{idx + 1}
                  </span>
                  <div>
                    <dt className=" text-[11px] tracking-[0.06em] text-muted uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-base font-medium tracking-[-0.015em] text-foreground">
                      {item.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
