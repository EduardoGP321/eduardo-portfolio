"use client";

import { useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from("[data-exp-row]", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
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
      className="border-b border-border bg-contrast py-24 text-white lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Encabezado sobre sección de alto contraste (#060C26, inspirada en Whale Mix /firm) */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#4F73FF]" />
              <p className=" text-xs font-medium tracking-[0.06em] text-white uppercase">
                {t.experience.eyebrow}
                <span className="ml-2 text-white/55">
                  / (0{t.experience.items.length})
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-[clamp(2.15rem,4.6vw,4.4rem)] leading-[1.04] font-normal tracking-[-0.025em] text-white">
              {t.experience.title}
            </h2>
          </div>
        </div>

        <div className="mt-14 divide-y divide-dashed divide-white/25 border-t border-b border-dashed border-white/25 lg:mt-20">
          {t.experience.items.map((item, index) => (
            <article
              key={item.company}
              data-exp-row
              className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className=" text-xs text-[#4F73FF]">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-3xl">
                    {item.company}
                  </h3>
                </div>

                {item.companyFull ? (
                  <p className="mt-2 pl-7 text-xs leading-relaxed text-white/60">
                    {item.companyFull}
                  </p>
                ) : null}

                <div className="mt-5 flex flex-wrap items-center gap-2 pl-7">
                  <span className="inline-flex items-center gap-2 border border-dashed border-white/35 px-3 py-1  text-[11px] tracking-[0.04em] text-white uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4F73FF]" />
                    {item.period}
                  </span>
                  <span className=" text-[11px] tracking-[0.04em] text-white/60 uppercase">
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="text-lg font-medium tracking-[-0.015em] text-[#7A96FF] sm:text-xl">
                  {item.role}
                </p>

                <ul className="mt-6 divide-y divide-dashed divide-white/15">
                  {item.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 py-3 text-sm leading-[1.55] text-white/80 first:pt-0 last:pb-0 sm:text-[0.95rem]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#4F73FF]"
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
