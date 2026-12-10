import { notFound } from "next/navigation";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { getDictionary, hasLocale, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return pageMetadata(lang, "/resenas", d.pages.resenas.meta);
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const p = d.pages.resenas;
  return (
    <main>
      <div className="bg-sand px-5 pb-6 pt-16 md:px-10 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-[clamp(2.25rem,6vw,4rem)]">{p.title}</h1>
          <p className="mt-4 max-w-prose text-lg text-ink-soft">{p.lead}</p>
        </div>
      </div>
      <ReviewsSection d={d.reviews} />
    </main>
  );
}
