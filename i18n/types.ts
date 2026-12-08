import type { ProjectItem } from "@/types";

export interface ExperienceItem {
  company: string;
  companyFull?: string;
  role: string;
  period: string;
  location: string;
  highlights: readonly string[];
}

export interface StackGroup {
  id: "backend" | "frontend" | "database" | "infrastructure" | "tools";
  title: string;
  items: readonly string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    experience: string;
    projects: string;
    contact: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    toggleLanguage: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    name: string;
    role: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    highlights: readonly {
      label: string;
      value: string;
    }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    items: readonly ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewProject: string;
    items: readonly ProjectItem[];
  };
  stack: {
    eyebrow: string;
    title: string;
    groups: readonly StackGroup[];
  };
  education: {
    eyebrow: string;
    title: string;
    degree: string;
    specialty: string;
    institution: string;
    location: string;
    certificationsTitle: string;
    certifications: readonly CertificationItem[];
    languagesTitle: string;
    languages: readonly string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directEmailLabel: string;
    locationLabel: string;
    downloadCv: string;
    sendEmail: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}
