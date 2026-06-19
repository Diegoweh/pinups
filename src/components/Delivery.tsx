"use client";

import type { Dict } from "@/i18n/dictionaries";
import { SITE, waLink } from "@/data/site";

export default function Delivery({ t }: { t: Dict }) {
  const msg = "🛵 " + t.cta.whatsapp;
  return (
    <section className="bg-cream py-20">
      <div className="container-px">
        <h2 className="text-center font-display text-4xl tracking-wide text-pin-red sm:text-5xl">
          {t.delivery.title}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Domicilio propio — destacado */}
          <div className="flex flex-col justify-between rounded-3xl bg-ink p-8 text-white">
            <div>
              <h3 className="font-display text-3xl tracking-wide text-pin-gold">{t.delivery.ownTitle}</h3>
              <p className="mt-3 text-white/80">{t.delivery.ownDesc}</p>
            </div>
            <a
              href={waLink(msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:brightness-105"
            >
              {t.cta.whatsapp}
            </a>
          </div>
          {/* Plataformas — secundario */}
          <div className="rounded-3xl border border-ink/10 bg-white p-8">
            <h3 className="font-display text-2xl tracking-wide text-ink">{t.delivery.platformsTitle}</h3>
            <p className="mt-2 text-sm text-ink/60">{t.delivery.platformsDesc}</p>
            <div className="mt-5 flex flex-col gap-3">
              {SITE.platforms.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-ink/10 px-4 py-3 font-semibold text-ink transition hover:bg-ink/5"
                >
                  <span>{p.name}</span>
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: p.color }} aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
