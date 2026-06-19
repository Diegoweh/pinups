# Pinup's Fun & Grill — sitio web

Sitio bilingüe (ES/EN) orientado a conversión: **reservas y pedidos a domicilio por WhatsApp**, con carrito que arma el pedido y lo manda por WhatsApp (mismo modelo probado en `jimmysmzt.com`).

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS**
- Render estático (SSG) por idioma → SEO + OG tags (mejora vs. el SPA de Jimmy's)
- Deploy objetivo: **Vercel**

## Correr en local

```bash
npm install
npm run dev      # http://localhost:3000  (redirige a /es)
npm run build    # build de producción
```

Rutas: `/es` (default) y `/en`.

## Estructura

```
src/
  app/
    layout.tsx          # root: <html>/<body> + CartProvider + metadata base
    page.tsx            # redirige / -> /es
    [lang]/
      layout.tsx        # metadata/OG por idioma, Header/Footer/WhatsApp/Cart, generateStaticParams (es,en)
      page.tsx          # home: Hero, Pillars, Menu, HowToOrder, Delivery, Location
  components/
    Header, Hero, Pillars, Menu, HowToOrder, Delivery, Location, Footer
    WhatsAppFloat, LangSwitch, HtmlLang
    cart/ CartProvider (localStorage), CartButton, CartDrawer
  data/
    site.ts             # WhatsApp, dirección, horarios, plataformas
    menu.ts             # menú bilingüe (comida = placeholders, resto real)
  i18n/
    dictionaries.ts     # textos UI es/en
```

## Carrito → WhatsApp

`CartProvider` persiste en `localStorage` (clave `pinups-cart`). `CartDrawer` arma un mensaje con los items y abre `wa.me/<numero>?text=...`. Sin backend ni pasarela de pago.

## Pendientes antes de publicar (⚠️ en el código)

- **`src/data/site.ts`**: confirmar número de WhatsApp de pedidos y URLs reales de Uber Eats / Rappi / DiDi.
- **`src/data/menu.ts`**: reemplazar placeholders de COMIDA (Burger 1…, etc.) por el menú real con precios; confirmar 4 precios marcados.
- **Imágenes** en `/public/img/`: `hero.jpg` (ambiente), fotos de platillos, y `/public/og-image.jpg` (1200×630) para previews al compartir. Usar `06_ASSETS/Fotos` (las `DSC_*` están en alta).
- **Tipografías**: integrar Bebas Neue + Rushen Curvy vía `next/font/local` (archivos en `06_ASSETS/Tipografías`).
- **Paleta**: confirmar colores oficiales en `tailwind.config.ts` (`pin.red/pink/gold`).
- **Analytics**: agregar GA4 (como Jimmy's) cuando exista el ID.
- **Cartelera música en vivo**: definir fuente y, si se quiere, sección dinámica.
