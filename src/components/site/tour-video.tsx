"use client";

import { useEffect, useRef } from "react";
import type { TourSlug } from "@/lib/brand";

/**
 * Vídeo de un tour: en bucle y sin sonido, formato 4:5.
 * Con "reducir movimiento" se queda el fotograma de portada.
 */
export function TourVideo({ slug, label, className = "" }: { slug: TourSlug; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => (mq.matches ? v.pause() : void v.play().catch(() => {}));
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div className={`relative overflow-hidden bg-sea-deep ${className}`}>
      <video
        ref={ref}
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        tabIndex={-1}
        poster={`/video/tours/${slug}-poster.jpg`}
      >
        <source src={`/video/tours/${slug}.mp4`} type="video/mp4" />
      </video>
      <span className="absolute bottom-2 left-2 rounded-full bg-ink/75 px-2.5 py-1 text-xs font-medium text-sand">{label}</span>
    </div>
  );
}
