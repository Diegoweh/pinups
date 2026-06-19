// Configuración global del sitio. Fuente de verdad para datos de contacto, WhatsApp y plataformas.
// ⚠️ Confirmar con Zeta: número de WhatsApp de pedidos y URLs de plataformas.

export const SITE = {
  name: "Pinup's Fun & Grill",
  domain: "https://pinupsfungrill.com",
  // WhatsApp en formato internacional sin signos (México: 52 + 10 dígitos).
  // 669 250 6360 -> 526692506360. Confirmar si pedidos usan otra línea.
  whatsappNumber: "526692506360",
  whatsappDisplay: "+52 669 250 6360",
  phoneDisplay: "(669) 250 6360",
  address: {
    street: "Av. Gaviotas 404, L1",
    area: "Zona Dorada",
    city: "Mazatlán, Sinaloa",
    zip: "82110",
    country: "México",
    mapsUrl: "https://maps.google.com/?q=Pinups+Fun+Grill+Mazatlan",
  },
  hours: {
    es: "Mar–Dom · 1:00 PM – 11:30 PM",
    en: "Tue–Sun · 1:00 PM – 11:30 PM",
  },
  social: {
    instagram: "https://instagram.com/pinupsfungrill",
    facebook: "https://facebook.com/pinupsfungrill",
    instagramHandle: "@pinupsfungrill",
  },
  // Domicilio propio = canal principal (WhatsApp). Plataformas = secundario.
  // ⚠️ Reemplazar con las URLs reales de cada plataforma.
  platforms: [
    { name: "Uber Eats", url: "#", color: "#06c167" },
    { name: "Rappi", url: "#", color: "#ff441f" },
    { name: "DiDi Food", url: "#", color: "#ff7d41" },
  ],
} as const;

// Construye un enlace wa.me con mensaje pre-cargado.
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
