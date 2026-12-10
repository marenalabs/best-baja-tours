import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Seal } from "@/components/portada/bits";
import type { Dict } from "@/dictionaries/en";
import { BRAND, PHONE_DISPLAY, PHONE_TEL, waLink } from "@/lib/brand";
import { NAV } from "./nav";

export function SiteFooter({ lang, d, nav, wa }: { lang: "en" | "es"; d: Dict["footer"]; nav: Dict["nav"]; wa: string }) {
  return (
    <footer className="on-dark bg-sea-deep text-sand">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-10 md:py-16">
        <div>
          <div className="flex items-center gap-3">
            <Seal size={52} />
            <span className="font-[family-name:var(--font-display)] text-2xl leading-none">{BRAND}</span>
          </div>
          <p className="mt-4 max-w-sm text-sand/85">{d.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.facebook.com/BestBajaTours/" target="_blank" rel="noopener">Facebook</a></li>
            <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.instagram.com/bestbajatourslapaz/" target="_blank" rel="noopener">Instagram</a></li>
            <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.tiktok.com/@bestbajatours" target="_blank" rel="noopener">TikTok</a></li>
          </ul>
        </div>

        <nav aria-label={d.nav}>
          <h2 className="font-[family-name:var(--font-display)] text-xl">{d.explore}</h2>
          <ul className="mt-3">
            {NAV.map((n) => (
              <li key={n.path}>
                <Link href={`/${lang}${n.path}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{nav[n.key]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl">{d.findUs}</h2>
          <p className="mt-3 flex gap-2 text-sand/90"><MapPin className="mt-1 size-4 flex-none" aria-hidden /> <span>{d.meeting}</span></p>
          <ul className="mt-3 space-y-1 text-sm text-sand/85">{d.hours.map((h) => <li key={h}>{h}</li>)}</ul>
          <p className="mt-4">
            <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"><Phone className="size-4" aria-hidden /> {PHONE_DISPLAY}</a>
          </p>
          <p>
            <a href={waLink(wa)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center underline underline-offset-4">{d.whatsapp}</a>
          </p>
        </div>
      </div>
      <div className="border-t border-sand/15 px-5 py-5 text-center text-sm text-sand/75 md:px-10">© {BRAND}, {d.rights}</div>
    </footer>
  );
}
