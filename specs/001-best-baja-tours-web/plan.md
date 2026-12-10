# Plan de implementación: Web de Best Baja Tours

**Spec**: `spec.md` · **Datos**: `research.md` · **Brief para la app**: `brief-draft.json`

## Contexto técnico

Se construye con el **flujo de Webs finales de Coralia** (`templates/web-final/CLAUDE.md`): Next.js (App Router) + Tailwind 4 + shadcn + `motion` + `lucide-react`, por 6 fases, con Claude Code en el ordenador y publicación en Vercel desde la app. Carpeta destino: `~/Coralia Webs/best-baja-tours/` (ya existe con Spec Kit).

## Constitution check

| Principio | Cómo se cumple |
|---|---|
| Datos reales | Todo sale de `brief.json`; lo que falta va en `.coralia/notas.md` |
| WhatsApp primero | Layout común con botón flotante + llamada |
| Móvil primero | Revisión a 375/768/1024/1440 en la fase `calidad` |
| Honestidad | FAQ con clima, mínimo de personas y restricciones |
| Fotos propias | Bloqueo: sin fotos propias no se pasa de `diseno` (ver riesgos) |

## Dirección de diseño (propuesta para la fase `diseno`)

- **Idea:** *el desierto que cae al mar.* Dunas doradas contra el mar de Cortés, hora del atardecer. Humor y cercanía: es un negocio familiar, "chill and unpretentious".
- **Color:** arena cálida (#F3E7D3), turquesa profundo del mar (#0E5A63), naranja atardecer (#E4682B) para el botón de acción, tinta casi negra cálida (#1E1A16). Nada de cian sobre fondo oscuro ni degradados morado-azul.
- **Tipografía:** un titular con carácter (serif de contraste o display condensado) + sans humanista legible; ni Inter, ni Roboto, ni Arial. Se decide con `frontend-design` + `ui-ux-pro-max`.
- **Movimiento:** `animate` + `emil-design-eng`: aparición suave al hacer scroll, parallax muy leve de dunas, ola en el botón de WhatsApp. Solo `transform`/`opacity`, `--ease-out: cubic-bezier(0.23,1,0.32,1)`, 500–800 ms en secciones, `reduced-motion` respetado.
- **3 portadas para elegir** (`/portadas/1..3`): (1) foto a pantalla completa de dunas al atardecer con reserva en un toque; (2) "tres tours, tres tamaños de aventura": tarjetas grandes por tour; (3) editorial con el guía Juan Carlos y las reseñas como protagonistas.

## Mapa del sitio (`diseno.json › pages`)

| Ruta | Contenido |
|---|---|
| `/` | Hero + prueba social (4.9) + 3 tours + cómo funciona (llegas, subes, dunas, mar) + guía + 3 reseñas + FAQ corta + WhatsApp |
| `/tours` | Comparador de tours (duración, edad, incluye, desde) |
| `/tours/sandboarding` | Detalle: 3 zonas de dunas, niveles, incluye, edad, qué llevar |
| `/tours/atv-sandboarding` | Detalle del combo cuatrimoto (si el dueño lo confirma) |
| `/tours/sandboarding-paddle` | Dunas y mar (3 h 30, máx. 7, chaleco) |
| `/nosotros` | Historia: gente de BCS, Juan Carlos y Estrella, seguridad |
| `/resenas` | Citas reales + galería |
| `/preguntas` | FAQ y preparar tu visita |
| `/contacto` | Punto de encuentro, mapa, horario, WhatsApp, llamada |

## Fases (en la app: Webs finales → Crear web final)

| Fase | Entrada | Salida / criterio | Skills |
|---|---|---|---|
| 1 `brief` | `brief-draft.json` + lagunas del `research.md` §7 | `brief.json` válido; **parada: el dueño confirma** | humanizer |
| 2 `diseno` | brief | `diseno.json`, proyecto que compila y 3 portadas; **parada: elegir portada** | frontend-design, ui-ux-pro-max, emil-design-eng, apple-design |
| 3 `estructura` | portada elegida | layout, nav, pie y rutas vacías; build OK | shadcn-ui, building-components |
| 4 `construccion` | todo lo anterior | todas las páginas con textos y fotos reales | humanizer, animate, vercel-react-best-practices |
| 5 `calidad` | sitio completo | `calidad.md`; SEO, a11y, rendimiento, movimiento; **parada: aprobar** | seo-audit, review-animations, playwright |
| 6 `publicar` | aprobado | `listo.json`; la app despliega en Vercel; **parada: confirmar** | vercel-deploy (solo consulta) |

## Riesgos

| Riesgo | Mitigación |
|---|---|
| No hay fotos propias | Pedir carpeta al dueño (FB/IG/TikTok y el material que Estrella toma a los clientes) **antes** de la fase 2 |
| Precios distintos por canal | Preguntar y publicar uno solo; si no, "desde" + WhatsApp |
| Reseñas "robadas" de plataformas | Solo citas cortas con nombre y plataforma; sin `AggregateRating` propio |
| La plantilla admite un idioma | Elegir `en`; sitio hermano en `es` más adelante |
| Cupo de Claude (≈ 25 US$, 45 min) | Una web a la vez; aprobar brief y portada antes de gastar el resto |
| Marca/sin dominio | Arranca en `<nombre>.vercel.app`; dominio propio después |

## Después de publicar (fuera de alcance, recomendado)

Ficha de Google con el sitio nuevo y WhatsApp, enlace en Instagram/TikTok/Facebook, y un mensaje fijo de WhatsApp Business con los 3 tours.
