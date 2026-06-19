# Pinup's Web — Instrucciones para Diego

**Tu objetivo en esta entrega es UNO solo:** subir este proyecto a **Git** y conectarlo a **Vercel** para tener un **dominio de pruebas** en vivo (`*.vercel.app`).

> ⚠️ **No hay que construir nada todavía.** El desarrollo del sitio lo vamos a hacer en conjunto (Zeta + Claude) iterando sobre ese preview. Solo necesitamos la URL viva con redeploy automático en cada push. El proyecto ya compila (`next build` ✓).

---

## Qué es esto

Sitio de Pinup's en **Next.js 14 (App Router) + TypeScript + Tailwind**, bilingüe ES/EN, con carrito → WhatsApp (mismo enfoque que `jimmysmzt.com`, pero con render estático/SSG para SEO). Todo está en esta carpeta.

## Requisitos

- Node.js 18.18+ o 20+ (recomendado 20).
- Cuenta de GitHub (o GitLab).
- Cuenta de Vercel (puede ser login con GitHub).

## 1) Correr en local (opcional, para confirmar)

```bash
npm install
npm run dev      # http://localhost:3000  → redirige a /es
```

Rutas: `/es` (default) y `/en`.

## 2) Subir a Git

Desde esta carpeta (`pinups-web/`):

```bash
git init
git add .
git commit -m "Pinup's web — scaffold inicial (Proyecta + Claude)"
# crea un repo vacío en GitHub (ej. proyecta/pinups-web) y luego:
git remote add origin git@github.com:<org>/pinups-web.git
git branch -M main
git push -u origin main
```

`node_modules` y `.next` ya están en `.gitignore`, no se suben.

## 3) Conectar a Vercel (dominio de pruebas)

**Opción A — Dashboard (recomendada):**
1. vercel.com → **Add New… → Project** → importa el repo `pinups-web`.
2. Framework Preset: **Next.js** (autodetecta). Build: `next build`. Root: la carpeta del proyecto.
3. **Deploy.** Vercel te da una URL `https://pinups-web-xxxx.vercel.app` → **ese es el dominio de pruebas.**

**Opción B — CLI:**
```bash
npx vercel          # login + link, genera preview URL
npx vercel --prod   # publica en la URL de producción del proyecto (sigue siendo *.vercel.app hasta poner dominio real)
```

## 4) Lo que necesitamos de ti al terminar

- **La URL `*.vercel.app`** (pásamela a Zeta).
- **Invitar a Zeta** (`zerecerog@gmail.com`) al proyecto en Vercel para que tenga acceso.
- Dejar el **deploy automático activo**: cada push a `main` debe generar un nuevo deploy (Vercel lo hace solo con la integración Git). Así iteramos sobre la misma URL.

---

## Pendientes que NO bloquean el deploy

Estos los resolvemos después, ya con el preview arriba. El sitio funciona con placeholders mientras tanto:

- **Menú de comida**: hoy son placeholders (`Burger 1`, `Pasta 1`, …) en `src/data/menu.ts`. Bebidas, cócteles, postres y kids ya están con datos reales.
- **WhatsApp de pedidos**: confirmar número en `src/data/site.ts` (hoy `526692506360`).
- **Links de plataformas**: Uber Eats / Rappi / DiDi en `src/data/site.ts` (hoy `#`).
- **Imágenes finales**: `hero.jpg` y galería ya están con fotos reales optimizadas; falta `og-image.jpg` definitiva si se quiere otra.
- **Dominio real** (`pinupsfungrill.com`): se conecta en Vercel cuando se apruebe pasar a producción.

## Estructura (referencia)

```
src/
  app/            layout (html/fuentes/cart) · / → /es · [lang]/ (es,en SSG + OG)
  components/     Header, Hero, Pillars, Gallery, Menu, HowToOrder, Delivery, Location, Footer, WhatsAppFloat, cart/
  data/           site.ts (contacto/WhatsApp/plataformas) · menu.ts (menú bilingüe)
  i18n/           dictionaries.ts (textos ES/EN)
public/img/       hero.jpg, og-image.jpg, gallery/
```

Dudas técnicas: están documentadas en `README.md`. El resto del contexto del proyecto, en `26_PINUPS/_LEEME.md`.
