"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";
import { setSceneAccentColor } from "@/lib/three/accentColorStore";
import { cn } from "@/lib/utils";

interface GalleryTheme {
  hex: number;
  cardBorder: string;
  glow: string;
  badge: string;
  subtitle: string;
  title: string;
  icon: string;
  tag: string;
  accentBar: string;
}

const GALLERY_THEMES: readonly GalleryTheme[] = [
  {
    hex: 0x3b82f6,
    cardBorder: "hover:border-blue-500/50",
    glow: "from-blue-500/20 via-blue-500/5 to-transparent",
    badge:
      "group-hover:border-blue-500/40 group-hover:bg-blue-500/15 group-hover:text-blue-400",
    subtitle: "group-hover:text-blue-400",
    title: "group-hover:text-blue-400",
    icon: "group-hover:text-blue-400",
    tag: "group-hover:border-blue-500/35 group-hover:bg-blue-500/10 group-hover:text-blue-400",
    accentBar: "bg-blue-500",
  },
  {
    hex: 0x10b981,
    cardBorder: "hover:border-emerald-500/50",
    glow: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    badge:
      "group-hover:border-emerald-500/40 group-hover:bg-emerald-500/15 group-hover:text-emerald-400",
    subtitle: "group-hover:text-emerald-400",
    title: "group-hover:text-emerald-400",
    icon: "group-hover:text-emerald-400",
    tag: "group-hover:border-emerald-500/35 group-hover:bg-emerald-500/10 group-hover:text-emerald-400",
    accentBar: "bg-emerald-500",
  },
  {
    hex: 0xf59e0b,
    cardBorder: "hover:border-amber-500/50",
    glow: "from-amber-500/20 via-amber-500/5 to-transparent",
    badge:
      "group-hover:border-amber-500/40 group-hover:bg-amber-500/15 group-hover:text-amber-400",
    subtitle: "group-hover:text-amber-400",
    title: "group-hover:text-amber-400",
    icon: "group-hover:text-amber-400",
    tag: "group-hover:border-amber-500/35 group-hover:bg-amber-500/10 group-hover:text-amber-400",
    accentBar: "bg-amber-500",
  },
  {
    hex: 0x8b5cf6,
    cardBorder: "hover:border-violet-500/50",
    glow: "from-violet-500/20 via-violet-500/5 to-transparent",
    badge:
      "group-hover:border-violet-500/40 group-hover:bg-violet-500/15 group-hover:text-violet-400",
    subtitle: "group-hover:text-violet-400",
    title: "group-hover:text-violet-400",
    icon: "group-hover:text-violet-400",
    tag: "group-hover:border-violet-500/35 group-hover:bg-violet-500/10 group-hover:text-violet-400",
    accentBar: "bg-violet-500",
  },
  {
    hex: 0x06b6d4,
    cardBorder: "hover:border-cyan-500/50",
    glow: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    badge:
      "group-hover:border-cyan-500/40 group-hover:bg-cyan-500/15 group-hover:text-cyan-400",
    subtitle: "group-hover:text-cyan-400",
    title: "group-hover:text-cyan-400",
    icon: "group-hover:text-cyan-400",
    tag: "group-hover:border-cyan-500/35 group-hover:bg-cyan-500/10 group-hover:text-cyan-400",
    accentBar: "bg-cyan-500",
  },
  {
    hex: 0xf43f5e,
    cardBorder: "hover:border-rose-500/50",
    glow: "from-rose-500/20 via-rose-500/5 to-transparent",
    badge:
      "group-hover:border-rose-500/40 group-hover:bg-rose-500/15 group-hover:text-rose-400",
    subtitle: "group-hover:text-rose-400",
    title: "group-hover:text-rose-400",
    icon: "group-hover:text-rose-400",
    tag: "group-hover:border-rose-500/35 group-hover:bg-rose-500/10 group-hover:text-rose-400",
    accentBar: "bg-rose-500",
  },
  {
    hex: 0x6366f1,
    cardBorder: "hover:border-indigo-500/50",
    glow: "from-indigo-500/20 via-indigo-500/5 to-transparent",
    badge:
      "group-hover:border-indigo-500/40 group-hover:bg-indigo-500/15 group-hover:text-indigo-400",
    subtitle: "group-hover:text-indigo-400",
    title: "group-hover:text-indigo-400",
    icon: "group-hover:text-indigo-400",
    tag: "group-hover:border-indigo-500/35 group-hover:bg-indigo-500/10 group-hover:text-indigo-400",
    accentBar: "bg-indigo-500",
  },
];

