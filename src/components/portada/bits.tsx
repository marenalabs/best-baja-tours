import Image from "next/image";
import { Phone } from "lucide-react";
import { BRAND, PHONE_DISPLAY, PHONE_TEL, PLATFORMS } from "@/lib/brand";

/** Logo completo, sin fondo ni círculo. `size` es el alto en px; el ancho sale de la proporción 600x380. */
export function Seal({ size = 56 }: { size?: number }) {
  return (
    <Image
      src="/brand/logo-sin-fondo.png"
      alt="Best Baja Tours: logo con el sol, el mar, las dunas y un cactus"
      width={600}
      height={380}
      sizes={`${Math.round(size * 1.58)}px`}
      className="w-auto max-w-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]"
      style={{ height: size }}
    />
  );
}

/** Cabecera mínima de portada. La nav completa llega en la fase estructura. */
export function MiniHeader({ dark = false }: { dark?: boolean }) {
  return (
    <header className={`relative z-20 flex items-center justify-between gap-4 px-5 py-4 md:px-10 ${dark ? "on-dark text-sand" : "text-ink"}`}>
      <a href="#top" className="flex min-h-11 items-center gap-3">
        <Seal size={44} />
        <span className="font-[family-name:var(--font-display)] text-xl leading-none">{BRAND}</span>
      </a>
      <a
        href={`tel:${PHONE_TEL}`}
        aria-label={`Call ${PHONE_DISPLAY}`}
        className="hidden min-h-11 items-center gap-2 rounded-full px-4 font-semibold ring-1 ring-current md:inline-flex"
      >
        <Phone className="size-4" aria-hidden /> {PHONE_DISPLAY}
      </a>
    </header>
  );
}

/** Foto borrador: etiqueta visible hasta que el dueño dé permiso y mande las suyas. */
export function DraftPhoto({
  src, alt, width, height, className = "", priority = false, sizes, label = "Draft photo",
}: { src: string; alt: string; width: number; height: number; className?: string; priority?: boolean; sizes?: string; label?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes} className="h-full w-full object-cover" />
      <span className="absolute bottom-2 left-2 rounded-full bg-ink/75 px-2.5 py-1 text-xs font-medium text-sand">{label}</span>
    </div>
  );
}

/** La cresta de la duna que cae al mar: el motivo de la marca. */
export function DuneEdge({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`block h-12 w-full md:h-20 ${flip ? "scale-y-[-1]" : ""} ${className}`} fill="currentColor">
      <path d="M0 120V70C120 48 210 22 330 30c150 10 210 62 360 60 150-2 230-66 390-70 130-3 240 28 360 52v48H0Z" />
    </svg>
  );
}

export function RatingsRow({ count, tone = "dark" }: { count: (n: number) => string; tone?: "dark" | "light" }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-sm ${tone === "dark" ? "text-sand" : "text-ink"}`}>
      {PLATFORMS.map((r) => (
        <li key={r.name}>
          <span className="font-[family-name:var(--font-display)] text-xl">{r.score}</span> <span>{r.name}</span>{" "}
          <span className={tone === "dark" ? "text-sand/80" : "text-ink-soft"}>({count(r.count)})</span>
        </li>
      ))}
    </ul>
  );
}
