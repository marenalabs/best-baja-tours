import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Figtree, Young_Serif } from "next/font/google";
import "../globals.css";
import { ContactDock } from "@/components/contact-dock";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { LOCALES, getDictionary, hasLocale } from "@/lib/i18n";
import { SITE_URL, localBusinessJsonLd } from "@/lib/brand";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const youngSerif = Young_Serif({ variable: "--font-young-serif", subsets: ["latin"], weight: "400", display: "swap" });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: d.meta.title,
    description: d.meta.description,
    alternates: { canonical: `/${lang}`, languages: { en: "/en", es: "/es", "x-default": "/en" } },
    openGraph: { locale: lang === "es" ? "es_MX" : "en_US", alternateLocale: lang === "es" ? "en_US" : "es_MX" },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDictionary(lang);

  return (
    <html lang={lang} className={`${figtree.variable} ${youngSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col pb-[4.5rem] md:pb-0">
        <SiteHeader lang={lang} d={d.header} nav={d.nav} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd(lang)).replace(/</g, "\\u003c") }} />
        <div className="flex-1">{children}</div>
        <SiteFooter lang={lang} d={d.footer} nav={d.nav} wa={d.dock.generalWa} />
        <ContactDock d={d.dock} tours={d.tours} />
      </body>
    </html>
  );
}
