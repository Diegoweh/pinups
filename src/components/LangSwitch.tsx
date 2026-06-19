"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/data/menu";

export default function LangSwitch({ lang }: { lang: Locale }) {
  const pathname = usePathname() || `/${lang}`;
  const other: Locale = lang === "es" ? "en" : "es";
  const target = pathname.replace(/^\/(es|en)/, `/${other}`);
  return (
    <Link
      href={target}
      className="rounded-full border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-white/10"
      aria-label={`Switch to ${other.toUpperCase()}`}
    >
      {other}
    </Link>
  );
}
