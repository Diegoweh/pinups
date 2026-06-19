import type { Locale } from "@/data/menu";
import type { Dict } from "@/i18n/dictionaries";
import { SITE } from "@/data/site";

export default function Location({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <section id="ubicacion" className="bg-ink py-20 text-white">
      <div className="container-px grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl tracking-wide text-pin-gold sm:text-5xl">{t.location.title}</h2>
          <dl className="mt-8 space-y-5">
            <div>
              <dt className="text-sm uppercase tracking-wide text-white/50">{t.location.address}</dt>
              <dd className="mt-1 text-lg">
                {SITE.address.street}, {SITE.address.area}
                <br />
                {SITE.address.city} {SITE.address.zip}
              </dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wide text-white/50">{t.location.hours}</dt>
              <dd className="mt-1 text-lg">{SITE.hours[lang]}</dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wide text-white/50">{t.location.phone}</dt>
              <dd className="mt-1 text-lg">{SITE.phoneDisplay}</dd>
            </div>
          </dl>
          <a
            href={SITE.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-pin-red px-6 py-3 font-semibold text-white transition hover:brightness-110"
          >
            {t.location.maps}
          </a>
        </div>
        <div className="min-h-[320px] overflow-hidden rounded-3xl">
          {/* Mapa embebido. Reemplazar src por el embed real de Google Maps del negocio. */}
          <iframe
            title="Mapa Pinup's Fun & Grill"
            src="https://www.google.com/maps?q=Pinups+Fun+Grill+Mazatlan&output=embed"
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
