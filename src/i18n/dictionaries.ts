import type { Locale } from "@/data/menu";

export const locales: Locale[] = ["es", "en"];
export const defaultLocale: Locale = "es";

export const dict = {
  es: {
    nav: { menu: "Menú", experience: "Experiencia", order: "Ordenar", visit: "Visítanos" },
    cta: {
      whatsapp: "Pedir por WhatsApp",
      reserve: "Reservar por WhatsApp",
      orderNow: "Ordenar ahora",
      viewMenu: "Ver menú",
      addToCart: "Agregar",
      added: "Agregado ✓",
    },
    hero: {
      tagline: "Burgers · Mariscos · Música en vivo · Show bar",
      title: "Donde el sabor se vive",
      subtitle:
        "Hamburguesas de top sirloin, mariscos frescos y los mejores cócteles de la Zona Dorada — con música en vivo cada noche.",
      reserve: "Reservar mesa",
      order: "Pedir a domicilio",
    },
    pillars: {
      title: "La experiencia Pinup's",
      ambiance: { t: "Ambiente", d: "Un lugar vibrante en el corazón de la Zona Dorada, para venir con amigos, pareja o familia." },
      music: { t: "Música en vivo", d: "Bandas en vivo de jueves a domingo. Revisa la cartelera de la semana." },
      show: { t: "Show bar", d: "Nuestros bar masters preparan las famosas Pinup Ritas frente a ti." },
      food: { t: "Calidad real", d: "Pan artesanal horneado a diario, top sirloin molido cada día y producto local fresco. Lo hacemos bien." },
    },
    gallery: {
      kicker: "Se ve bueno",
      title: "Y sabe mejor",
      subtitle: "Producto local fresco, preparado al momento. Esto es Pinup's.",
    },
    menu: {
      title: "Nuestro Menú",
      subtitle: "Arma tu pedido y mándalo directo por WhatsApp.",
      placeholderNote: "Menú en actualización — próximamente platillos y precios.",
      from: "desde",
      priceTbd: "Próximamente",
    },
    how: {
      title: "¿Cómo ordenar?",
      s1: { t: "Explora el menú", d: "Navega las categorías y descubre los platillos." },
      s2: { t: "Agrega al carrito", d: "Elige tus favoritos y agrégalos." },
      s3: { t: "Envía por WhatsApp", d: "Revisa tu pedido y mándalo en un toque." },
    },
    delivery: {
      title: "Pide a domicilio",
      ownTitle: "Domicilio propio",
      ownDesc: "Pide directo por WhatsApp y recíbelo en casa. Atención directa de Pinup's.",
      platformsTitle: "También en plataformas",
      platformsDesc: "Encuéntranos también en tus apps favoritas.",
    },
    location: {
      title: "Visítanos",
      address: "Dirección",
      hours: "Horario",
      phone: "Teléfono",
      maps: "Ver en Google Maps",
    },
    cart: {
      title: "Tu pedido",
      empty: "Tu carrito está vacío.",
      emptyHint: "Agrega platillos del menú para empezar.",
      total: "Total estimado",
      send: "Enviar pedido por WhatsApp",
      note: "El total es estimado. Confirmamos disponibilidad y envío por WhatsApp.",
      remove: "Quitar",
      items: "artículos",
      orderHeading: "¡Hola Pinup's! Quiero hacer este pedido:",
    },
    footer: {
      tagline: "El sabor y la fiesta de la Zona Dorada.",
      rights: "Todos los derechos reservados.",
      privacy: "Aviso de privacidad",
    },
  },
  en: {
    nav: { menu: "Menu", experience: "Experience", order: "Order", visit: "Visit us" },
    cta: {
      whatsapp: "Order on WhatsApp",
      reserve: "Reserve on WhatsApp",
      orderNow: "Order now",
      viewMenu: "View menu",
      addToCart: "Add",
      added: "Added ✓",
    },
    hero: {
      tagline: "Burgers · Seafood · Live Music · Show Bar",
      title: "Where flavor comes alive",
      subtitle:
        "Top-sirloin burgers, fresh seafood and the best cocktails in the Golden Zone — with live music every night.",
      reserve: "Book a table",
      order: "Order delivery",
    },
    pillars: {
      title: "The Pinup's experience",
      ambiance: { t: "Atmosphere", d: "A vibrant spot in the heart of the Golden Zone — for friends, dates and family." },
      music: { t: "Live music", d: "Live bands Thursday through Sunday. Check this week's lineup." },
      show: { t: "Show bar", d: "Our bar masters craft the famous Pinup Ritas right in front of you." },
      food: { t: "Real quality", d: "Bread baked daily, top sirloin ground every morning and fresh local produce. We do it right." },
    },
    gallery: {
      kicker: "Looks good",
      title: "Tastes even better",
      subtitle: "Fresh local produce, made to order. This is Pinup's.",
    },
    menu: {
      title: "Our Menu",
      subtitle: "Build your order and send it straight to WhatsApp.",
      placeholderNote: "Menu being updated — dishes and prices coming soon.",
      from: "from",
      priceTbd: "Coming soon",
    },
    how: {
      title: "How to order",
      s1: { t: "Explore the menu", d: "Browse the categories and discover the dishes." },
      s2: { t: "Add to cart", d: "Pick your favorites and add them." },
      s3: { t: "Send on WhatsApp", d: "Review your order and send it in one tap." },
    },
    delivery: {
      title: "Get it delivered",
      ownTitle: "Direct delivery",
      ownDesc: "Order straight through WhatsApp and get it at home. Served directly by Pinup's.",
      platformsTitle: "Also on delivery apps",
      platformsDesc: "Find us on your favorite apps too.",
    },
    location: {
      title: "Visit us",
      address: "Address",
      hours: "Hours",
      phone: "Phone",
      maps: "Open in Google Maps",
    },
    cart: {
      title: "Your order",
      empty: "Your cart is empty.",
      emptyHint: "Add dishes from the menu to get started.",
      total: "Estimated total",
      send: "Send order on WhatsApp",
      note: "Total is an estimate. We confirm availability and delivery on WhatsApp.",
      remove: "Remove",
      items: "items",
      orderHeading: "Hi Pinup's! I'd like to place this order:",
    },
    footer: {
      tagline: "The flavor and the party of the Golden Zone.",
      rights: "All rights reserved.",
      privacy: "Privacy notice",
    },
  },
} as const;

export type Dict = (typeof dict)[Locale];
