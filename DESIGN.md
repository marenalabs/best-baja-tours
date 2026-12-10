---
name: Best Baja Tours
description: El desierto que cae al mar. Arena, mar de Cortés y un naranja de atardecer solo para reservar.
colors:
  sand: "#F3E7D3"
  dune: "#E6D2AC"
  sea: "#0E5A63"
  sea-deep: "#0A3F46"
  sun: "#E4682B"
  sun-deep: "#B84A14"
  ink: "#1E1A16"
  ink-soft: "#5B5247"
  border: "#D6C19A"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2.6rem, 9vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
rounded:
  md: "1rem"
  photo: "1.5rem"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "40px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.sea-deep}"
    textColor: "{colors.sand}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "48px"
---

# Design System: Best Baja Tours

## Overview

**Concepto: el desierto que cae al mar.** Dunas doradas contra el mar de Cortés a la hora del atardecer. Es un negocio familiar, relajado y sin presumir, y la web suena así: cercana, concreta, sin superlativos. La cresta de la duna es el motivo: separa secciones y hace de horizonte.

Modo Persuade: el visitante decide y reserva. La acción real (abrir WhatsApp con el tour ya escrito) está en el primer viewport y flotante en todas las páginas.

La dirección viene fijada por `specs/001-best-baja-tours-web/plan.md`; no se tiró `concept-seed`.

## Colors

- **Sand `#F3E7D3`**: el suelo de la página. **Dune `#E6D2AC`**: segunda franja de arena.
- **Sea `#0E5A63`** y **Sea deep `#0A3F46`**: el mar; fondos oscuros con texto arena (9.5:1 en el más oscuro).
- **Sun `#E4682B`**: naranja atardecer, solo en la acción de reservar. Siempre con texto tinta (5.2:1). Nunca como texto sobre arena (2.7:1).
- **Ink `#1E1A16`** y **Ink soft `#5B5247`**: texto (14:1 y 6.3:1 sobre arena).

Por qué estos y no los del logo: el turquesa del logo (`#05A6C5`) es más vivo y no pasa 4.5:1 con texto; el naranja sí sale del sol del logo. El lima del logo no se usa.

## Typography

- **Young Serif** (display y titulares): serif de trazo grueso y cálido, cercana al pincel del sello. Máximo 5.5rem.
- **Figtree** (cuerpo y etiquetas): sans humanista, legible en móvil. Cuerpo a 1.0625rem, medida de 65 a 75 caracteres.
- Titulares con `text-wrap: balance`. Ni Inter, ni Roboto, ni Arial.

## Layout

Móvil primero (375, 768, 1024, 1440). Contenedor de 64rem a 72rem con márgenes de 20px en móvil y 40px en escritorio. Secciones con 96px de aire en escritorio. En móvil, barra fija abajo (llamar + WhatsApp) y 4.5rem de margen inferior en el `body`. Las franjas se alternan arena, duna y mar, separadas por la cresta de la duna.

## Elevation & Depth

Casi plano. Una sola sombra suave con desplazamiento para el botón flotante y el menú de WhatsApp. Sin halos ni sombras duras.

## Shapes

Botones en píldora. Fotos con 1.5rem a 2rem de radio. Cartas y menús con 1rem. El sello del logo siempre en círculo.

## Components

- **Botón de reservar:** píldora naranja, texto tinta, 48px de alto. Hover: sube 2px (solo con ratón); pulsado: `scale(0.98)`.
- **WhatsApp flotante:** anillo que respira (`scale` y `opacity`); con `prefers-reduced-motion` se apaga. Abre un menú con los 3 tours y cada uno abre WhatsApp con su texto.
- **Llamada:** barra fija en móvil; en escritorio, en la cabecera.
- **Foto borrador:** lleva la etiqueta visible «Draft photo» hasta que el dueño dé permiso y mande las suyas.
- **Sello del logo:** pequeño y en círculo (44px en cabecera, 96px en «Nosotros»). Nunca en el hero.

## Motion

Curva `cubic-bezier(0.23, 1, 0.32, 1)`. Secciones: 700 ms, `opacity` y `translateY(18px)`, una vez; con reduced-motion solo `opacity`. Interfaz por debajo de 300 ms. Solo `transform` y `opacity`; nunca `ease-in` ni `scale(0)`. Hover dentro de `@media (hover: hover) and (pointer: fine)`.

## Do's and Don'ts

**Do**
- Reservar siempre a un toque: tour a WhatsApp con el texto escrito.
- Decir lo difícil sin rodeos: clima, mínimo de personas, 24 h, restricciones médicas.
- Citar reseñas solo con nombre y plataforma.

**Don't**
- Inventar precios, email, horarios de salida o cifras.
- Poner el logo grande o en el hero (es un JPG de 340 px).
- Usar naranja como texto sobre arena, degradados morado-azul, cian sobre oscuro o emojis como iconos.
- Marcar `AggregateRating` propio.
