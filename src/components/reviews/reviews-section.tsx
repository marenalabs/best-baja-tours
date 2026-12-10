import { ArrowUpRight, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/portada/reveal";
import { GOOGLE, PLATFORMS, REVIEWS } from "@/lib/brand";
import type { Dict } from "@/dictionaries/en";
import { GoogleG, PlatformMark } from "./platform-logos";

function Stars({ score, size = "size-5" }: { score: number; size?: string }) {
  const stars = (cls: string) => Array.from({ length: 5 }, (_, i) => <Star key={i} className={`${size} flex-none ${cls}`} fill="currentColor" strokeWidth={0} />);
  return (
    <span aria-hidden className="relative inline-flex">
      <span className="flex text-ink/15">{stars("")}</span>
      <span className="absolute inset-y-0 left-0 flex overflow-hidden text-[#F5A623]" style={{ width: `${(score / 5) * 100}%` }}>{stars("")}</span>
    </span>
  );
}

/** Reseñas de Google con su logo, y las cuatro plataformas con enlace a su perfil. Solo citas reales de research.md §4. */
export function ReviewsSection({ d }: { d: Dict["reviews"] }) {
  const google = REVIEWS.filter((r) => r.source === "Google");
  return (
    <section aria-labelledby="reviews-title" className="relative overflow-hidden bg-dune px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 id="reviews-title" className="max-w-2xl text-[clamp(2rem,5vw,3.25rem)]">{d.title}</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)]">
          {/* Ficha de Google */}
          <Reveal className="flex flex-col rounded-3xl bg-white p-7 shadow-[0_18px_40px_-24px_rgba(30,26,22,0.45)] ring-1 ring-ink/10">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-white ring-1 ring-ink/10"><GoogleG className="size-7" /></span>
              <span className="text-lg font-semibold">{d.googleName}</span>
            </div>
            <div className="mt-6 flex items-end gap-4">
              <span className="font-[family-name:var(--font-display)] text-7xl leading-none">{GOOGLE.score}</span>
              <div className="pb-1">
                <Stars score={Number(GOOGLE.score)} size="size-6" />
                <p className="mt-1 text-sm text-ink-soft"><span className="sr-only">{d.ratingOf(GOOGLE.score)}. </span>{d.count(GOOGLE.count)}</p>
              </div>
            </div>
            <p className="mb-7 mt-5 text-ink-soft">{d.googleIntro}</p>
            <a
              href={GOOGLE.href}
              target="_blank"
              rel="noopener"
              className="lift mt-auto inline-flex min-h-12 items-center justify-between gap-3 rounded-full bg-ink px-5 pr-4 font-semibold text-sand"
            >
              <span>{d.seeAll}</span>
              <ArrowUpRight className="size-5 flex-none" aria-hidden />
              <span className="sr-only">({d.opensNew})</span>
            </a>
          </Reveal>

          {/* Reseñas de Google */}
          <ul className="grid gap-5 sm:grid-cols-2">
            {google.map((r, i) => (
              <Reveal as="li" key={r.author} delay={0.08 * (i + 1)} className="flex">
                <figure className="relative flex w-full flex-col rounded-3xl bg-white p-7 ring-1 ring-ink/10">
                  <Quote className="size-9 text-sun-deep/70" aria-hidden />
                  <blockquote lang={r.lang} className="mt-3 flex-1 font-[family-name:var(--font-display)] text-[1.35rem] leading-snug">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span aria-hidden className="grid size-11 flex-none place-items-center rounded-full bg-sea text-lg font-semibold text-sand">{r.author[0]}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{r.author}</span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-soft">
                        <GoogleG className="size-4" /> Google · {d.originalIn[r.lang]}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Las cuatro plataformas */}
        <Reveal className="mt-14">
          <h3 className="font-[family-name:var(--font-display)] text-2xl">{d.platformsTitle}</h3>
          <p className="mt-1 text-ink-soft">{d.platformsLead}</p>
        </Reveal>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PLATFORMS.map((p, i) => (
            <Reveal as="li" key={p.id} delay={0.05 * i} className="flex">
              <a
                href={p.href}
                target="_blank"
                rel="noopener"
                aria-label={`${d.viewOn} ${p.name}: ${d.ratingOf(p.score)}, ${d.count(p.count)} (${d.opensNew})`}
                className="lift group flex w-full flex-col gap-4 rounded-2xl bg-white p-5 ring-1 ring-ink/10"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-10 flex-none place-items-center rounded-full bg-sand ring-1 ring-ink/10">
                      <PlatformMark id={p.id} className="size-5" />
                    </span>
                    <span className="font-semibold">{p.name}</span>
                  </span>
                  <ArrowUpRight className="size-4 flex-none text-ink-soft" aria-hidden />
                </span>
                <span className="flex items-baseline gap-2">
                  <span className="font-[family-name:var(--font-display)] text-4xl leading-none">{p.score}</span>
                  <span className="text-sm text-ink-soft">{d.outOf}</span>
                </span>
                <span className="mt-auto text-sm text-ink-soft">{d.count(p.count)}</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
