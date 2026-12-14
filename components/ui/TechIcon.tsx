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

const TECH_ICONS: Record<string, (className: string) => React.ReactNode> = {
  PHP: (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="10" ry="6.5" />
      <path d="M6.5 14.5v-5h2a1.5 1.5 0 0 1 0 3h-2" />
      <path d="M11.5 9.5v5M14.5 9.5v5M11.5 12h3" />
      <path d="M17 14.5v-5h1.5a1.5 1.5 0 0 1 0 3H17" />
    </svg>
  ),
  Laravel: (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 6.5 8 4.5l4 2v7l4-2 4 2v4l-8 4-8-4v-11Z" />
      <path d="M4 6.5 8 8.5l4-2M8 8.5v7l4 2M12 13.5l4 2 4-2" />
    </svg>
  ),
  Livewire: (className) => <Zap className={className} aria-hidden="true" />,
  React: (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  JavaScript: (className) => <Braces className={className} aria-hidden="true" />,
  "Tailwind CSS": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 10c1.5-3 3.5-4.5 6-4.5 3.5 0 4 2.5 6 3 1.8.4 3.2-.2 4-1.5-1.5 3-3.5 4.5-6 4.5-3.5 0-4-2.5-6-3-1.8-.4-3.2.2-4 1.5Z" />
      <path d="M4 17c1.5-3 3.5-4.5 6-4.5 3.5 0 4 2.5 6 3 1.8.4 3.2-.2 4-1.5-1.5 3-3.5 4.5-6 4.5-3.5 0-4-2.5-6-3-1.8-.4-3.2.2-4 1.5Z" />
    </svg>
  ),
  GSAP: (className) => <Sparkles className={className} aria-hidden="true" />,
  MySQL: (className) => <Database className={className} aria-hidden="true" />,
  Linux: (className) => <Terminal className={className} aria-hidden="true" />,
  Ubuntu: (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="6.5" />
      <circle cx="12" cy="4" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="5.2" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="18.8" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  "Windows Server": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 5.5 11 4.5v6.5H4V5.5Z" />
      <path d="M13 4.2 20 3.2V11h-7V4.2Z" />
      <path d="M4 13h7v6.5L4 18.5V13Z" />
      <path d="M13 13h7v7.8l-7-1V13Z" />
    </svg>
  ),
  IIS: (className) => <ServerCog className={className} aria-hidden="true" />,
  "Active Directory": (className) => <Network className={className} aria-hidden="true" />,
  Fortinet: (className) => <ShieldCheck className={className} aria-hidden="true" />,
  "REST APIs": (className) => <Globe className={className} aria-hidden="true" />,
  "Google Maps API": (className) => <MapPin className={className} aria-hidden="true" />,
  WordPress: (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m6.8 9 3 8.2 2.4-6.2 2.4 6.2L17.4 9" />
    </svg>
  ),
  Git: (className) => <GitBranch className={className} aria-hidden="true" />,
};

export function TechIcon({ name }: { name: string }) {
  const render = TECH_ICONS[name];

  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-background text-brand transition-colors duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
      {render ? (
        render("h-4 w-4")
      ) : (
        <Globe className="h-4 w-4" aria-hidden="true" />
      )}
    </div>
  );
}
