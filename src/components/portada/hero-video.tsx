"use client";

import { useEffect, useRef } from "react";

/**
 * Vídeo de fondo del hero, en bucle y sin sonido.
 * Tres versiones según la pantalla: horizontal 1920x1080 (escritorio y tablet horizontal),
 * vertical 1080x1920 (tablet vertical) y vertical 720x1280 (móvil).
 * Con "reducir movimiento" se queda el fotograma de portada.
 */
export function HeroVideo({ className = "" }: { className?: string }) {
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
    <video
      ref={ref}
      className={`absolute inset-0 h-full w-full object-cover object-top ${className}`}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      tabIndex={-1}
      poster="/video/hero-mobile-poster.jpg"
    >
      <source src="/video/hero-landscape-1080p.mp4" type="video/mp4" media="(min-width: 768px) and (min-aspect-ratio: 5/4)" />
      <source src="/video/hero-portrait-1080p.mp4" type="video/mp4" media="(min-width: 768px)" />
      <source src="/video/hero-mobile.mp4" type="video/mp4" />
    </video>
  );
}
