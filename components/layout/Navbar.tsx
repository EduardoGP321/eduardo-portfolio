"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { RollText } from "@/components/ui/RollText";
import { siteConfig } from "@/config/site";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const progressRef = useRef<HTMLDivElement>(null);

  const { theme, toggleTheme } = useTheme();
  const { locale, t, toggleLocale } = useLanguage();
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        if (!mobileOpen && currentY > 140 && currentY > lastScrollYRef.current + 6) {
          setHidden(true);
        } else if (currentY < lastScrollYRef.current - 6 || currentY <= 80) {
          setHidden(false);
        }
        lastScrollYRef.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useGSAP(
    () => {
      if (reducedMotion || !progressRef.current) return;

      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        }
      );
    },
    { dependencies: [reducedMotion] }
  );

  const navLinks = [
    { href: "#inicio", label: t.nav.home },
    { href: "#sobre-mi", label: t.nav.about },
    { href: "#experiencia", label: t.nav.experience },
    { href: "#proyectos", label: t.nav.projects },
    { href: "#contacto", label: t.nav.contact },
  ] as const;

  const handleNavigate = (href: string) => {
    setMobileOpen(false);
    lenis?.scrollTo(href, { offset: -72, duration: 1.1 });
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border bg-surface/95 backdrop-blur-md transition-transform duration-350 ease-out will-change-transform",
        hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-stretch justify-between px-4 sm:px-6 lg:px-10"
      >
        {/* Identidad arquitectónica */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate("#inicio");
          }}
          className="group flex items-center gap-3 pr-5"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 bg-brand transition-transform duration-250 group-hover:scale-125"
          />
          <div className="flex flex-col leading-none">
            <span className=" text-xs font-medium tracking-[0.06em] text-foreground uppercase">
              {siteConfig.shortName} — PORTFOLIO
            </span>
            <span className="mt-1  text-[10px] tracking-[0.06em] text-muted uppercase">
              SYSTEMS &amp; FULL STACK
            </span>
          </div>
        </a>

        {/* Navegación numerada con giro vertical de texto */}
        <ul className="hidden items-stretch border-l border-dashed border-border-dashed lg:flex">
          {navLinks.map((item) => (
            <li
              key={item.href}
              className="flex items-center border-r border-dashed border-border-dashed"
            >
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className="group flex h-full items-center gap-2 px-4 text-xs font-medium text-foreground transition-colors hover:bg-brand/5"
              >
                <RollText className=" tracking-[0.04em] uppercase">
                  {item.label}
                </RollText>
              </a>
            </li>
          ))}
        </ul>

        {/* Controles de idioma, tema y menú móvil */}
        <div className="flex items-stretch">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.nav.toggleLanguage}
            className="inline-flex cursor-pointer items-center justify-center border-l border-dashed border-border-dashed px-3.5  text-xs font-medium text-foreground uppercase transition-colors hover:bg-brand hover:text-white"
          >
            {locale === "es" ? "ES" : "EN"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? t.nav.toggleThemeLight : t.nav.toggleThemeDark
            }
            className="inline-flex w-12 cursor-pointer items-center justify-center border-l border-dashed border-border-dashed text-foreground transition-colors hover:bg-brand hover:text-white"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex w-12 cursor-pointer flex-col items-center justify-center gap-1.5 border-l border-dashed border-border-dashed text-foreground transition-colors hover:bg-brand hover:text-white lg:hidden"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-[1.5px] w-5 bg-current transition-transform duration-300",
                mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "h-[1.5px] w-5 bg-current transition-transform duration-300",
                mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              )}
            />
          </button>
        </div>
      </nav>

      {/* Indicador de progreso de scroll en azul cobalto */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left scale-x-0 bg-brand"
      />

      {/* Panel desplegable móvil con estética editorial suiza */}
      <div
        className={cn(
          "overflow-hidden border-t border-border bg-surface transition-[max-height,opacity] duration-350 ease-out lg:hidden",
          mobileOpen ? "max-h-[440px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="divide-y divide-dashed divide-border-dashed">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className="grid grid-cols-[44px_1fr_auto] items-center px-6 py-4 text-sm font-medium text-foreground transition-colors hover:bg-brand/5"
              >
                <span className=" text-xs tracking-[0.05em] uppercase">
                  {item.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={siteConfig.cvUrl}
          download="CV-Eduardo-Gomez-Palacios"
          onClick={() => setMobileOpen(false)}
          className="grid grid-cols-[44px_1fr_auto] items-center bg-brand px-6 py-4 text-white transition-colors hover:bg-accent"
        >
          <span className=" text-xs text-white/75">06</span>
          <span className=" text-xs font-medium tracking-[0.05em] uppercase">
            {t.contact.downloadCv}
          </span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
