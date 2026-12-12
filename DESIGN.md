---
name: Approdio
version: 1.1 (dic 2026)
mode: light-warm
color_space: oklch
tokens:
  color:
    guayaba: "oklch(65.8% 0.195 13.3)"
    guayaba-700: "oklch(54.4% 0.182 13.9)"
    guayaba-100: "oklch(93.8% 0.029 7.1)"
    vino: "oklch(22.2% 0.042 3.3)"
    vino-700: "oklch(37.8% 0.055 0.9)"
    vino-500: "oklch(54.3% 0.044 2.6)"
    hueso: "oklch(97.5% 0.010 72.7)"
    arena: "oklch(93.9% 0.019 72.6)"
    arena-300: "oklch(88.7% 0.028 70.9)"
    mostaza: "oklch(80.6% 0.147 79.0)"
    exito: "oklch(52.2% 0.094 160.4)"
    error: "oklch(50.0% 0.182 29.5)"
    info: "oklch(49.3% 0.089 244.2)"
  font: { sans: "Figtree", mono: "Geist Mono" }
  radius: { sm: 8px, md: 12px, lg: 20px, card: 28px, full: 9999px }
  spacing_base: 4px
  motion: { ease: "cubic-bezier(0.16, 1, 0.3, 1)", fast: 120ms, base: 200ms, card: 280ms, slow: 420ms }
---

# DESIGN.md · Approdio (dirección Guayaba)

Sistema visual compartido para construir el frontend con Impeccable. Modo principal: **claro cálido** (fondo hueso, superficies arena). Nunca `#000000` ni `#FFFFFF` puros: el texto más oscuro es Vino y el fondo más claro es Hueso.

## 1. Color

| Token | HEX | RGB | OKLCH | CMYK aprox. |
|---|---|---|---|---|
| guayaba | #F0506E | 240 80 110 | `oklch(65.8% 0.195 13.3)` | 0/67/54/6 |
| guayaba-700 | #C2304F | 194 48 79 | `oklch(54.4% 0.182 13.9)` | 0/75/59/24 |
| guayaba-100 | #FDE3E7 | 253 227 231 | `oklch(93.8% 0.029 7.1)` | 0/10/9/1 |
| vino | #2B1219 | 43 18 25 | `oklch(22.2% 0.042 3.3)` | 0/58/42/83 |
| vino-700 | #5A3540 | 90 53 64 | `oklch(37.8% 0.055 0.9)` | 0/41/29/65 |
| vino-500 | #86656D | 134 101 109 | `oklch(54.3% 0.044 2.6)` | 0/25/19/47 |
| hueso | #FBF6F0 | 251 246 240 | `oklch(97.5% 0.010 72.7)` | 0/2/4/2 |
| arena | #F3E9DD | 243 233 221 | `oklch(93.9% 0.019 72.6)` | 0/4/9/5 |
| arena-300 | #E6D7C6 | 230 215 198 | `oklch(88.7% 0.028 70.9)` | 0/7/14/10 |
| mostaza | #F2B33D | 242 179 61 | `oklch(80.6% 0.147 79.0)` | 0/26/75/5 |
| exito | #2E7A57 | 46 122 87 | `oklch(52.2% 0.094 160.4)` | 62/0/29/52 |
| error | #B42318 | 180 35 24 | `oklch(50.0% 0.182 29.5)` | 0/81/87/29 |
| info | #2F6690 | 47 102 144 | `oklch(49.3% 0.089 244.2)` | 67/29/0/44 |

CMYK calculado por fórmula; para impresión hay que pedir prueba de color a la imprenta. Pantone no está definido.

