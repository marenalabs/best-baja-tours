import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { DuneEdge, RatingsRow } from "@/components/portada/bits";
import { HeroVideo } from "@/components/portada/hero-video";
import { Reveal } from "@/components/portada/reveal";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { CtaBand, FaqShort, Guides, Steps, TourCards } from "@/components/site/sections";
import { REVIEWS, TOUR_SLUGS, waLink } from "@/lib/brand";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const quote = REVIEWS.find((r) => r.source === "Airbnb")!;

  return (
    <main id="top">
      <section className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-sea-deep text-sand">
        <HeroVideo className="-z-20" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(8,36,41,0.95)_0%,rgba(8,36,41,0.86)_34%,rgba(8,36,41,0.45)_60%,rgba(8,36,41,0.12)_100%)]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_55%_at_15%_72%,rgba(8,36,41,0.65),transparent_70%)]" />
        <div className="mt-auto px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-28">
          <div className="max-w-3xl">
            <h1 className="text-[clamp(2.6rem,9vw,5.5rem)] [text-shadow:0_2px_28px_rgba(0,0,0,0.6),0_1px_3px_rgba(0,0,0,0.55)]">{d.home.h1}</h1>
            <p className="mt-5 max-w-xl text-lg [text-shadow:0_1px_14px_rgba(0,0,0,0.6)] md:text-xl">{d.home.lead}</p>
          </div>
          <div className="mt-8 max-w-3xl">
            <p className="mb-3 text-sm font-semibold">{d.home.pick}</p>
            <ul className="flex flex-col gap-2 md:flex-row md:flex-wrap">
              {TOUR_SLUGS.map((slug, i) => (
                <li key={slug}>
                  <a
                    href={waLink(d.tours[slug].wa)}
                    target="_blank"
                    rel="noopener"
                    className={`lift flex min-h-12 items-center justify-between gap-3 rounded-full px-5 font-semibold ${i === 0 ? "bg-sun text-ink" : "bg-ink/40 text-sand ring-1 ring-sand/60"}`}
                  >
                    <span>{d.tours[slug].name}</span>
                    <ArrowUpRight className="size-4 flex-none" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 hidden md:block">
            <RatingsRow count={d.reviews.count} />
          </div>
        </div>
        <span className="absolute right-3 top-20 rounded-full bg-ink/75 px-2.5 py-1 text-xs font-medium text-sand md:right-10">{d.home.draftVideo}</span>
        <DuneEdge className="absolute inset-x-0 bottom-[-1px] text-sand" />
      </section>

      <section className="bg-sand px-5 pb-16 pt-4 md:px-10 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-[clamp(2rem,5vw,3.25rem)]">{d.home2.toursTitle}</h2>
            <p className="mt-3 max-w-prose text-lg text-ink-soft">{d.home2.toursLead}</p>
          </Reveal>
          <div className="mt-10"><TourCards lang={lang} d={d} /></div>
        </div>
      </section>

      <Steps d={d.home2} />

      <section className="bg-sand px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
          <Reveal>
            <h2 className="text-[clamp(2rem,5vw,3.25rem)]">{d.home.dunesTitle}</h2>
            <p className="mt-4 max-w-prose text-ink-soft">{d.home.dunesText}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <figure>
              <blockquote lang={quote.lang} className="font-[family-name:var(--font-display)] text-2xl leading-snug">“{quote.text}”</blockquote>
              <figcaption className="mt-3 text-sm text-ink-soft">{quote.author}, {quote.source}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <Guides lang={lang} d={d.home2} />
      <ReviewsSection d={d.reviews} />
      <div className="bg-sand pt-16 md:pt-24"><FaqShort lang={lang} d={d} /></div>
      <CtaBand d={d} />
    </main>
  );
}
