"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/data/menu";
import type { Dict } from "@/i18n/dictionaries";
import CartButton from "@/components/cart/CartButton";
import LangSwitch from "@/components/LangSwitch";

export default function Header({ lang, t }: { lang: Locale; t: Dict }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: `/${lang}#menu`, label: t.nav.menu },
    { href: `/${lang}#experiencia`, label: t.nav.experience },
    { href: `/${lang}#ordenar`, label: t.nav.order },
    { href: `/${lang}#ubicacion`, label: t.nav.visit },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        scrolled ? "bg-ink/95 shadow-lg backdrop-blur" : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <div className="container-px flex items-center justify-between py-3">
        <Link href={`/${lang}`} className="font-display text-2xl tracking-widest text-white">
          PINUP&apos;S
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-white/90 transition hover:text-pin-gold">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitch lang={lang} />
          <CartButton label={t.cta.orderNow} />
        </div>
      </div>
    </header>
  );
}
