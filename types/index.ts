export type ThemeMode = "dark" | "light";
export type Locale = "es" | "en";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: readonly string[];
  url?: string;
}
