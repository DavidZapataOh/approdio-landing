# PRODUCT.md · Approdio

## Qué es
Approdio (approdio.com) es una PWA móvil B2C para Colombia (luego LATAM y global) donde deslizas a la derecha sobre una vacante real y la IA postula por ti. Postula sola en las páginas de las empresas y en Magneto; en Computrabajo, Elempleo y LinkedIn te deja todo listo para enviar en un toque. Nunca pide contraseñas. Se paga en pesos por prepago (Wompi: Nequi, PSE, Daviplata, tarjeta) y no se renueva solo.

- Lema: **Desliza. Approdio postula.**
- Plataforma: PWA en Next.js (Vercel Pro), workers en Railway, Supabase. 97 % del uso es desde el celular, muchas veces Android de gama media o baja con datos prepago.
- Momento de valor: primera postulación enviada con comprobante en menos de 3 minutos, sin tarjeta.

## Para quién (5 perfiles de Colombia)
| Perfil | Situación | Lo que necesita sentir | Lo que lo espanta |
|---|---|---|---|
| Andrés Gómez, 34, Medellín · comercial y marketing (beachhead) | Desempleado hace 3 meses tras un recorte, con hijo y arriendo | Control y profesionalismo; ver exactamente qué se envía en su nombre | Emojis de celebración, que la IA invente algo |
| Valentina Rojas, 23, Bogotá · recién graduada | 5 meses buscando primer empleo, solo Nequi | Ánimo, que no está sola, que su práctica cuenta | Frialdad, jerga, sospecha de estafa |
| Laura Pérez, 25, Barranquilla · BPO bilingüe | Busca entre turnos de 9 horas, solo celular | Rapidez y que su inglés vale más | Procesos lentos, cobros sorpresa |
| Jhon Fredy Castro, 29, Bucaramanga · tecnólogo SENA | Bodega informal, Android de gama baja, le cuesta adjuntar archivos | Respeto, sencillez, seriedad de empresa formal | Palabras técnicas, pagar y que no pase nada |
| Camilo Herrera, 28, Cali · desarrollador remoto | Busca en silencio vacantes en USD que acepten Colombia | Honestidad técnica, control fino, cero hype | Estética de IA genérica, bots que quemen su nombre |

## Pantallas clave y su modo (Impeccable)
| Pantalla | Modo | Propósito |
|---|---|---|
| Landing por perfil (UTM) | Persuade | Entender en 5 segundos qué hace y empezar sin tarjeta |
| Onboarding de 5 pasos | Operate | Hoja de vida por PDF, foto o preguntas; ciudad, salario, modalidad |
| Mazo de swipe | Operate | Decidir en 2 segundos por vacante, con afinidad y chips de coincidencia |
| Vista previa del envío | Operate | Ver lo que se enviará en tu nombre antes de la primera postulación |
| Tablero de postulaciones | Operate | Estado de cada envío, comprobantes y respuestas (punto de aviso) |
| Comprar paquete | Persuade + Operate | Packs 50/150/400 en COP; "Pago único. No se renueva solo." |
| Ayuda y FAQ | Read | Responder objeciones sin vendedor humano |

## Voz: Guía tranquilo y claro
Calidez visual de Guayaba con una voz serena y precisa, de confianza tipo Nu. Tuteamos con respeto. Frases cortas. Cifras concretas. Decimos qué pasó y qué sigue. Reconocemos el cansancio sin dramatizar. Cero jerga (nunca "ATS", "agente de IA" ni anglicismos innecesarios con Jhon Fredy o Valentina).

| Sí decimos | Nunca decimos |
|---|---|
| "Listo. Tu postulación quedó enviada. Aquí está el comprobante." | "¡¡Felicidades!! 🎉 ¡Eres increíble!" |
| "No pudimos enviarla. Te devolvemos el crédito." | "Ups, algo salió mal 😅" |
| "Pago único. No se renueva solo." | "Suscríbete y desbloquea todo el poder de la IA" |
| "Nunca te pedimos tus contraseñas." | "Conecta todas tus cuentas para potenciar tu búsqueda" |
| "No sabemos tu aspiración salarial. ¿Cuánto quieres ganar?" | (inventar una respuesta en nombre del usuario) |
| "Te avisamos apenas respondan." | "¡Empleo garantizado!" |
| "Esta vacante pide 2 años; tu práctica cuenta como experiencia." | "No cumples el perfil." |
| "Postula a vacantes reales de Colombia." | "Revoluciona tu carrera con IA de última generación" |

