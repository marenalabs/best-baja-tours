import { notFound } from "next/navigation";
import { getDictionary, hasLocale, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };
import { Seal } from "@/components/portada/bits";
import { Reveal } from "@/components/portada/reveal";
import { CtaBand } from "@/components/site/sections";

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return { ...pageMetadata(lang, "/nosotros", d.pages.nosotros.meta), description: d.aboutPage.p1 };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const a = d.aboutPage;
  return (
    <main>
      <section className="bg-sand px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <h1 className="text-[clamp(2.25rem,6vw,4.25rem)]">{d.pages.nosotros.title}</h1>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-2xl leading-snug md:text-3xl">{a.h2a}</h2>
            <p className="mt-5 max-w-prose text-lg">{a.p1}</p>
          </div>
          <Reveal><Seal size={180} /></Reveal>
        </div>
      </section>

      <section className="bg-dune px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal><h2 className="text-[clamp(1.75rem,4vw,2.75rem)]">{a.guidesTitle}</h2></Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[["Juan Carlos", a.juan], ["Estrella", a.estrella]].map(([name, text], i) => (
              <Reveal key={name} delay={0.08 * i} className="rounded-3xl bg-white p-7 ring-1 ring-ink/10">
                <h3 className="font-[family-name:var(--font-display)] text-3xl">{name}</h3>
                <p className="mt-3 text-lg text-ink-soft">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)]">{a.safetyTitle}</h2>
          <p className="mt-4 text-lg">{a.safety}</p>
          <p className="mt-4 text-ink-soft">{a.lgbtq}</p>
        </Reveal>
      </section>
      <CtaBand d={d} />
    </main>
  );
}
