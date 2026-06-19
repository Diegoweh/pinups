import { dict, locales } from "@/i18n/dictionaries";
import type { Locale } from "@/data/menu";
import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import Gallery from "@/components/Gallery";
import Menu from "@/components/Menu";
import HowToOrder from "@/components/HowToOrder";
import Delivery from "@/components/Delivery";
import Location from "@/components/Location";

export default function Home({ params }: { params: { lang: Locale } }) {
  const lang = locales.includes(params.lang) ? params.lang : "es";
  const t = dict[lang];
  return (
    <>
      <Hero lang={lang} t={t} />
      <Pillars t={t} />
      <Gallery t={t} />
      <Menu lang={lang} t={t} />
      <HowToOrder t={t} />
      <Delivery t={t} />
      <Location lang={lang} t={t} />
    </>
  );
}
