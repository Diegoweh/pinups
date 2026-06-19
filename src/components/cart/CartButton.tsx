"use client";

import { useCart } from "./CartProvider";

export default function CartButton({ label }: { label: string }) {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      aria-label={label}
      className="relative inline-flex items-center gap-2 rounded-full bg-pin-red px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M6 6h15l-1.5 9h-12z" />
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M6 6 5 3H2" />
      </svg>
      <span className="hidden sm:inline">{label}</span>
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pin-gold px-1 text-xs font-bold text-ink">
          {count}
        </span>
      )}
    </button>
  );
}
