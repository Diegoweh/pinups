# Deploy a Vercel (preview o producción)

El proyecto ya está listo y compila (`next build` ✓). El deploy necesita login de Vercel,
por eso lo corre Zeta o Diego una sola vez. Toma ~1 minuto.

## Opción A — CLI (la más rápida)

Desde la carpeta del proyecto (`26_PINUPS/05_WEB/pinups-web`):

```bash
npm install            # solo la primera vez
npx vercel             # preview: pide login (GitHub/email) la 1ª vez y te da una URL
# para publicar a producción:
npx vercel --prod
```

La primera corrida hace login y vincula el proyecto; las siguientes solo redeployan.

## Opción B — Git + integración Vercel

1. Sube la carpeta `pinups-web/` a un repo (GitHub/GitLab).
2. En vercel.com → New Project → importa el repo.
3. Framework: **Next.js** (autodetectado). Build: `next build`. Cada push genera un preview.

## Después del primer deploy

- Configurar el dominio (`pinupsfungrill.com`) en Vercel cuando se apruebe pasar a producción.
- Agregar variable de Analytics (GA4) si se quiere medir, como en jimmysmzt.com.
