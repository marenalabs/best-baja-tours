import { notFound } from "next/navigation";
import { getDictionary, hasLocale, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };
import { CtaBand } from "@/components/site/sections";
import { FaqList } from "@/components/site/faq-list";

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return { ...pageMetadata(lang, "/preguntas", d.pages.preguntas.meta), description: d.faqPage.lead };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDictionary(lang);
  return (
    <main>
      <section className="bg-sand px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-[clamp(2.25rem,6vw,4.25rem)]">{d.pages.preguntas.title}</h1>
          <p className="mb-8 mt-4 text-lg text-ink-soft">{d.faqPage.lead}</p>
          <FaqList items={d.faqPage.items} />
        </div>
      </section>
      <CtaBand d={d} />
    </main>
  );
}
