import { notFound } from "next/navigation";
import { getDictionary, hasLocale, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, waLink } from "@/lib/brand";

const MAP_LINK = "https://www.google.com/maps/place/?q=place_id:ChIJL3cCdaXTr4YRE2wMLTepYJo";

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return { ...pageMetadata(lang, "/contacto", d.pages.contacto.meta), description: d.contactPage.lead };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const c = d.contactPage;
  return (
    <main className="bg-sand px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-[clamp(2.25rem,6vw,4.25rem)]">{d.pages.contacto.title}</h1>
        <p className="mt-4 max-w-prose text-lg text-ink-soft">{c.lead}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-8">
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={waLink(d.dock.generalWa)} target="_blank" rel="noopener" className="lift inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-sun px-6 font-semibold text-ink"><MessageCircle className="size-5" aria-hidden /> {c.whatsapp}</a>
              <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 font-semibold ring-1 ring-ink/40"><Phone className="size-5" aria-hidden /> {PHONE_DISPLAY}</a>
            </div>
            <div>
              <h2 className="text-2xl">{c.meetTitle}</h2>
              <p className="mt-3 flex gap-2"><MapPin className="mt-1 size-5 flex-none text-sea" aria-hidden /> <span>{c.address}</span></p>
              <p className="mt-3"><a href={MAP_LINK} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-sea underline underline-offset-4">{c.openMap}</a></p>
            </div>
            <div>
              <h2 className="text-2xl">{c.hoursTitle}</h2>
              <ul className="mt-3 space-y-1">{d.footer.hours.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
            <div>
              <h2 className="text-2xl">{c.socialTitle}</h2>
              <ul className="mt-2 flex flex-wrap gap-x-5">
                <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.facebook.com/BestBajaTours/" target="_blank" rel="noopener">Facebook</a></li>
                <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.instagram.com/bestbajatourslapaz/" target="_blank" rel="noopener">Instagram</a></li>
                <li><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.tiktok.com/@bestbajatours" target="_blank" rel="noopener">TikTok</a></li>
              </ul>
            </div>
          </div>
          <div className="on-dark flex flex-col justify-between rounded-3xl bg-sea-deep p-8 text-sand md:p-10">
            <MapPin className="size-10 text-sun" aria-hidden />
            <div className="mt-10">
              <p className="font-[family-name:var(--font-display)] text-3xl leading-tight md:text-4xl">Parque Cuauhtémoc</p>
              <p className="mt-3 max-w-sm text-sand/85">{c.address}</p>
              <a href={MAP_LINK} target="_blank" rel="noopener" className="lift mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-sun px-7 font-semibold text-ink">{c.openMap}</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
