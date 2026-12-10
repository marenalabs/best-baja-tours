"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import type { Dict } from "@/dictionaries/en";
import { PHONE_DISPLAY, PHONE_TEL, TOUR_SLUGS, waLink } from "@/lib/brand";

/** WhatsApp flotante con opciones rápidas + llamada. Barra fija en móvil; en escritorio la llamada está en la cabecera. */
export function ContactDock({ d, tours }: { d: Dict["dock"]; tours: Dict["tours"] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const menu = (
    <div
      id="wa-menu"
      role="menu"
      aria-label={d.menuAria}
      className="absolute bottom-full right-0 mb-3 w-[min(20rem,calc(100vw-2rem))] origin-bottom-right rounded-2xl bg-sand p-2 text-ink shadow-[0_12px_32px_-8px_rgba(30,26,22,0.35)] ring-1 ring-ink/10"
    >
      <p className="px-3 pb-1 pt-2 text-sm text-ink-soft">{d.which}</p>
      {TOUR_SLUGS.map((slug) => (
        <a
          key={slug}
          role="menuitem"
          href={waLink(tours[slug].wa)}
          target="_blank"
          rel="noopener"
          className="flex min-h-11 items-center rounded-xl px-3 py-2 font-medium hover:bg-dune focus-visible:bg-dune"
        >
          {tours[slug].name}
        </a>
      ))}
      <a
        role="menuitem"
        href={waLink(d.generalWa)}
        target="_blank"
        rel="noopener"
        className="flex min-h-11 items-center rounded-xl px-3 py-2 text-ink-soft hover:bg-dune focus-visible:bg-dune"
      >
        {d.other}
      </a>
    </div>
  );

  const waButton = (extra: string) => (
    <button
      type="button"
      aria-expanded={open}
      aria-controls="wa-menu"
      aria-label={open ? d.closeAria : d.book}
      onClick={() => setOpen((v) => !v)}
      className={`lift relative inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-sun px-3 text-[0.95rem] font-semibold text-ink md:px-5 md:text-base ${extra}`}
    >
      <span aria-hidden className="wa-ring pointer-events-none absolute inset-0 rounded-full bg-sun" />
      {open ? <X className="relative size-5" aria-hidden /> : <MessageCircle className="relative size-5" aria-hidden />}
      <span className="relative">{open ? d.close : d.book}</span>
    </button>
  );

  return (
    <div ref={ref}>
      {/* Móvil: barra fija abajo */}
      <div className="on-dark fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 bg-sea-deep px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden">
        <a
          href={`tel:${PHONE_TEL}`}
          aria-label={`${d.call} ${PHONE_DISPLAY}`}
          className="inline-flex min-h-12 flex-none items-center justify-center gap-2 rounded-full px-5 font-semibold text-sand ring-1 ring-sand/50"
        >
          <Phone className="size-5" aria-hidden /> {d.call}
        </a>
        <div className="relative flex-1">
          {open && menu}
          {waButton("w-full")}
        </div>
      </div>
      {/* Escritorio: flotante abajo a la derecha */}
      <div className="fixed bottom-6 right-6 z-50 hidden md:block">
        {open && menu}
        {waButton("shadow-[0_10px_24px_-8px_rgba(30,26,22,0.45)]")}
      </div>
    </div>
  );
}