### Roles
- **Guayaba (#F0506E)** es el color de marca y de acción: botón principal, punto de aviso, swipe a la derecha y celebraciones. Es escaso a propósito: un elemento coral por pantalla como máximo, salvo estados de éxito del swipe.
- **Texto sobre Guayaba siempre en Vino** (5,05:1). Hueso sobre Guayaba da 3,22:1 y solo sirve para texto grande (≥24 px, o ≥18,66 px en negrita) o íconos.
- **Guayaba 700 (#C2304F)** es la versión de coral para texto y enlaces sobre fondo claro (5,10:1) y para el anillo de foco.
- **Vino** para texto, logotipo e íconos. **Vino 700** para texto secundario (9,68:1). **Vino 500** solo para texto terciario o de ayuda (4,77:1, AA justo).
- **Mostaza** solo para logros y rachas, siempre con texto Vino.
- Éxito, error e información son estados, nunca decoración. El error es rojo ladrillo (#B42318) para no confundirlo con el coral de marca.
- Los neutros están teñidos hacia el cálido (tono 72°), como pide Impeccable para dar cohesión.

### Contraste WCAG 2.2 (calculado)
| Combinación | Ratio | Nivel |
|---|---|---|
| vino sobre hueso | 16.24:1 | AAA |
| vino sobre arena | 14.55:1 | AAA |
| vino-700 sobre hueso | 9.68:1 | AAA |
| vino-500 sobre hueso | 4.77:1 | AA |
| vino sobre guayaba | 5.05:1 | AA |
| hueso sobre guayaba | 3.22:1 | Solo texto grande / UI (≥3:1) |
| guayaba sobre hueso | 3.22:1 | Solo texto grande / UI (≥3:1) |
| guayaba-700 sobre hueso | 5.10:1 | AA |
| hueso sobre guayaba-700 | 5.10:1 | AA |
| vino sobre mostaza | 9.38:1 | AAA |
| hueso sobre vino | 16.24:1 | AAA |
| guayaba sobre vino | 5.05:1 | AA |
| exito sobre hueso | 4.84:1 | AA |
| error sobre hueso | 6.12:1 | AA |
| vino sobre guayaba-100 | 14.39:1 | AAA |

## 2. Tipografía
- **Figtree** (Google Fonts, OFL, variable 300–900) para todo: titulares en 700–800 y UI en 450–600. Se autohospeda con `next/font`, cargando solo los pesos que se usan.
- **Geist Mono** solo para datos: número de comprobante, IDs y cifras tabuladas. Nunca como disfraz de "técnico" (regla de Impeccable).
- Cifras: `font-variant-numeric: tabular-nums` en precios, conteos y tableros.
- No usar fuentes reflejo: Inter, Fraunces, Syne, DM, Outfit, IBM Plex, Space Grotesk ni Playfair.

| Rol | Tamaño / interlínea | Peso | Tracking |
|---|---|---|---|
| Display (landing) | 40 px / 1,05 (hasta 56 px en desktop) | 800 | -0,03 em |
| H1 | 32 px / 1,1 | 750 | -0,02 em |
| H2 | 24 px / 1,2 | 700 | -0,015 em |
| H3 | 20 px / 1,3 | 650 | 0 |
| Cuerpo grande | 18 px / 1,55 | 450 | 0 |
| Cuerpo | 16 px / 1,55 | 450 | 0 |
| Etiqueta / botón | 14 px / 1,3 | 600 | 0,005 em |
| Leyenda | 13 px / 1,4 | 500 | 0 |

Medida de lectura de 65–75 caracteres; nunca por debajo de 16 px en texto corrido en móvil.

## 3. Espaciado, radios y elevación
- Base de 4 px: 4, 8, 12, 16, 20, 24, 32, 40, 56, 72. Grupos apretados y separación generosa entre bloques; más espacio arriba de un título que abajo.
- Radios: 8 (inputs, chips), 12 (botones), 20 (tarjetas y hojas), 28 (tarjeta de swipe), full (avatar y punto de aviso).
- Elevación con sombras teñidas de vino y desplazamiento real (nunca halos de color): e1 para listas, e2 para hojas y menús, e3 solo para la tarjeta de swipe activa.
- Zonas táctiles de 44 × 44 px como mínimo.

## 4. Componentes clave
- **Botón principal:** fondo Guayaba, texto Vino 600, radio 12, alto 52 px en móvil. Presionado: Guayaba 700 con texto Hueso (5,10:1). Deshabilitado: Arena 300 con texto Vino 500.
- **Botón secundario:** borde Vino 1,5 px, texto Vino, fondo transparente.
- **Chip de coincidencia:** fondo Arena, texto Vino 700, ícono de check en Éxito (salario, ciudad, modalidad).
- **Comprobante de envío:** tarjeta Hueso con borde Arena 300, número en Geist Mono, hora en zona America/Bogota.
- **Punto de aviso:** círculo Guayaba de 8–10 px sobre íconos y pestañas; es el mismo punto del logo y es el activo distintivo de la marca.
- **Íconos:** una sola librería de trazo (p. ej. Lucide o Phosphor) a 1,75 px y extremos redondeados. Nada de emojis como íconos.

## 5. Tarjeta de swipe-to-apply (estados)
| Estado | Visual | Movimiento |
|---|---|---|
| Reposo | Tarjeta Hueso, radio 28, sombra e3, dos tarjetas detrás en Arena al 96 % y 92 % de escala | — |
| Arrastre | Rota hasta ±15° en proporción a dragX (el mismo ángulo del gesto de la marca), translateX = dedo | transform/opacity en GPU a 60 fps |
| Umbral derecha (>35 % del ancho) | Sello "Postular" en Guayaba con texto Vino; el punto de aviso aparece en la esquina | Escala 1 → 1,04 en 120 ms |
| Umbral izquierda | Sello "Ahora no" en Vino 500 | Igual |
| Confirmado derecha | La tarjeta sale a +15° y 140 % del ancho | 280 ms, ease-out-expo |
| Enviando | Pastilla con el estado del agente (Rive) en la parte inferior | Bucle suave |
| Enviada | Pantalla breve "Listo. Quedó enviada." con comprobante | Punto de aviso que late una vez |
| Deshacer | Botón "Deshacer" 5 s tras cada swipe | La tarjeta vuelve con resorte suave |
| Error | Borde Error y texto "No pudimos enviarla. Te devolvemos el crédito." | Sin sacudidas agresivas |
| Cargando | Esqueleto Arena sin brillo animado | — |

## 6. Movimiento y Rive
- Un momento con autor: **el punto de aviso**. Todo lo demás es sobrio.
- Easing `cubic-bezier(0.16, 1, 0.3, 1)`; duraciones 120 / 200 / 280 / 420 ms. Con `prefers-reduced-motion` se reemplaza por fundidos de 120 ms.
- Rive (`@rive-app/react-canvas`), máquinas de estado:
  1. **aviso-dot**: estados idle, ping (llega una respuesta: escala 1 → 1,35 → 1 en 420 ms, una sola vez) y count (número). Entrada: trigger `ping`, número `count`.
  2. **swipe-card-stamp**: entrada número `dragX` (-1 a 1) y trigger `commit`. El sello rota con la tarjeta hasta 15° y el punto coral "salta" a la esquina al confirmar.
  3. **agent-status**: estados pensando → postulando → enviada → falló. La a del logo se dibuja con el anillo como barra de progreso y el punto se enciende en "enviada".
  4. **first-application**: celebración de la primera postulación: el punto sale del logo, recorre la pantalla y se convierte en el comprobante. Máximo 1,2 s y una sola vez por usuario.
- Archivos .riv por debajo de 60 KB cada uno; artboards de 1:1 para el punto y la a y de 3:4 para la tarjeta.

## 7. Imagen (Higgsfield)
- Fotografía cálida de luz natural, materiales táctiles (lino, papel, cerámica), 100 % sin rostros: manos, mangas y objetos.
- Paleta dentro de la foto: hueso, arena, coral y vino; un toque de mostaza.
- Nada de texto dentro de las imágenes generadas; los titulares van en HTML.

## 8. Prohibido (anti-slop)
Degradado morado-azul, texto con degradado, glassmorphism decorativo, halos de color sobre fondo oscuro, tarjetas anidadas, grillas de tarjetas iguales con ícono, kicker o eyebrow sobre los títulos, números de sección 01/02/03, barra de color en un solo lado de una caja, sombras duras desplazadas, emojis como íconos, estrellitas o destellos de IA, maletines, lupas y cohetes.

## 9. Tokens CSS / Tailwind v4

```css
@import "tailwindcss";

/* Approdio · Guayaba · modo claro cálido. Sin #000 ni #FFF puros. */
@theme {
  --color-guayaba: oklch(65.8% 0.195 13.3);      /* #F0506E */
  --color-guayaba-700: oklch(54.4% 0.182 13.9);  /* #C2304F */
  --color-guayaba-100: oklch(93.8% 0.029 7.1);   /* #FDE3E7 */
  --color-vino: oklch(22.2% 0.042 3.3);          /* #2B1219 */
  --color-vino-700: oklch(37.8% 0.055 0.9);      /* #5A3540 */
  --color-vino-500: oklch(54.3% 0.044 2.6);      /* #86656D */
  --color-hueso: oklch(97.5% 0.010 72.7);        /* #FBF6F0 */
  --color-arena: oklch(93.9% 0.019 72.6);        /* #F3E9DD */
  --color-arena-300: oklch(88.7% 0.028 70.9);    /* #E6D7C6 */
  --color-mostaza: oklch(80.6% 0.147 79.0);      /* #F2B33D */
  --color-exito: oklch(52.2% 0.094 160.4);       /* #2E7A57 */
  --color-error: oklch(50.0% 0.182 29.5);        /* #B42318 */
  --color-info: oklch(49.3% 0.089 244.2);        /* #2F6690 */

  --font-sans: "Figtree", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;

  --text-display: 2.5rem;   --text-display--line-height: 1.05; --text-display--letter-spacing: -0.03em;
  --text-h1: 2rem;          --text-h1--line-height: 1.1;       --text-h1--letter-spacing: -0.02em;
  --text-h2: 1.5rem;        --text-h2--line-height: 1.2;       --text-h2--letter-spacing: -0.015em;
  --text-h3: 1.25rem;       --text-h3--line-height: 1.3;
  --text-body-lg: 1.125rem; --text-body-lg--line-height: 1.55;
  --text-body: 1rem;        --text-body--line-height: 1.55;
  --text-label: 0.875rem;   --text-label--line-height: 1.3;
  --text-caption: 0.8125rem;--text-caption--line-height: 1.4;

  --spacing: 4px;
  --radius-sm: 8px; --radius-md: 12px; --radius-lg: 20px; --radius-card: 28px;

  --shadow-e1: 0 1px 2px oklch(22.2% 0.042 3.3 / 0.06), 0 1px 1px oklch(22.2% 0.042 3.3 / 0.04);
  --shadow-e2: 0 8px 24px -8px oklch(22.2% 0.042 3.3 / 0.18);
  --shadow-e3: 0 18px 40px -12px oklch(22.2% 0.042 3.3 / 0.28);

  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 120ms; --duration-base: 200ms; --duration-card: 280ms; --duration-slow: 420ms;
}

:root {
  --bg: var(--color-hueso);
  --surface: var(--color-arena);
  --border: var(--color-arena-300);
  --text: var(--color-vino);
  --text-secondary: var(--color-vino-700);
  --text-tertiary: var(--color-vino-500);
  --action-bg: var(--color-guayaba);
  --action-text: var(--color-vino);
  --link: var(--color-guayaba-700);
  --focus-ring: var(--color-guayaba-700);
  color-scheme: light;
}
::selection { background: var(--color-guayaba-100); color: var(--color-vino); }
```


## 10. Estilo editorial calibrado (referencia @uisabor traducida a Guayaba)
Las landings conceptuales que gustaron a David se apoyan en poco texto, composición editorial y mucho recurso visual. Traducido a nuestra marca:

| Elemento editorial | Cómo se aplica en Approdio |
|---|---|
| Fondo papel cálido | Página en **Hueso #FBF6F0**; bloques alternos y tarjetas secundarias en **Arena #F3E9DD**. Nunca blanco puro. |
| Tinta principal | **Vino #2B1219** para titulares, texto, logotipo e íconos. |
| Color de acento | **Guayaba #F0506E** solo para CTA, punto de aviso/notificaciones y éxitos (postulación enviada, swipe a la derecha). Nunca como fondo decorativo grande. |
| Titulares display | Grandes, en **Figtree 300** (liviano), tracking ajustado. La segunda mitad o frase puede ir más tenue en **Vino 500** para marcar ritmo. *Precisión:* en la landing editorial el Display usa peso 300 en lugar del 800 de la sección 2; H1–H3 y la UI dentro de la app conservan los pesos de la sección 2. |
| Etiquetas de datos | **Geist Mono** para salario COP, ciudad, modalidad, fechas, comprobantes y cifras. |
| Bordes | Líneas finas de **1 px** en Arena 300 o Vino al 12–16 %. |
| Sombras y mockups | Cero sombras pesadas (la e3 queda solo para la tarjeta de swipe activa, sección 5) y cero mockups 3D genéricos de celulares inclinados. |
| Composición protagonista | **Una** imagen editorial con textura (Higgsfield: luz natural, lino, papel, cerámica, sin rostros) y **1–2 tarjetas de UI real** flotando encima (por ejemplo, una vacante + chip *"Postulación enviada"*). |
| Texto | Una frase corta por bloque (ideal ≤ 8 palabras en titulares); el visual explica el resto. |

## 11. Principio rector: "Mínimo texto, máximo recurso visual y animado"
- **Mostrar antes que explicar.** Si algo se puede demostrar con una tarjeta, un loop o un chip, no se escribe en un párrafo.
- **Orden de prioridad por bloque:** 1) demostración visual (imagen Higgsfield + UI real), 2) micro-demo en Rive en bucle de 3–5 s, 3) tarjeta interactiva con feedback en < 300 ms, 4) texto de apoyo de 1 línea.
- **Presupuesto de texto:** landing, máx. 1 titular + 1 línea por sección; onboarding, 1 pregunta por pantalla; tarjetas, datos en chips; errores y estados, 1 frase que diga qué pasó y qué sigue.
- **Peso liviano para 4G móvil en Colombia:** animaciones en Rive (.riv < 60 KB, sin video pesado ni GIF), imágenes Higgsfield en AVIF/WebP con tamaño responsive, LCP < 2,5 s en 4G, animar solo transform/opacity y pausar loops fuera de pantalla. Con `prefers-reduced-motion`, mostrar el fotograma final estático.
- **Excepción de confianza:** donde hay miedo (registro y pago), se permite 1 línea explícita aunque sume texto. Ver PRODUCT.md.

