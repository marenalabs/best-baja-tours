import { notFound } from "next/navigation";
import { getDictionary, hasLocale, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };
import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/portada/reveal";
import { CtaBand, TourCards } from "@/components/site/sections";
import { TOUR_SLUGS, waLink } from "@/lib/brand";

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return { ...pageMetadata(lang, "/tours", d.pages.tours.meta), description: d.toursPage.lead };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDictionary(lang);
  return (
    <main>
      <section className="bg-sand px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-[clamp(2.25rem,6vw,4.25rem)]">{d.pages.tours.title}</h1>
          <p className="mt-4 max-w-prose text-lg text-ink-soft">{d.toursPage.lead}</p>
          <div className="mt-10"><TourCards lang={lang} d={d} /></div>
        </div>
      </section>

      <section className="bg-dune px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal><h2 className="text-[clamp(1.75rem,4vw,2.75rem)]">{d.toursPage.compare}</h2></Reveal>
          <div className="mt-8 overflow-x-auto rounded-3xl bg-white ring-1 ring-ink/10">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">{d.toursPage.compare}</caption>
              <thead>
                <tr className="border-b border-ink/15">
                  <th scope="col" className="p-4"><span className="sr-only">Tour</span></th>
                  {[d.site.facts.duration, d.site.facts.ages, d.site.facts.includes, d.site.facts.price].map((h) => (
                    <th key={h} scope="col" className="p-4 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TOUR_SLUGS.map((slug) => {
                  const t = d.tours[slug];
                  return (
                    <tr key={slug} className="border-b border-ink/10 align-top last:border-0">
                      <th scope="row" className="p-4 font-[family-name:var(--font-display)] text-lg font-normal">
                        <Link href={`/${lang}/tours/${slug}`} className="underline-offset-4 hover:underline">{t.name}</Link>
                      </th>
                      <td className="p-4">{t.duration}</td>
                      <td className="p-4">{t.ages}</td>
                      <td className="p-4">
                        <ul className="space-y-1.5">
                          {t.includes.map((i) => (<li key={i} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 flex-none text-sea" aria-hidden />{i}</li>))}
                        </ul>
                      </td>
                      <td className="p-4">
                        <a href={waLink(t.wa)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-sea underline underline-offset-4">{d.site.askPrice}</a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand d={d} />
    </main>
  );
}
