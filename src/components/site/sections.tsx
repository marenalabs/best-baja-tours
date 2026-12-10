import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { DraftPhoto, Seal } from "@/components/portada/bits";
import { Reveal } from "@/components/portada/reveal";
import type { Dict } from "@/dictionaries/en";
import { PHONE_DISPLAY, PHONE_TEL, TOUR_SLUGS, waLink } from "@/lib/brand";
import { TOUR_PHOTOS } from "@/lib/photos";
import { FaqList } from "./faq-list";

type Lang = "en" | "es";

export function TourCards({ lang, d }: { lang: Lang; d: Dict }) {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {TOUR_SLUGS.map((slug, i) => {
        const t = d.tours[slug];
        const ph = TOUR_PHOTOS[slug];
        return (
          <Reveal as="li" key={slug} delay={0.08 * i} className="flex">
            <article className="flex w-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 md:flex-row lg:flex-col">
              <DraftPhoto src={ph.src} alt={ph.alt[lang]} width={ph.w} height={ph.h} label={d.site.photoLabel} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 100vw" className="aspect-[4/3] md:aspect-auto md:w-2/5 md:flex-none lg:aspect-[4/3] lg:w-full" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-[family-name:var(--font-display)] text-2xl leading-tight">{t.name}</h3>
                <p className="mt-2 text-sm font-semibold text-sea">{t.duration} · {t.ages}</p>
                <p className="mt-3 text-ink-soft">{t.summary}</p>
                <p className="mt-3 text-sm text-ink-soft">{d.site.facts.price}: {d.site.askPrice}</p>
                <div className="mt-auto flex flex-col gap-2 pt-6">
                  <a href={waLink(t.wa)} target="_blank" rel="noopener" className="lift inline-flex min-h-12 items-center justify-center rounded-full bg-sun px-5 font-semibold text-ink">{d.site.book}</a>
                  <Link href={`/${lang}/tours/${slug}`} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-5 font-semibold text-sea ring-1 ring-sea/40">
                    {d.site.seeTour} <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}

export function Steps({ d }: { d: Dict["home2"] }) {
  return (
    <section className="on-dark bg-sea-deep px-5 py-16 text-sand md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="max-w-2xl text-[clamp(2rem,5vw,3.25rem)]">{d.stepsTitle}</h2></Reveal>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {d.steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={0.08 * i}>
              <span aria-hidden className="font-[family-name:var(--font-display)] text-5xl text-sun">{i + 1}</span>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl leading-snug">{s.t}</h3>
              <p className="mt-2 text-sand/85">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Guides({ lang, d }: { lang: Lang; d: Dict["home2"] }) {
  return (
    <section className="bg-sand px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[auto_1fr]">
        <Reveal><Seal size={160} /></Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-[clamp(2rem,5vw,3.25rem)]">{d.guidesTitle}</h2>
          <p className="mt-4 max-w-prose text-lg">{d.guidesP1}</p>
          <p className="mt-3 max-w-prose text-lg">{d.guidesP2}</p>
          <p className="mt-5"><Link href={`/${lang}/nosotros`} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-sea underline underline-offset-4">{d.guidesLink} <ArrowUpRight className="size-4" aria-hidden /></Link></p>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqShort({ lang, d }: { lang: Lang; d: Dict }) {
  return (
    <section className="bg-sand px-5 pb-16 md:px-10 md:pb-24">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="mb-6 text-[clamp(2rem,5vw,3.25rem)]">{d.home2.faqTitle}</h2>
          <FaqList items={d.faqPage.items.slice(0, 3)} />
          <p className="mt-6"><Link href={`/${lang}/preguntas`} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-sea underline underline-offset-4">{d.home2.faqLink} <ArrowUpRight className="size-4" aria-hidden /></Link></p>
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand({ d }: { d: Dict }) {
  return (
    <section className="on-dark bg-sea-deep px-5 py-16 text-sand md:px-10 md:py-20">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-[clamp(2rem,5vw,3.25rem)]">{d.home2.ctaTitle}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-sand/90">{d.home2.ctaText}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a href={waLink(d.dock.generalWa)} target="_blank" rel="noopener" className="lift inline-flex min-h-12 items-center justify-center rounded-full bg-sun px-7 font-semibold text-ink">{d.site.book}</a>
          <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 font-semibold ring-1 ring-sand/60"><Phone className="size-4" aria-hidden /> {PHONE_DISPLAY}</a>
        </div>
      </Reveal>
    </section>
  );
}
