"use client";

import { useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function StackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from("[data-stack-group]", {
        y: 20,
        opacity: 0,
        duration: 0.6,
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
      id="stack"
      ref={sectionRef}
      className="border-b border-border py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow={t.stack.eyebrow}
          title={t.stack.title}
        />

        <div className="mt-14 divide-y divide-dashed divide-border-dashed border-t border-b border-dashed border-border-dashed lg:mt-20">
          {t.stack.groups.map((group, idx) => (
            <div
              key={group.id}
              data-stack-group
              className="grid gap-6 py-8 lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-10"
            >
              <div className="flex items-baseline gap-3 lg:col-span-4 lg:pt-2">
                <span className=" text-xs text-brand">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-xl font-normal tracking-[-0.02em] text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-1  text-[11px] tracking-[0.05em] text-muted uppercase">
                    ({String(group.items.length).padStart(2, "0")}) ITEMS
                  </p>
                </div>
              </div>

              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="group flex items-center gap-3.5 border border-border bg-surface p-3.5 transition-colors duration-200 hover:border-brand"
                  >
                    <TechIcon name={tech} />
                    <span className="text-sm font-medium tracking-[-0.01em] text-foreground">
                      {tech}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
