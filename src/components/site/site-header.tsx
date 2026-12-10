"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Menu, Phone, X } from "lucide-react";
import { Seal } from "@/components/portada/bits";
import type { Dict } from "@/dictionaries/en";
import { BRAND, PHONE_DISPLAY, PHONE_TEL } from "@/lib/brand";
import { NAV } from "./nav";

/**
 * Cabecera común. En la home va sobre el vídeo (clara, transparente);
 * en el resto de páginas es de arena y se queda fija arriba.
 */
export function SiteHeader({ lang, d, nav }: { lang: "en" | "es"; d: Dict["header"]; nav: Dict["nav"] }) {
  const pathname = usePathname();
  const home = pathname === `/${lang}`;
  const other = lang === "en" ? "es" : "en";
  const switchHref = pathname.replace(/^\/(en|es)/, `/${other}`);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const tone = home && !open ? "on-dark text-sand" : "text-ink";
  const bg = home && !open ? "absolute inset-x-0 top-0" : "sticky top-0 bg-sand/95 backdrop-blur supports-[backdrop-filter]:bg-sand/85 shadow-[0_1px_0_rgba(30,26,22,0.08)]";
  const href = (path: string) => `/${lang}${path}`;
  const current = (path: string) => pathname.startsWith(href(path));

  return (
    <header className={`z-40 ${bg} ${tone}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 md:px-10">
        <Link href={`/${lang}`} className="flex min-h-11 items-center gap-3" aria-label={d.homeAria}>
          <Seal size={44} />
          <span className="font-[family-name:var(--font-display)] text-xl leading-none">{BRAND}</span>
        </Link>

        <nav aria-label={d.main} className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.path}
              href={href(n.path)}
              aria-current={current(n.path) ? "page" : undefined}
              className="nav-link flex min-h-11 items-center rounded-full px-4 font-medium aria-[current=page]:underline aria-[current=page]:underline-offset-8"
            >
              {nav[n.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            aria-label={`${d.call} ${PHONE_DISPLAY}`}
            className="hidden min-h-11 items-center gap-2 rounded-full px-4 font-semibold ring-1 ring-current xl:inline-flex"
          >
            <Phone className="size-4" aria-hidden /> {PHONE_DISPLAY}
          </a>
          <Link
            href={switchHref}
            lang={other}
            hrefLang={other}
            aria-label={d.switchTo}
            className="nav-link inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-semibold ring-1 ring-current"
          >
            <Languages className="size-4" aria-hidden /> {d.switchLabel}
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full ring-1 ring-current lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? d.closeMenu : d.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={d.main} className="border-t border-ink/10 bg-sand px-5 pb-6 pt-2 text-ink lg:hidden">
          <ul>
            {NAV.map((n) => (
              <li key={n.path}>
                <Link
                  href={href(n.path)}
                  aria-current={current(n.path) ? "page" : undefined}
                  className="flex min-h-12 items-center border-b border-ink/10 font-[family-name:var(--font-display)] text-2xl aria-[current=page]:text-sea"
                >
                  {nav[n.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