// Velocidad positiva: desplazamiento continuo lento de izquierda a derecha (px/s)
const AUTO_SCROLL_SPEED = 42;

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const currentSpeedRef = useRef(AUTO_SCROLL_SPEED);
  const velocityRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const startXRef = useRef(0);
  const lastXRef = useRef(0);

  const { t, locale } = useLanguage();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from("[data-projects-header]", {
        y: 22,
        opacity: 0,
        duration: 0.7,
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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const half = track.scrollWidth / 2;
      loopWidthRef.current = half;
      if (half > 0) {
        if (offsetRef.current === 0) {
          offsetRef.current = -half / 2;
        } else {
          offsetRef.current = gsap.utils.wrap(-half, 0, offsetRef.current);
        }
        gsap.set(track, { x: offsetRef.current });
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);

    const tick = (_time: number, deltaMs: number) => {
      const loopWidth = loopWidthRef.current;
      if (loopWidth <= 0) return;

      const dt = Math.min(deltaMs / 1000, 0.05);
      const shouldPause =
        reducedMotion || isHoveredRef.current || isDraggingRef.current;
      const targetSpeed = shouldPause ? 0 : AUTO_SCROLL_SPEED;

      currentSpeedRef.current +=
        (targetSpeed - currentSpeedRef.current) * (1 - Math.exp(-6 * dt));

      if (!isDraggingRef.current) {
        offsetRef.current += currentSpeedRef.current * dt + velocityRef.current * dt;
        velocityRef.current *= Math.exp(-5 * dt);
        if (Math.abs(velocityRef.current) < 0.5) {
          velocityRef.current = 0;
        }
        offsetRef.current = gsap.utils.wrap(-loopWidth, 0, offsetRef.current);
        gsap.set(track, { x: offsetRef.current });
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      observer.disconnect();
    };
  }, [reducedMotion, locale]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if ((event.target as HTMLElement | null)?.closest("a, button")) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    startXRef.current = event.clientX;
    lastXRef.current = event.clientX;
    velocityRef.current = 0;
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const loopWidth = loopWidthRef.current;
    if (loopWidth <= 0) return;

    const dx = event.clientX - lastXRef.current;
    lastXRef.current = event.clientX;

    if (!dragMovedRef.current && Math.abs(event.clientX - startXRef.current) > 6) {
      dragMovedRef.current = true;
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }

    offsetRef.current = gsap.utils.wrap(-loopWidth, 0, offsetRef.current + dx);
    velocityRef.current = dx * 24;
    gsap.set(trackRef.current, { x: offsetRef.current });
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    isDraggingRef.current = false;
  };

  const nudgeCarousel = (direction: -1 | 1) => {
    const loopWidth = loopWidthRef.current;
    if (loopWidth <= 0 || !trackRef.current) return;

    const step = window.innerWidth < 640 ? 310 : 420;
    const state = { x: offsetRef.current };

    gsap.to(state, {
      x: offsetRef.current + direction * step,
      duration: 0.65,
      ease: "power3.out",
      onUpdate: () => {
        offsetRef.current = gsap.utils.wrap(-loopWidth, 0, state.x);
        if (trackRef.current) {
          gsap.set(trackRef.current, { x: offsetRef.current });
        }
      },
    });
  };

  const duplicatedProjects = [...t.projects.items, ...t.projects.items];

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="overflow-hidden border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          data-projects-header
          className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <SectionHeading
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            subtitle={t.projects.subtitle}
          />

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => nudgeCarousel(-1)}
              aria-label="Anterior proyecto"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => nudgeCarousel(1)}
              aria-label="Siguiente proyecto"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        className="relative mt-14"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          setSceneAccentColor(null);
        }}
      >
        {/* Difuminado sutil en bordes laterales */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-16 bg-gradient-to-r from-background to-transparent sm:block lg:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-16 bg-gradient-to-l from-background to-transparent sm:block lg:w-28"
        />

        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClickCapture={(e) => {
            if (dragMovedRef.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          className="flex w-max cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          {duplicatedProjects.map((project, copyIndex) => {
            const originalIndex = copyIndex % t.projects.items.length;
            const palette = GALLERY_THEMES[originalIndex % GALLERY_THEMES.length];

            return (
              <div
                key={`${project.id}-${copyIndex}`}
                className="w-[82vw] shrink-0 pr-5 sm:w-[400px] md:w-[430px] lg:w-[460px] lg:pr-6"
              >
                <article
                  onMouseEnter={() => setSceneAccentColor(palette.hex)}
                  onMouseLeave={() => setSceneAccentColor(null)}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7",
                    palette.cardBorder
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 right-0 left-0 z-20 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100",
                      palette.accentBar
                    )}
                  />

                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 z-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                      palette.glow
                    )}
                  />

                  <div className="relative z-10 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <p
                        className={cn(
                          "font-mono text-xs text-muted transition-colors duration-300",
                          palette.subtitle
                        )}
                      >
                        {project.subtitle}
                      </p>

                      <span
                        className={cn(
                          "rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] font-medium text-muted transition-colors duration-300",
                          palette.badge
                        )}
                      >
                        {String(originalIndex + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3
                      className={cn(
                        "mt-4 text-xl font-semibold tracking-tight text-foreground transition-colors duration-300",
                        palette.title
                      )}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className={cn(
                            "rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-300",
                            palette.tag
                          )}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {project.url ? (
                      <div className="mt-6 border-t border-border pt-4">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors",
                            palette.subtitle
                          )}
                        >
                          {t.projects.viewProject}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
