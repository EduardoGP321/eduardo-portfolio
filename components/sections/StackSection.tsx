"use client";

import { useRef } from "react";
import {
  Database,
  Layout,
  Server,
  Shield,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { StackGroup } from "@/i18n/types";
import { gsap, useGSAP } from "@/lib/gsap";

const groupIcons: Record<StackGroup["id"], LucideIcon> = {
  backend: Server,
  frontend: Layout,
  database: Database,
  infrastructure: Shield,
  tools: Wrench,
};

export function StackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from("[data-stack-group]", {
        y: 22,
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
      id="stack"
      ref={sectionRef}
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading eyebrow={t.stack.eyebrow} title={t.stack.title} />

        <div className="mt-14 space-y-10">
          {t.stack.groups.map((group) => {
            const GroupIcon = groupIcons[group.id];
            return (
              <div
                key={group.id}
                data-stack-group
                className="grid gap-5 border-b border-border pb-10 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-8"
              >
                <div className="flex items-center gap-3 self-start lg:col-span-4 lg:pt-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                    <GroupIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      {group.title}
                    </h3>
                    <p className=" text-xs text-muted">
                      {String(group.items.length).padStart(2, "0")}
                    </p>
                  </div>
                </div>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="group flex items-center gap-3.5 rounded-xl border border-border bg-surface p-3.5 transition-all duration-250 hover:-translate-y-0.5 hover:border-foreground/20"
                    >
                      <TechIcon name={tech} />
                      <span className="text-sm font-medium text-foreground">
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
