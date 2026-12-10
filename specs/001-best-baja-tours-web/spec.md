# Especificación: Web de Best Baja Tours

**Creada**: 2026-12-09 · **Estado**: Borrador, falta cerrar las preguntas de abajo · **Base**: `research.md`

## Objetivo

Una web propia de varias páginas que convierta a turistas (sobre todo de EE. UU. y de México) en **mensajes de WhatsApp para reservar** los tours de dunas y mar de La Paz, y que reduzca la dependencia de Viator, Airbnb y Civitatis.

## Historias de usuario

### 1 · Reservar un tour desde el móvil (P1)
Una turista en el hotel busca "sandboarding La Paz", entra, ve qué tours hay, el precio y la duración, y pulsa WhatsApp con el texto ya escrito.
- **Prueba independiente:** desde `/` se llega a un mensaje de WhatsApp con el nombre del tour en 3 toques o menos, a 375 px.
- Dado un tour, cuando pulso "Reservar por WhatsApp", entonces se abre `wa.me/526121175413` con el texto del tour en el idioma de la web.

### 2 · Confiar antes de pagar (P1)
Una familia con niños quiere saber si es seguro y si ya fue gente como ellos.
- **Prueba independiente:** en la portada se ven la nota 4.9 y las plataformas de origen, las citas reales de clientes y quién es el guía.
- Dado que mire la portada, entonces veo la nota de Google, Tripadvisor, Viator y Airbnb con su número de reseñas real.

### 3 · Saber qué incluye y qué llevar (P2)
Alguien quiere comparar sandboarding, ATV y combo con paddle.
- **Prueba independiente:** cada tour tiene página con duración, qué incluye, edades, qué llevar, punto de encuentro, política de cancelación y restricciones.

### 4 · Encontrar el punto de encuentro (P2)
- **Prueba independiente:** la página de contacto muestra el Parque Cuauhtémoc (malecón), mapa, horario y botón "cómo llegar".

### 5 · Aparecer en Google (P2)
- **Prueba independiente:** cada página tiene un `h1`, metadatos propios, `sitemap.xml`, `robots.txt` y datos estructurados `LocalBusiness`/`TouristTrip` sin `AggregateRating` propio (Google no lo permite para reseñas copiadas).

## Requisitos

- **FR-1** Páginas: Inicio · Tours (índice) · una página por tour (Sandboarding, ATV + Sandboarding, Sandboarding + Paddle; ATV solo si el dueño lo vende) · Nosotros · Reseñas y galería · Preguntas y preparar tu visita · Contacto.
- **FR-2** WhatsApp flotante y llamada en todas las páginas (`mode: reserva`, `quickOptions` = los 3 tours). Llamada: barra fija en móvil, cabecera en escritorio.
- **FR-3** Idioma único por web (`en` o `es`). Ver pregunta 1.
- **FR-4** Precios solo los confirmados por el dueño. Si no hay, "desde" + WhatsApp.
- **FR-5** Reseñas: solo citas reales con nombre y plataforma. Las cifras (4.9 / 29 / 56 / 378) llevan su fuente.
- **FR-6** Sin formulario, sin pagos, sin motor de reservas. Sin email visible hasta que el dueño lo confirme.
- **FR-7** Fotos: las del negocio; stock con crédito visible. Nada de fotos de Viator/Airbnb sin permiso.
- **FR-8** Accesibilidad AA, contraste 4.5:1, foco visible, `prefers-reduced-motion`.
- **FR-9** Rendimiento: LCP < 2.5 s en móvil; `next/image`; `next/font`.
- **FR-10** La FAQ dice sin rodeos: clima, mínimo de personas, 24 h, restricciones médicas, calor y caídas.

## Criterios de éxito

- Build limpio, 0 hallazgos "Block" en `review-animations`, Lighthouse ≥ 90 en móvil (rendimiento, accesibilidad, SEO).
- Ningún dato fuera de `research.md` o de lo que responda el dueño.
- El dueño aprueba la portada y los textos antes de publicar.

## Preguntas abiertas (**NEEDS CLARIFICATION**), con mi recomendación

1. **Idioma:** recomiendo **inglés** (viajeros de Viator/Airbnb/Tripadvisor, reseñas en inglés) y hacer una segunda web en español si el dueño quiere vender a turismo nacional. La plantilla solo admite un idioma por web.
2. **Precios:** ¿publicar MXN y USD? Recomiendo "desde US$57 / MXN 1,100" solo tras confirmarlo.
3. **Enlaces a Viator/Airbnb:** recomiendo **no** enlazarlos; todo va a WhatsApp.
4. **Fotos propias:** se necesitan ≥ 12 (dunas, sandboarding, ATV, paddle, atardecer, equipo). Sin ellas, la web usa stock con crédito y pierde mucha fuerza.
5. **ATV y manglares:** ¿se venden hoy?
6. **Nombre completo de Juan Carlos y Estrella** y permiso para mostrarlos.
