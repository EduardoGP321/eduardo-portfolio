"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { RollText } from "@/components/ui/RollText";
import { siteConfig } from "@/config/site";
import { useLenis } from "@/hooks/useLenis";

export function Footer() {
  const { t } = useLanguage();
  const lenis = useLenis();
  const year = 2026;

  const footerLinks = [
    { href: "#inicio", label: t.nav.home },
    { href: "#sobre-mi", label: t.nav.about },
    { href: "#experiencia", label: t.nav.experience },
    { href: "#proyectos", label: t.nav.projects },
    { href: "#contacto", label: t.nav.contact },
  ] as const;

  return (
    <footer className="bg-[#1E3FD8] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 lg:px-10 lg:pt-24">
        <div className="grid gap-12 border-b border-dashed border-white/30 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="inline-flex items-center gap-2  text-xs tracking-[0.06em] text-white/75 uppercase">
              <span className="h-2 w-2 bg-white" />
              {siteConfig.location}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-6 inline-flex items-center gap-2 border-b border-white/40 pb-1  text-xs tracking-[0.04em] text-white uppercase transition-colors hover:border-white"
            >
              <span>{siteConfig.email}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="md:col-span-4">
            <p className=" text-xs tracking-[0.06em] text-white/65 uppercase">
              INDEX
            </p>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link, idx) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      lenis?.scrollTo(link.href, { offset: -72, duration: 1.1 });
                    }}
                    className="group inline-flex items-center gap-3 text-lg font-normal tracking-[-0.015em] text-white"
                  >
                    <span className=" text-xs text-white/55">
                      0{idx + 1}
                    </span>
                    <RollText>{link.label}</RollText>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end md:text-right">
            <div>
              <p className=" text-xs tracking-[0.06em] text-white/65 uppercase">
                STATUS
              </p>
              <p className="mt-3 text-sm text-white/90">{t.hero.badge}</p>
            </div>

            <p className=" text-xs text-white/65">
              © {year} {siteConfig.shortName}. {t.footer.rights}
            </p>
          </div>
        </div>

        {/* Wordmark editorial monumental inspirado en Whale Mix */}
        <div className="pt-10 sm:pt-14">
          <p
            aria-hidden="true"
            className="select-none text-[clamp(2.85rem,11.8vw,11.5rem)] leading-[0.88] font-normal tracking-[-0.035em] text-white"
          >
            Eduardo Gómez
          </p>
        </div>
      </div>
    </footer>
  );
}
