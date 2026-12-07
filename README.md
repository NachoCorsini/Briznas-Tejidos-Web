# Briznas · Tejidos artesanales en telar

Web vitrina de **Briznas**, el taller de tejido en telar de Marcelo Corsini en Santa Rosa de Calamuchita, Córdoba. Muestra ponchos, pashminas, mantas y piezas para la casa. No tiene carrito: cada pieza tiene un botón que abre WhatsApp con un mensaje ya escrito.

Hecha con React, Vite, Framer Motion y Lenis.

## Correr en local

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera la web en /dist
npm run preview  # prueba el build
```

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| WhatsApp, email, Instagram y textos de los mensajes | `src/config.js` |
| Piezas de la colección y sus categorías | `src/data/products.js` |
| Líneas de producción (vestir, casa, etc.) | `src/data/lines.js` |
| "Quiénes somos": texto, fotos y video | `src/data/about.js` |
| Fotos | `public/images/` |

Para sumar una pieza, copiá la foto a `public/images/` y agregá un objeto a `PRODUCTS` en `src/data/products.js`.

## Deploy

Está pensada para Vercel: se importa el repo y no hace falta configurar nada. Cada push a `main` publica la web de nuevo.

En otro hosting estático, el comando de build es `npm run build` y la carpeta a publicar es `dist`.