## 12. Los 8 patrones UX/UI obligatorios (de las 35 webs + 19 flujos de Mobbin)
| # | Patrón | Referencias | Cómo se aplica en Approdio |
|---|---|---|---|
| 1 | **UI real flotando sobre escena con textura** | Mercury, Paraform, Zopa Bank, Granola | Imagen editorial Higgsfield de fondo + 1–2 tarjetas reales (vacante, chip *"Postulación enviada"*, comprobante). Sin mockups 3D. |
| 2 | **Una sola idea o pregunta por pantalla** | Nu Colombia, Glassdoor, Wealthsimple, Dia, Headspace | Landing en capítulos por scroll (Perfil → Swipe → Seguimiento → Pago). Onboarding con una pregunta de un toque por pantalla y barra de progreso; nunca formulario largo. |
| 3 | **Valor antes de pedir registro; cero pantallas vacías** | Duolingo, Glassdoor, Jack & Jill | Mostrar las primeras vacantes compatibles antes de crear cuenta, o cerrar el onboarding directo en ellas. Nunca aterrizar en un tablero en ceros. |
| 4 | **Datos decisivos visibles sin abrir la tarjeta** | Wellfound, Hinge, BFF, Glassdoor | En cada tarjeta: salario en COP, modalidad y ciudad en **Geist Mono** + 2–3 chips de *"por qué encajas"*. Al tocarla: requisitos que cumples con checks. |
| 5 | **Micro-demos en bucle de 3–5 s y feedback inmediato < 300 ms** | Wispr Flow, Dia, Bumble, Headspace | Loop Rive que muestra *swipe → postulación enviada*. Esperas de la IA con animación serena (agent-status), no spinner frío. Toda acción responde visualmente en < 300 ms. |
| 6 | **Transparencia de "caja de cristal" en momentos de fricción** | Simplify, LinkedIn, Mercury, Wealthfront | Ver qué llenó la IA antes de enviar; 1 línea de privacidad al subir la hoja de vida; timeline de estado + siguiente acción; *"qué pasa ahora"* con tiempos reales. |
| 7 | **Precio traducido a unidades reales y CTA con el total exacto** | Wise, Bevel, Lex, Tinder, ClassPass | *"Pagas COP X → recibes N postulaciones"*, precio por postulación visible, vigencia clara y botón explícito: *"Pagar COP X con Nequi"*. |
| 8 | **Color de marca dosificado, líneas de 1 px y 3 cifras al inicio** | Anthropic, Monzo, Copilot Money, Huntr | Base Hueso/Arena, tinta Vino, bordes de 1 px, Guayaba solo en CTA y éxitos. Inicio móvil con 3 números grandes (*Enviadas · Vistas · Entrevistas*) sobre una lista simple de 5 estados; nunca un kanban de escritorio. |

