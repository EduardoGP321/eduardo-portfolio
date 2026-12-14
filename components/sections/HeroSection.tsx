"use client";

import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { RollText } from "@/components/ui/RollText";
import { siteConfig } from "@/config/site";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from("[data-hero-meta]", {
        opacity: 0,
        y: 10,
        duration: 0.55,
        stagger: 0.08,
        clearProps: "transform,opacity",
      })
        .from(
          "[data-hero-line]",
          {
            yPercent: 115,
            duration: 0.85,
            stagger: 0.09,
            clearProps: "transform",
          },
          "-=0.35"
        )
        .from(
          "[data-hero-reveal]",
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const hasSocialLinks =
    Boolean(siteConfig.social.github) || Boolean(siteConfig.social.linkedin);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden border-b border-border py-10 sm:py-14 lg:py-16"
    >
      {/* Matriz de puntos arquitectónica en CSS puro (0 costo JS/WebGL) */}
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_75%_70%_at_65%_38%,#000_25%,transparent_100%)]"
      />

      {/* Franja superior de metadatos técnicos */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 lg:px-10">
        <div
          data-hero-meta
          className="inline-flex items-center gap-2.5  text-xs tracking-[0.06em] text-foreground uppercase"
        >
          <span aria-hidden="true" className="h-2 w-2 bg-brand" />
          <span>LARAVEL · PHP · REACT · MYSQL</span>
        </div>

        <div
          data-hero-meta
          className="inline-flex items-center gap-2.5  text-xs tracking-[0.06em] text-muted uppercase"
        >
          <span aria-hidden="true" className="h-2 w-2 bg-brand" />
          <span>{siteConfig.location}</span>
        </div>
      </div>

      {/* Bloque tipográfico monumental */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <h1 className="text-[clamp(2.85rem,7.2vw,6.8rem)] leading-[0.98] font-normal tracking-[-0.035em] text-foreground">
          <span className="block overflow-clip pb-1">
            <span data-hero-line className="block">
              Eduardo
            </span>
          </span>
          <span className="block overflow-clip pb-2">
            <span data-hero-line className="block">
              Gómez Palacios.
            </span>
          </span>
        </h1>

        <div className="mt-4 overflow-clip">
          <p
            data-hero-line
            className="text-[clamp(1.25rem,2.4vw,2.15rem)] leading-[1.15] font-normal tracking-[-0.02em] text-foreground/55"
          >
            {t.hero.role}
          </p>
        </div>
      </div>

      {/* Fila inferior suiza: indicador de esfera wireframe + descripción y bloques CTA */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 border-t border-dashed border-border-dashed pt-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <button
              type="button"
              data-hero-reveal
              onClick={() =>
                lenis?.scrollTo("#sobre-mi", { offset: -72, duration: 1.1 })
              }
              className="group inline-flex cursor-pointer items-center gap-3.5 text-left"
            >
              {/* Esfera wireframe SVG ligera inspirada en Whale Mix /firm */}
              <span className="flex h-11 w-11 items-center justify-center border border-border bg-surface text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  className="animate-spin-slow h-5 w-5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="4.2" ry="9" />
                  <path d="M3.4 9h17.2M3.4 15h17.2" />
                </svg>
              </span>
              <span className=" text-xs tracking-[0.06em] text-muted uppercase transition-colors group-hover:text-foreground">
                {t.hero.scrollHint}
              </span>
            </button>
          </div>

          <div className="lg:col-span-8">
            <p
              data-hero-reveal
              className="max-w-2xl text-[clamp(1.05rem,1.55vw,1.3rem)] leading-[1.38] font-normal tracking-[-0.015em] text-foreground/90"
            >
              {t.hero.description}
            </p>

            <div
              data-hero-reveal
              className="mt-8 flex flex-wrap items-stretch gap-3"
            >
              <a
                href="#proyectos"
                onClick={(e) => {
                  e.preventDefault();
                  lenis?.scrollTo("#proyectos", { offset: -72, duration: 1.1 });
                }}
                className="group flex min-w-[205px] items-center justify-between gap-6 bg-brand px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                <RollText>{t.hero.primaryCta}</RollText>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  lenis?.scrollTo("#contacto", { offset: -72, duration: 1.1 });
                }}
                className="group flex min-w-[195px] items-center justify-between gap-6 border border-border-strong bg-contrast px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-brand hover:border-brand dark:bg-surface dark:text-foreground dark:hover:bg-brand dark:hover:text-white"
              >
                <RollText>{t.hero.secondaryCta}</RollText>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              {hasSocialLinks ? (
                <div className="flex items-stretch gap-3">
                  {siteConfig.social.github ? (
                    <a
                      href={siteConfig.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-border bg-surface px-4 py-4  text-xs tracking-[0.05em] text-foreground uppercase transition-colors hover:border-brand hover:text-brand"
                    >
                      <RollText>GitHub</RollText>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {siteConfig.social.linkedin ? (
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-border bg-surface px-4 py-4  text-xs tracking-[0.05em] text-foreground uppercase transition-colors hover:border-brand hover:text-brand"
                    >
                      <RollText>LinkedIn</RollText>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
