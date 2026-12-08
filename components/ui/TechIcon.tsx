import {
  Braces,
  Database,
  GitBranch,
  Globe,
  MapPin,
  Network,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TechMeta {
  hoverClass: string;
  renderIcon: (className: string) => React.ReactNode;
}

const TECH_META: Record<string, TechMeta> = {
  PHP: {
    hoverClass: "group-hover:border-indigo-400/50 group-hover:text-indigo-400",
    renderIcon: (className) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10" ry="6.5" />
        <path d="M6.5 14.5v-5h2a1.5 1.5 0 0 1 0 3h-2" />
        <path d="M11.5 9.5v5M14.5 9.5v5M11.5 12h3" />
        <path d="M17 14.5v-5h1.5a1.5 1.5 0 0 1 0 3H17" />
      </svg>
    ),
  },
  Laravel: {
    hoverClass: "group-hover:border-rose-400/50 group-hover:text-rose-400",
    renderIcon: (className) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M4 6.5 8 4.5l4 2v7l4-2 4 2v4l-8 4-8-4v-11Z" />
        <path d="M4 6.5 8 8.5l4-2M8 8.5v7l4 2M12 13.5l4 2 4-2" />
      </svg>
    ),
  },
  Livewire: {
    hoverClass: "group-hover:border-pink-400/50 group-hover:text-pink-400",
    renderIcon: (className) => <Zap className={className} aria-hidden="true" />,
  },
  React: {
    hoverClass: "group-hover:border-cyan-400/50 group-hover:text-cyan-400",
    renderIcon: (className) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  JavaScript: {
    hoverClass: "group-hover:border-amber-400/50 group-hover:text-amber-400",
    renderIcon: (className) => <Braces className={className} aria-hidden="true" />,
  },
  "Tailwind CSS": {
    hoverClass: "group-hover:border-sky-400/50 group-hover:text-sky-400",
    renderIcon: (className) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M4 10c1.5-3 3.5-4.5 6-4.5 3.5 0 4 2.5 6 3 1.8.4 3.2-.2 4-1.5-1.5 3-3.5 4.5-6 4.5-3.5 0-4-2.5-6-3-1.8-.4-3.2.2-4 1.5Z" />
        <path d="M4 17c1.5-3 3.5-4.5 6-4.5 3.5 0 4 2.5 6 3 1.8.4 3.2-.2 4-1.5-1.5 3-3.5 4.5-6 4.5-3.5 0-4-2.5-6-3-1.8-.4-3.2.2-4 1.5Z" />
      </svg>
    ),
  },
  GSAP: {
    hoverClass: "group-hover:border-emerald-400/50 group-hover:text-emerald-400",
    renderIcon: (className) => <Sparkles className={className} aria-hidden="true" />,
  },
  MySQL: {
    hoverClass: "group-hover:border-blue-400/50 group-hover:text-blue-400",
    renderIcon: (className) => <Database className={className} aria-hidden="true" />,
  },
  Linux: {
    hoverClass: "group-hover:border-amber-400/50 group-hover:text-amber-400",
    renderIcon: (className) => <Terminal className={className} aria-hidden="true" />,
  },
  Ubuntu: {
    hoverClass: "group-hover:border-orange-400/50 group-hover:text-orange-400",
    renderIcon: (className) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="6.5" />
        <circle cx="12" cy="4" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="5.2" cy="16" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="18.8" cy="16" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  "Windows Server": {
    hoverClass: "group-hover:border-sky-400/50 group-hover:text-sky-400",
    renderIcon: (className) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M4 5.5 11 4.5v6.5H4V5.5Z" />
        <path d="M13 4.2 20 3.2V11h-7V4.2Z" />
        <path d="M4 13h7v6.5L4 18.5V13Z" />
        <path d="M13 13h7v7.8l-7-1V13Z" />
      </svg>
    ),
  },
  IIS: {
    hoverClass: "group-hover:border-blue-400/50 group-hover:text-blue-400",
    renderIcon: (className) => <ServerCog className={className} aria-hidden="true" />,
  },
  "Active Directory": {
    hoverClass: "group-hover:border-indigo-400/50 group-hover:text-indigo-400",
    renderIcon: (className) => <Network className={className} aria-hidden="true" />,
  },
  Fortinet: {
    hoverClass: "group-hover:border-red-400/50 group-hover:text-red-400",
    renderIcon: (className) => <ShieldCheck className={className} aria-hidden="true" />,
  },
  "REST APIs": {
    hoverClass: "group-hover:border-teal-400/50 group-hover:text-teal-400",
    renderIcon: (className) => <Globe className={className} aria-hidden="true" />,
  },
  "Google Maps API": {
    hoverClass: "group-hover:border-emerald-400/50 group-hover:text-emerald-400",
    renderIcon: (className) => <MapPin className={className} aria-hidden="true" />,
  },
  WordPress: {
    hoverClass: "group-hover:border-sky-400/50 group-hover:text-sky-400",
    renderIcon: (className) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="m6.8 9 3 8.2 2.4-6.2 2.4 6.2L17.4 9" />
      </svg>
    ),
  },
  Git: {
    hoverClass: "group-hover:border-orange-400/50 group-hover:text-orange-400",
    renderIcon: (className) => <GitBranch className={className} aria-hidden="true" />,
  },
};

export function TechIcon({ name }: { name: string }) {
  const meta = TECH_META[name];
  const hoverClass =
    meta?.hoverClass ?? "group-hover:border-accent/50 group-hover:text-accent";

  return (
    <div
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background/70 text-muted transition-all duration-250 group-hover:scale-105",
        hoverClass
      )}
    >
      {meta ? (
        meta.renderIcon("h-5 w-5")
      ) : (
        <Globe className="h-5 w-5" aria-hidden="true" />
      )}
    </div>
  );
}