## Restricciones y compromisos de marca
- Logo: la a con aviso (vino + punto coral). El punto coral es el activo distintivo y se usa como indicador de respuestas en toda la app.
- Modo claro cálido por defecto (hueso/arena). Modo oscuro opcional en una fase posterior, con fondo Vino.
- Accesibilidad AA mínima; texto sobre coral siempre en Vino.
- Rendimiento: swipe a 60 fps en Android de gama media, LCP < 2,5 s con 4G, fuentes autohospedadas.
- Faceless: ninguna imagen con rostros; nada de testimonios inventados ni cifras sin fuente.
- Español de Colombia; fechas y horas en zona America/Bogota; precios en COP con punto de miles (COP 34.900).

## Reglas anti-AI-slop
Sin degradado morado-azul, sin texto con degradado, sin glassmorphism decorativo, sin halos sobre fondo oscuro, sin grillas de tarjetas iguales con ícono, sin eyebrow sobre títulos, sin tarjetas anidadas, sin emojis como íconos, sin estrellitas de IA, sin Inter ni fuentes reflejo. Correr `/impeccable critique` y `/impeccable audit` en cada pantalla antes de publicarla, y `/impeccable polish` en checkout y swipe.


## Regla de contenido: "Mínimo texto, máximo recurso visual"
Cada pantalla se entiende en 3 segundos desde el celular: frases de pocas palabras y el peso explicativo en recursos visuales, dinámicos y animados (imagen editorial Higgsfield, micro-demos Rive en bucle de 3–5 s, tarjetas interactivas). Quien llega desde TikTok o Reels no lee párrafos, pero sí entiende una tarjeta que hace swipe y un comprobante real.

**2 excepciones obligatorias de confianza en Colombia** (siempre explícitas, en 1 línea clara, sin esconderlas en un tooltip):
- **"Nunca te pedimos tu contraseña."** — al registrarse, al subir la hoja de vida y antes de la primera postulación.
- **"Prepago con Nequi o PSE, sin cobros automáticos."** — en la pantalla de compra y junto al botón de pago.
Fuera de estos momentos, manda el mínimo texto.

## Patrones UX/UI y "Prueba sin logo" conectados a los 5 perfiles
Los 8 patrones obligatorios y la checklist de la Prueba sin logo están en DESIGN.md (secciones 12 y 13). Así responden a cómo navega cada perfil en el celular, muchas veces llegando desde TikTok/Reels:

| Perfil | Cómo llega y navega | Patrones que más le importan | Qué debe pasar la "Prueba sin logo" para él/ella |
|---|---|---|---|
| Andrés Gómez, 34, Medellín · comercial | Revisa en el celular entre búsquedas; quiere control | 6 caja de cristal (ver qué se envía en su nombre), 4 datos decisivos, 8 seguimiento con 3 cifras | Seriedad y control: comprobantes claros, sin emojis ni hype |
| Valentina Rojas, 23, Bogotá · recién graduada | Llega desde TikTok/Reels; solo Nequi | 3 valor antes del registro, 5 micro-demos y feedback, 7 precio en unidades reales | Cercanía y ánimo tranquilo; que no parezca estafa (excepción de confianza visible) |
| Laura Pérez, 25, Barranquilla · BPO | Usa la app entre turnos, solo celular, poco tiempo | 2 una pregunta por pantalla, 4 datos decisivos, 5 feedback < 300 ms | Rapidez: decidir en 2 segundos por vacante |
| Jhon Fredy Castro, 29, Bucaramanga · SENA | Android de gama baja, datos prepago | 2 una idea por pantalla, 3 cero pantallas vacías, 5 animaciones livianas Rive | Sencillez y respeto: cero palabras técnicas, liviano en 4G |
| Camilo Herrera, 28, Cali · desarrollador | Escéptico, compara con herramientas globales | 1 UI real sobre escena editorial, 6 caja de cristal, 8 color dosificado | Calidad y honestidad técnica: nada de estética de IA genérica |

Regla: si una pantalla no pasa la Prueba sin logo o no resuelve la necesidad del perfil al que va dirigida, no se publica.
