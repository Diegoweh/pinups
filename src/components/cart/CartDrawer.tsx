"use client";

import { useCart } from "./CartProvider";
import { SITE, waLink } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";

const money = (n: number) => `$${n.toLocaleString("es-MX")}`;

export default function CartDrawer({ t }: { t: Dict }) {
  const { lines, total, open, setOpen, setQty, remove, clear, count } = useCart();

  function buildMessage(): string {
    const head = t.cart.orderHeading;
    const items = lines
      .map((l) => `• ${l.qty}× ${l.name}${l.price ? ` — ${money(l.price * l.qty)}` : ""}`)
      .join("\n");
    const totalLine = total > 0 ? `\n\n${t.cart.total}: ${money(total)}` : "";
    return `${head}\n\n${items}${totalLine}`;
  }

  function send() {
    if (count === 0) return;
    window.open(waLink(buildMessage()), "_blank");
  }

  return (
    <>
      {/* overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden
      />
      {/* drawer */}
      <aside
        role="dialog"
        aria-label={t.cart.title}
        aria-modal="true"
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-display text-2xl tracking-wide">{t.cart.title}</h2>
          <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1 hover:bg-ink/10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {count === 0 ? (
            <div className="mt-16 text-center text-ink/60">
              <p className="text-lg font-semibold">{t.cart.empty}</p>
              <p className="mt-1 text-sm">{t.cart.emptyHint}</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((l) => (
                <li key={l.id} className="flex items-center gap-3 rounded-xl bg-white/70 p-3">
                  <div className="flex-1">
                    <p className="font-semibold leading-tight">{l.name}</p>
                    {l.price > 0 ? (
                      <p className="text-sm text-ink/60">{money(l.price)}</p>
                    ) : (
                      <p className="text-sm italic text-ink/40">{t.menu.priceTbd}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setQty(l.id, l.qty - 1)} className="h-7 w-7 rounded-full bg-ink/10 font-bold">−</button>
                    <span className="w-5 text-center font-semibold">{l.qty}</span>
                    <button onClick={() => setQty(l.id, l.qty + 1)} className="h-7 w-7 rounded-full bg-ink/10 font-bold">+</button>
                  </div>
                  <button onClick={() => remove(l.id)} aria-label={t.cart.remove} className="text-ink/40 hover:text-pin-red">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {count > 0 && (
          <footer className="border-t border-ink/10 px-5 py-4">
            {total > 0 && (
              <div className="mb-2 flex items-center justify-between text-lg font-bold">
                <span>{t.cart.total}</span>
                <span>{money(total)}</span>
              </div>
            )}
            <button
              onClick={send}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white shadow-md transition hover:brightness-105"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.6.2-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.9-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z" />
                <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
              </svg>
              {t.cart.send}
            </button>
            <p className="mt-2 text-center text-xs text-ink/50">{t.cart.note}</p>
            <button onClick={clear} className="mt-2 w-full text-center text-xs text-ink/40 underline">
              {t.cart.remove} ({count} {t.cart.items})
            </button>
          </footer>
        )}
      </aside>
    </>
  );
}
