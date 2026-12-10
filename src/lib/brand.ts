// Datos reales: .coralia/brief.json y specs/001-best-baja-tours-web/research.md. Nada inventado.
// Los textos que se traducen viven en src/dictionaries.
export const BRAND = "Best Baja Tours";
export const PHONE_DIGITS = "526121175413";
export const PHONE_TEL = "+526121175413";
export const PHONE_DISPLAY = "+52 612 117 5413";

export function waLink(text: string) {
  return `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(text)}`;
}

export const TOUR_SLUGS = ["sandboarding", "atv-sandboarding", "sandboarding-paddle"] as const;
export type TourSlug = (typeof TOUR_SLUGS)[number];

/** Perfiles reales de Best Baja Tours en cada plataforma (comprobados en la web el 2026-12-09). */
export const PLATFORMS = [
  {
    id: "google",
    name: "Google",
    score: "4.9",
    count: 13,
    // Ficha de Google Maps (place_id real). Abre las reseñas de Google.
    href: "https://search.google.com/local/reviews?placeid=ChIJL3cCdaXTr4YRE2wMLTepYJo",
  },
  {
    id: "tripadvisor",
    name: "Tripadvisor",
    score: "4.9",
    count: 29,
    href: "https://www.tripadvisor.com/Attraction_Review-g150771-d23857508-Reviews-Best_Baja_Tours-La_Paz_Baja_California.html",
  },
  {
    id: "viator",
    name: "Viator",
    score: "4.9",
    count: 56,
    href: "https://www.viator.com/tours/La-Paz/Sandboarding-in-the-Mogote-Dunes-in-Mexico/d22173-335339P1",
  },
  {
    id: "airbnb",
    name: "Airbnb",
    score: "4.98",
    count: 378,
    href: "https://www.airbnb.com/experiences/2953268",
  },
] as const;

export const GOOGLE = PLATFORMS[0];

/** Citas reales (research.md §4), con nombre y plataforma. Se muestran en su idioma original. */
export const REVIEWS = [
  { author: "Victoria D.", source: "Google", lang: "es", text: "Totalmente recomendado! Excelentes guías, pacientes. Fue una experiencia muy divertida y las vistas de las dunas al atardecer son hermosas!" },
  { author: "Javier V.", source: "Google", lang: "es", text: "Increíble experiencia y excelente servicio." },
  { author: "Derek", source: "Airbnb", lang: "en", text: "Very chill and unpretentious. Juan Carlos shows you the basics and then let's you go as many times as you want." },
  { author: "Romeo S.", source: "Viator", lang: "en", text: "We had an incredible time sand boarding for the first time." },
] as const;

// Dirección pública de la web. Se cambia cuando haya dominio definitivo.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://best-baja-tours-coralialabs.vercel.app";

/** Datos estructurados del negocio. Sin AggregateRating: las notas son de otras plataformas. */
export function localBusinessJsonLd(lang: "en" | "es") {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: BRAND,
    url: `${SITE_URL}/${lang}`,
    telephone: PHONE_TEL,
    inLanguage: lang,
    description:
      lang === "es"
        ? "Sandboarding, cuatrimotos y paddleboard con guías locales en La Paz, Baja California Sur."
        : "Sandboarding, ATV and paddleboard tours with local guides in La Paz, Baja California Sur.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Parque Cuauhtémoc, Paseo Álvaro Obregón",
      addressLocality: "La Paz",
      addressRegion: "B.C.S.",
      postalCode: "23000",
      addressCountry: "MX",
    },
    sameAs: [
      "https://www.facebook.com/BestBajaTours/",
      "https://www.instagram.com/bestbajatourslapaz/",
      "https://www.tiktok.com/@bestbajatours",
      ...PLATFORMS.map((p) => p.href),
    ],
  };
}
