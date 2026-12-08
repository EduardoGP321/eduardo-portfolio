"use client";

import { useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { siteConfig } from "@/config/site";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { locale, t, toggleLocale } = useLanguage();
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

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
    lenis?.scrollTo(href, { offset: -72, duration: 1.15 });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md transition-colors duration-250">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8"
      >
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate("#inicio");
          }}
          className=" text-base font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
        >
          {siteConfig.shortName}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className="relative py-1 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.nav.toggleLanguage}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface px-2.5  text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            {locale === "es" ? "ES" : "EN"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? t.nav.toggleThemeLight : t.nav.toggleThemeDark
            }
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-accent/50 hover:text-accent"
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
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-accent/50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Indicador sutil de progreso de scroll con espectro Apple */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#0E7490] via-[#FACC15] via-[#F43F5E] to-[#38BDF8]"
      />

      {mobileOpen ? (
        <div className="border-t border-border bg-background/95 px-6 py-4 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className="block py-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
