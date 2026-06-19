import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dict, locales } from "@/i18n/dictionaries";
import type { Locale } from "@/data/menu";
import { SITE } from "@/data/site";
import HtmlLang from "@/components/HtmlLang";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CartDrawer from "@/components/cart/CartDrawer";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const meta = {
  es: {
    title: "Pinup's Fun & Grill | Burgers, Mariscos y Música en Vivo en Mazatlán",
    description:
      "Hamburguesas de top sirloin, mariscos frescos, las famosas Pinup Ritas y música en vivo en la Zona Dorada de Mazatlán. Pide a domicilio por WhatsApp.",
  },
  en: {
    title: "Pinup's Fun & Grill | Burgers, Seafood & Live Music in Mazatlán",
    description:
      "Top-sirloin burgers, fresh seafood, the famous Pinup Ritas and live music in the Golden Zone of Mazatlán. Order delivery via WhatsApp.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: { lang: Locale };
}): Promise<Metadata> {
  const lang = locales.includes(params.lang) ? params.lang : "es";
  const m = meta[lang];
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { es: "/es", en: "/en" },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: `${SITE.domain}/${lang}`,
      siteName: SITE.name,
      locale: lang === "es" ? "es_MX" : "en_US",
      type: "website",
      // ⚠️ Agregar imagen OG real en /public/og-image.jpg (1200×630).
      images: ["/og-image.jpg"],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { lang: Locale };
}) {
  if (!locales.includes(params.lang)) notFound();
  const lang = params.lang;
  const t = dict[lang];

  return (
    <>
      <HtmlLang lang={lang} />
      <Header lang={lang} t={t} />
      <main>{children}</main>
      <Footer lang={lang} t={t} />
      <WhatsAppFloat t={t} />
      <CartDrawer t={t} />
    </>
  );
}
