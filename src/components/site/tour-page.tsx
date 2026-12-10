import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { DraftPhoto } from "@/components/portada/bits";
import { Reveal } from "@/components/portada/reveal";
import { CtaBand } from "./sections";
import type { Dict } from "@/dictionaries/en";
import { TOUR_SLUGS, waLink, type TourSlug } from "@/lib/brand";
import { TOUR_PHOTOS } from "@/lib/photos";

export function TourPage({ lang, slug, d }: { lang: "en" | "es"; slug: TourSlug; d: Dict }) {
  const t = d.tours[slug];
  const x = d.tourDetail[slug];
  const ph = TOUR_PHOTOS[slug];
  const facts = [
    [d.site.facts.duration, t.duration],
    [d.site.facts.ages, t.ages],
    [d.site.facts.group, x.group],
    [d.site.facts.price, d.site.askPrice],
  ];
  return (
    <main>
      <section className="bg-sand px-5 pb-12 pt-10 md:px-10 md:pb-20 md:pt-16">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.15fr_1fr] md:items-center">
          <div>
            <Link href={`/${lang}/tours`} className="inline-flex min-h-11 items-center text-sm font-semibold text-sea underline underline-offset-4">← {d.site.seeAll}</Link>
            <h1 className="mt-2 text-[clamp(2.25rem,6vw,4.25rem)]">{t.full}</h1>
            <p className="mt-4 max-w-prose text-lg">{x.lead}</p>
            <dl className="mt-7 grid grid-cols-2 gap-3">
              {facts.map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white p-4 ring-1 ring-ink/10">
                  <dt className="text-sm text-ink-soft">{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={waLink(t.wa)} target="_blank" rel="noopener" className="lift mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-sun px-7 font-semibold text-ink">{d.site.book}</a>
          </div>
          <Reveal>
            <DraftPhoto src={ph.src} alt={ph.alt[lang]} width={ph.w} height={ph.h} priority label={d.site.photoLabel} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/5] rounded-3xl" />
          </Reveal>
        </div>
      </section>

      <section className="bg-dune px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl">{d.includesTitle}</h2>
            <ul className="mt-5 space-y-3">
              {t.includes.map((i) => (
                <li key={i} className="flex gap-3"><Check className="mt-1 size-5 flex-none text-sea" aria-hidden /> <span>{i}</span></li>
              ))}
            </ul>
            <h2 className="mt-10 text-3xl">{d.bring}</h2>
            <ul className="mt-5 space-y-3">
              {x.bring.map((i) => (
                <li key={i} className="flex gap-3"><Check className="mt-1 size-5 flex-none text-sea" aria-hidden /> <span>{i}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-3">
              {x.highlights.map((h) => (
                <li key={h} className="rounded-2xl bg-white p-4 font-semibold ring-1 ring-ink/10">{h}</li>
              ))}
            </ul>
            <h2 className="mt-10 text-3xl">{d.goodToKnow}</h2>
            <div className="mt-4 space-y-3 text-ink-soft">
              <p>{x.note}</p>
              <p>{d.site.cancel}</p>
              <p>{d.site.health}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl">{d.site.more}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {TOUR_SLUGS.filter((s) => s !== slug).map((s) => (
              <li key={s}>
                <Link href={`/${lang}/tours/${s}`} className="lift flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3 font-semibold ring-1 ring-ink/10">
                  <span>{d.tours[s].name}</span><ArrowUpRight className="size-4 flex-none" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand d={d} />
    </main>
  );
}
