"use client";

import { useEffect } from "react";
import type { Locale } from "@/data/menu";

// Ajusta <html lang> en cliente según la ruta de idioma (es / en).
export default function HtmlLang({ lang }: { lang: Locale }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
