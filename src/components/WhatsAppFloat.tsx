"use client";

import { SITE, waLink } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";

export default function WhatsAppFloat({ t }: { t: Dict }) {
  const href = waLink(t.cta.whatsapp + " 🍔");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.cta.whatsapp}
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white shadow-xl transition hover:brightness-105"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-1.1-.5-1.8-1-2.6-2.3-.2-.3.2-.3.5-.9.1-.1 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.7.7-.9 1.6-.6 2.6.5 1.7 1.7 3 3.2 3.9.5.3 1 .5 1.6.6.6.1 1.1.1 1.5-.1.5-.2 1.3-.7 1.4-1.3.1-.3.1-.6 0-.7z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
