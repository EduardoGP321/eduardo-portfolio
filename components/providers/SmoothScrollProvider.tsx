"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { siteConfig } from "@/config/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: Parameters<Lenis["scrollTo"]>[1]
  ) => void;
  start: () => void;
  stop: () => void;
  getInstance: () => Lenis | null;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useLenisInstance() {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Proveedor global de scroll suave con Lenis sincronizado con GSAP y ScrollTrigger.
 * Respeta prefers-reduced-motion desactivando el suavizado cuando el usuario lo solicita.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const isLowEndOrTouch =
      reducedMotion ||
      window.matchMedia("(pointer: coarse)").matches ||
      (typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2);

    if (isLowEndOrTouch) {
      lenisRef.current = null;
      return;
    }

    const instance = new Lenis({
      duration: siteConfig.lenis.duration,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: siteConfig.lenis.smoothWheel,
      wheelMultiplier: siteConfig.lenis.wheelMultiplier,
      touchMultiplier: siteConfig.lenis.touchMultiplier,
    });

    lenisRef.current = instance;

    instance.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      instance.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollTo: (target, options) => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, options);
          return;
        }
        if (typeof target === "string") {
          const el = document.querySelector(target);
          el?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        } else if (target instanceof HTMLElement) {
          target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        } else if (typeof target === "number") {
          window.scrollTo({ top: target, behavior: reducedMotion ? "auto" : "smooth" });
        }
      },
      start: () => lenisRef.current?.start(),
      stop: () => lenisRef.current?.stop(),
      getInstance: () => lenisRef.current,
    }),
    [reducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
