"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { RollText } from "@/components/ui/RollText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

const AUTO_SCROLL_SPEED = 40;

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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const setX = gsap.quickSetter(track, "x", "px");

    const measure = () => {
      const half = track.scrollWidth / 2;
      loopWidthRef.current = half;
      if (half > 0) {
        if (offsetRef.current === 0) {
          offsetRef.current = -half / 2;
        } else {
          offsetRef.current = gsap.utils.wrap(-half, 0, offsetRef.current);
        }
        setX(offsetRef.current);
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
        if (
          Math.abs(currentSpeedRef.current) < 0.05 &&
          Math.abs(velocityRef.current) < 0.05
        ) {
          return;
        }
        offsetRef.current +=
          currentSpeedRef.current * dt + velocityRef.current * dt;
        velocityRef.current *= Math.exp(-5 * dt);
        if (Math.abs(velocityRef.current) < 0.5) {
          velocityRef.current = 0;
        }
        offsetRef.current = gsap.utils.wrap(-loopWidth, 0, offsetRef.current);
        setX(offsetRef.current);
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

    if (
      !dragMovedRef.current &&
      Math.abs(event.clientX - startXRef.current) > 6
    ) {
      dragMovedRef.current = true;
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }

    offsetRef.current = gsap.utils.wrap(-loopWidth, 0, offsetRef.current + dx);
    velocityRef.current = dx * 22;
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

    const step = window.innerWidth < 640 ? 320 : 440;
    const state = { x: offsetRef.current };

    gsap.to(state, {
      x: offsetRef.current + direction * step,
      duration: 0.6,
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
      className="overflow-hidden border-b border-border py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="flex-1">
            <SectionHeading
              index={`0${t.projects.items.length}`}
              eyebrow={t.projects.eyebrow}
              title={t.projects.title}
              subtitle={t.projects.subtitle}
            />
          </div>

          <div className="flex items-center self-start border border-border bg-surface sm:self-auto">
            <button
              type="button"
              onClick={() => nudgeCarousel(-1)}
              aria-label="Anterior proyecto"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border-r border-dashed border-border-dashed text-foreground transition-colors hover:bg-brand hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => nudgeCarousel(1)}
              aria-label="Siguiente proyecto"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-foreground transition-colors hover:bg-brand hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        className="relative mt-14 border-t border-b border-dashed border-border-dashed bg-surface/40 lg:mt-20"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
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
          className="flex w-max cursor-grab touch-pan-y select-none will-change-transform active:cursor-grabbing"
        >
          {duplicatedProjects.map((project, copyIndex) => {
            const originalIndex = copyIndex % t.projects.items.length;

            return (
              <div
                key={`${project.id}-${copyIndex}`}
                className="w-[85vw] shrink-0 border-r border-dashed border-border-dashed sm:w-[400px] md:w-[430px] lg:w-[460px]"
              >
                <article className="group relative flex h-full flex-col justify-between bg-surface p-7 transition-colors duration-250 hover:bg-brand hover:text-white sm:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-dashed border-border-dashed pb-4 transition-colors group-hover:border-white/30">
                      <span className="inline-flex items-center gap-2  text-xs tracking-[0.05em] text-muted uppercase transition-colors group-hover:text-white/85">
                        <span className="h-2 w-2 bg-brand transition-colors group-hover:bg-white" />
                        {project.subtitle}
                      </span>

                      <span className=" text-xs text-muted transition-colors group-hover:text-white/75">
                        ({String(originalIndex + 1).padStart(2, "0")})
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl leading-[1.15] font-normal tracking-[-0.02em] text-foreground transition-colors group-hover:text-white sm:text-[1.65rem]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-[1.55] text-muted transition-colors group-hover:text-white/85">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-dashed border-border-dashed px-2.5 py-1  text-[11px] tracking-[0.03em] text-muted uppercase transition-colors group-hover:border-white/35 group-hover:text-white"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {project.url ? (
                      <div className="mt-6 border-t border-dashed border-border-dashed pt-4 transition-colors group-hover:border-white/30">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2  text-xs font-medium tracking-[0.05em] text-brand uppercase transition-colors group-hover:text-white"
                        >
                          <RollText>{t.projects.viewProject}</RollText>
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
