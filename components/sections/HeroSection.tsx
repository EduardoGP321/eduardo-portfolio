"use client";

import { useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { siteConfig } from "@/config/site";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from("[data-hero-title]", {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        clearProps: "transform,opacity",
      }).from(
        "[data-hero-reveal]",
        {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        "-=0.5"
      );

      // Sutil paralaje editorial al hacer scroll hacia abajo
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: 44,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const hasSocialLinks =
    Boolean(siteConfig.social.github) || Boolean(siteConfig.social.linkedin);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-20 lg:py-28"
    >
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8"
      >
        <div className="max-w-3xl">

          <div className="mt-7 overflow-hidden">
            <h1
              data-hero-title
              className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
            >
              {t.hero.name}
            </h1>
          </div>

          <p
            data-hero-reveal
            className="mt-4 text-base font-medium tracking-tight text-accent sm:text-lg"
          >
            {t.hero.role}
          </p>

          <p
            data-hero-reveal
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {t.hero.description}
          </p>

          <div
            data-hero-reveal
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#proyectos"
              onClick={(e) => {
                e.preventDefault();
                lenis?.scrollTo("#proyectos", { offset: -72, duration: 1.15 });
              }}
              className="group inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent"
            >
              {t.hero.primaryCta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                lenis?.scrollTo("#contacto", { offset: -72, duration: 1.15 });
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
            >
              {t.hero.secondaryCta}
            </a>

            {hasSocialLinks ? (
              <div className="flex items-center gap-3 sm:ml-2">
                {siteConfig.social.github ? (
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2.5 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                {siteConfig.social.linkedin ? (
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2.5 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        <div
          data-hero-reveal
          className="mt-16 flex items-center gap-2 text-xs font-medium tracking-wider text-muted uppercase lg:mt-24"
        >
          <ArrowDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{t.hero.scrollHint}</span>
        </div>
      </div>
    </section>
  );
}
