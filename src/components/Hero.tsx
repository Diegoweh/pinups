import type { Locale } from "@/data/menu";
import type { Dict } from "@/i18n/dictionaries";
import { SITE, waLink } from "@/data/site";

export default function Hero({ lang, t }: { lang: Locale; t: Dict }) {
  const reserveMsg =
    lang === "es"
      ? "¡Hola Pinup's! Quiero reservar una mesa 🍽️"
      : "Hi Pinup's! I'd like to book a table 🍽️";

  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden">
      {/* Fondo: reemplazar por foto real de ambiente/platillo (06_ASSETS/Fotos). */}
      <div
        className="absolute inset-0 bg-ink"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,16,12,.55), rgba(20,16,12,.75)), url('/img/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      <div className="container-px relative z-10 text-center text-white">
        <p className="mb-3 font-semibold uppercase tracking-[0.25em] text-pin-gold">{t.hero.tagline}</p>
        <h1 className="font-display text-5xl leading-none tracking-wide sm:text-7xl md:text-8xl">
          {t.hero.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">{t.hero.subtitle}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waLink(reserveMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-pin-red px-7 py-3 font-semibold text-white shadow-lg transition hover:brightness-110 sm:w-auto"
          >
            {t.hero.reserve}
          </a>
          <a
            href={`/${lang}#menu`}
            className="w-full rounded-full border-2 border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-ink sm:w-auto"
          >
            {t.hero.order}
          </a>
        </div>
        <p className="mt-6 text-sm text-white/70">{SITE.hours[lang]}</p>
      </div>
    </section>
  );
}
