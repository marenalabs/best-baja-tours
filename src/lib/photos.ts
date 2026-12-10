import type { TourSlug } from "./brand";

/** Fotos borrador (sin permiso del dueño todavía): se quitan o se cambian antes de publicar. */
export const TOUR_PHOTOS: Record<TourSlug, { src: string; w: number; h: number; alt: { en: string; es: string } }> = {
  sandboarding: {
    src: "/draft/dunas-bajada.jpg", w: 720, h: 540,
    alt: { en: "Two people sandboarding down a dune at sunset", es: "Dos personas bajando una duna en tabla al atardecer" },
  },
  "atv-sandboarding": {
    src: "/draft/atv-polaris.jpg", w: 1080, h: 1440,
    alt: { en: "A yellow ATV on a desert track in front of a cactus-covered hill", es: "Una cuatrimoto amarilla en un camino del desierto frente a un cerro con cactus" },
  },
  "sandboarding-paddle": {
    src: "/draft/paddle-manglares.jpg", w: 1080, h: 1440,
    alt: { en: "A person on a paddleboard in turquoise water next to mangroves", es: "Una persona en una tabla de paddle en agua turquesa junto a los manglares" },
  },
};