## 13. Checklist de la "Prueba sin logo" (No-Logo Test)
Antes de publicar cualquier pantalla, oculta el logotipo y revisa que se reconozca al instante como Approdio. Todos los puntos deben cumplirse:
- [ ] **Fondo** cálido Hueso/Arena (papel), nunca blanco puro ni gris frío.
- [ ] **Tinta** Vino en texto e íconos; ningún negro puro.
- [ ] **Guayaba dosificado:** máximo un coral dominante por pantalla (CTA, aviso o éxito).
- [ ] **Titular** display grande en Figtree liviano (300 en landing editorial), con posible segunda mitad más tenue.
- [ ] **Punto de aviso** coral presente donde haya novedades, estados o respuestas (el activo distintivo de la marca).
- [ ] **Datos** (salario COP, ciudad, modalidad, comprobante, cifras) en Geist Mono.
- [ ] **Bordes de 1 px** y superficies planas; sin sombras pesadas, glassmorphism ni degradados.
- [ ] **Poco texto:** un titular + una línea por bloque; la explicación la da el visual.
- [ ] **Recurso visual protagonista:** imagen editorial con textura + UI real flotando, o micro-demo Rive; nada de stock genérico ni mockups 3D.
- [ ] **Gesto de marca:** tarjetas con radio 28 y el ángulo de swipe de hasta 15°.
- [ ] **Voz** de guía tranquilo y claro: frases cortas, cifras concretas, sin hype ni emojis.
- [ ] **Prueba rápida:** muestra la pantalla sin logo a alguien del público (celular, 3 segundos). Si no la asocia a algo propio y cálido distinto de los portales de empleo azules/verdes, ajustar.
