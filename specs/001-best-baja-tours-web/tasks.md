# Tareas: Web de Best Baja Tours

`[P]` = se puede hacer en paralelo. `(US1)` = historia de usuario de `spec.md`.

## Fase 0 · Antes de gastar cupo (tú + el dueño)
- [ ] T001 Mandar al dueño las 9 preguntas de `research.md` §7 y las 6 de `spec.md`
- [ ] T002 [P] Recoger ≥ 12 fotos propias (dunas, sandboard, ATV, paddle, atardecer, equipo) + logo si existe, con permiso
- [ ] T003 [P] Confirmar precios MXN/USD, horarios de salida y si venden ATV y manglares
- [ ] T004 Decidir idioma (recomendado `en`)

## Fase 1 · Brief
- [x] T005 Brief creado desde `brief-draft.json` en `.coralia/brief.json` (el lead en la app no lo toca el constructor)
- [x] T006 Completar el brief con las respuestas del dueño; lo que falte, a `.coralia/notas.md`
- [x] T007 **Parada:** el dueño confirma el brief

## Fase 2 · Diseño
- [x] T008 `diseno.json` con la dirección de `plan.md` (colores, tipografías, páginas)
- [x] T009 [P] Portada 1 `/portadas/1` · [P] Portada 2 · [P] Portada 3
- [x] T010 **Parada:** el dueño elige portada

## Fase 3 · Estructura
- [x] T011 Pasar la portada elegida a `src/app/page.tsx`; borrar `src/app/portadas`
- [x] T012 Layout común, nav con menú móvil, pie, botón WhatsApp flotante y llamada (US1)
- [x] T013 Rutas vacías de `plan.md`; `sitemap.ts` y `robots.ts`; `npm run build` pasa

## Fase 4 · Construcción
- [x] T014 [P] Inicio con prueba social y 3 tours (US1, US2)
- [x] T015 [P] `/tours` y 3 páginas de tour: incluye, edades, qué llevar, restricciones (US3)
- [x] T016 [P] `/nosotros` con Juan Carlos y Estrella (US2)
- [x] T017 [P] `/resenas` con citas reales con nombre y plataforma (US2)
- [x] T018 [P] `/preguntas`: clima, 24 h, mínimo de personas, calor, caídas (US2, US3)
- [x] T019 `/contacto`: mapa del Parque Cuauhtémoc, horario, cómo llegar (US4)
- [x] T020 Pasar todos los textos por `humanizer`; revisar que no hay datos inventados

## Fase 5 · Calidad
- [x] T021 Capturas a 375/768/1024/1440 px; botones que no tapan contenido a 375 px
- [x] T022 SEO: títulos, descripciones, Open Graph, JSON-LD `LocalBusiness`/`TouristTrip` sin rating propio (US5)
- [x] T023 Accesibilidad AA, foco, `alt`, contraste
- [x] T024 Movimiento: `review-animations` sin "Block"
- [x] T025 Rendimiento: LCP < 2.5 s, Lighthouse ≥ 90 móvil
- [x] T026 **Parada:** el dueño aprueba

## Fase 6 · Publicar
- [x] T027 Build limpio, sin `.env`; `.coralia/listo.json`
- [ ] T028 **Parada:** confirmar y publicar desde la app en Vercel
- [ ] T029 Probar WhatsApp y llamada en un móvil real; poner el enlace en Google, Instagram, TikTok y Facebook

## Dependencias
T002/T003 antes de T008 · T010 antes de T011 · T020 antes de T021 · T026 antes de T028.
