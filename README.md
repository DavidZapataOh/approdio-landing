# Approdio · Landing (approdio.com)

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + framer-motion (solo el mazo de swipe). Fuentes Figtree y Geist Mono con next/font (autohospedadas en build).

## Correr
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start -- -p 3099
```

## Desplegar en Vercel Pro
Importar esta carpeta como proyecto (framework Next.js, sin variables de entorno). Dominio: approdio.com.

## Estructura
- app/components: Nav, Hero, SwipeDemo (demo interactiva con comprobante SHA-256 en vivo), HowItWorks, GlassBox, Pricing (calculadora prepago), Closing (FAQ, CTA final, footer)
- public/images: hero-editorial.png, chapter-calm.png, door-horizon.png (Higgsfield, GPT Image 2.6, riso Vino + Guayaba), og.jpg
- public/brand: logo, favicons y manifest oficiales del Brand Kit
- DESIGN.md / PRODUCT.md: contexto de Impeccable (copia de /workspace/approdio-branding/impeccable)
- COPY-STRATEGY.md: análisis psicológico y matriz de copys
- previews/: capturas verificadas (desktop 1440, mobile 390)

## Pendientes antes de publicar
- Conectar los CTA a la app real (/registro) y el pago a Wompi.
- Reemplazar las páginas /privacidad y /terminos (hoy son marcadores honestos) por los textos legales finales.
