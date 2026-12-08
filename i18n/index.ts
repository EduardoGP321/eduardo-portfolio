import { en } from "./en";
import { es } from "./es";
import type { Dictionary } from "./types";
import type { Locale } from "@/types";

export const dictionaries: Record<Locale, Dictionary> = {
  es,
  en,
};

export type { Dictionary } from "./types";
