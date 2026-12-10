import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/brand";

const PATHS = ["", "/tours", "/tours/sandboarding", "/tours/atv-sandboarding", "/tours/sandboarding-paddle", "/nosotros", "/resenas", "/preguntas", "/contacto"];
const LANGS = ["en", "es"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.flatMap((lang) =>
    PATHS.map((p) => ({
      url: `${SITE_URL}/${lang}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
      alternates: { languages: { en: `${SITE_URL}/en${p}`, es: `${SITE_URL}/es${p}` } },
    })),
  );
}
