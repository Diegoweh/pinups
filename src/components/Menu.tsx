"use client";

import { useState } from "react";
import type { Locale } from "@/data/menu";
import { MENU } from "@/data/menu";
import type { Dict } from "@/i18n/dictionaries";
import { useCart } from "@/components/cart/CartProvider";

const money = (n: number) => `$${n.toLocaleString("es-MX")}`;

export default function Menu({ lang, t }: { lang: Locale; t: Dict }) {
  const [active, setActive] = useState(MENU[0].id);
  const { add } = useCart();
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const cat = MENU.find((c) => c.id === active) ?? MENU[0];

  function handleAdd(itemId: string, name: string, price: number | null) {
    add({ id: itemId, name, price });
    setJustAdded(itemId);
    setTimeout(() => setJustAdded((v) => (v === itemId ? null : v)), 1200);
  }

  return (
    <section id="menu" className="bg-cream py-20">
      <div className="container-px">
        <h2 className="text-center font-display text-4xl tracking-wide text-pin-red sm:text-5xl">{t.menu.title}</h2>
        <p className="mt-2 text-center text-ink/70">{t.menu.subtitle}</p>

        {/* Tabs de categoría */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {MENU.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === c.id ? "bg-pin-red text-white shadow" : "bg-white text-ink/70 hover:bg-ink/5"
              }`}
            >
              {c.name[lang]}
            </button>
          ))}
        </div>

        {/* Nota de categoría / placeholder */}
        {(cat.note || cat.placeholder) && (
          <p className="mt-6 text-center text-sm italic text-ink/55">
            {cat.placeholder ? t.menu.placeholderNote : cat.note?.[lang]}
          </p>
        )}

        {/* Items */}
        <div className="mx-auto mt-6 grid max-w-4xl gap-4 sm:grid-cols-2">
          {cat.items.map((it) => (
            <div key={it.id} className="flex items-start justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm">
              <div className="min-w-0">
                <h3 className="font-display text-xl tracking-wide text-ink">{it.name[lang]}</h3>
                {it.desc && <p className="mt-1 text-sm text-ink/60">{it.desc[lang]}</p>}
                <p className="mt-2 font-semibold text-pin-red">
                  {it.price != null ? (
                    <>
                      {it.priceNote ? `${money(it.price)} · ${it.priceNote[lang]}` : money(it.price)}
                    </>
                  ) : (
                    <span className="italic text-ink/40">{t.menu.priceTbd}</span>
                  )}
                </p>
              </div>
              <button
                onClick={() => handleAdd(it.id, it.name[lang], it.price)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  justAdded === it.id ? "bg-pin-gold text-ink" : "bg-ink text-white hover:bg-pin-red"
                }`}
              >
                {justAdded === it.id ? t.cta.added : t.cta.addToCart}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
