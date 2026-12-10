import "server-only";
import type { Dict } from "@/dictionaries/en";

export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const hasLocale = (l: string): l is Locale => (LOCALES as readonly string[]).includes(l);

const dictionaries: Record<Locale, () => Promise<Dict>> = {
  en: () => import("@/dictionaries/en").then((m) => m.default),
  es: () => import("@/dictionaries/es").then((m) => m.default),
};

export const getDictionary = (l: Locale) => dictionaries[l]();

/** Metadatos de cada página: título traducido, dirección propia y alternativas por idioma. */
export function pageMetadata(lang: Locale, path: string, title: string) {
  return {
    title: `${title} | Best Baja Tours`,
    alternates: { canonical: `/${lang}${path}`, languages: { en: `/en${path}`, es: `/es${path}`, "x-default": `/en${path}` } },
  };
}
