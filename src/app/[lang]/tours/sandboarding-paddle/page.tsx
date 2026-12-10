import { notFound } from "next/navigation";
import { getDictionary, hasLocale, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };
import { TourPage } from "@/components/site/tour-page";

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return { ...pageMetadata(lang, "/tours/sandboarding-paddle", d.tours["sandboarding-paddle"].full), description: d.tourDetail["sandboarding-paddle"].lead };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDictionary(lang);
  return <TourPage lang={lang} slug="sandboarding-paddle" d={d} />;
}
