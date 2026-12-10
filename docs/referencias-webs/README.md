# Referencias de webs top para negocios locales

Metodo: URLs de Awwwards / Webflow showcase / Framer marketplace. Cada URL se cargo con WebFetch y con Playwright (HTTP 200). Las fuentes (font-family) y librerias JS (GSAP, Lenis...) se leyeron del DOM real con Playwright; el resto (layout, motion, trust) sale del texto renderizado y de las etiquetas de Awwwards. No se vieron capturas, asi que "motion" marcado (inferido) es deduccion. Nada inventado. Nota: son webs de Awwwards, mas ambiciosas que lo que hace falta; el objetivo es el nivel de oficio, no copiar el 3D.

## A. Webs reales

### 1. Aventura Dental Arts (odontologia estetica, Miami)
- URL: https://aventuradentalarts.com/ (carga, 200)
- Premio: Awwwards Site of the Day 19-mar-2026 + Developer Award. https://www.awwwards.com/sites/aventura-dental-arts
- Rasgos:
  - Hero: titular apilado en lineas, "Premium Esthetic *Dentistry*" con UNA palabra en cursiva; etiquetas rotativas (Implant Restoration / Advanced Esthetic...).
  - Tipografia: Instrument Serif en todo (verificado). Un solo serif elegante, sin pareja sans.
  - Paleta: fondo navy casi negro #14151D + gris calido #EAE8E8. Fotos en blanco y negro (inferido por nombre de archivo).
  - Motion: hero animation, scroll interaction, slider de servicios, contadores de numeros; botones con texto que rueda en hover (texto duplicado en DOM).
  - Trust: 3 doctores con bio, 4 opiniones por servicio, bloque de tecnologia (iTero, laser), 3 sedes con telefono, "Book a Call" fijo.
- Por que vende: parece clinica de lujo de 300 $ la consulta; el dueño ve que su web ya es parte del precio premium.

### 2. MINEMAL Dental Aesthetics (dentista, Miami)
- URL: https://minemal.dental/ (carga, 200; Tilda)
- Premio: Awwwards Honorable Mention 14-nov-2024. https://www.awwwards.com/sites/minemal-dental-aesthetics
- Rasgos:
  - Hero: foto artistica de los dos fundadores "como portada de disco" + manifiesto en MAYUSCULAS apiladas ("HIGH-END / DENTISTRY / ACCESSIBLE / TO ALL").
  - Tipografia: fuente custom propia + serif; caps editoriales.
  - Paleta: carbon #242424 + blanco roto #F6F4EF; solo dos colores.
  - Motion: parallax y texto en capas (etiquetas Awwwards: Animation, Parallax, Typography).
  - Copy: nombre explicado como juego de palabras (MIN + EMAL), metaforas de arte.
- Por que vende: personalidad de marca de autor; una clinica pequeña deja de parecer "un dentista mas".
- Cuidado: tiene incoherencias (telefono/email del enlace distinto al mostrado); una buena web revisa esos detalles.

### 3. Likha Aesthetic Clinic (clinica estetica, Dublin) 
- URL: https://likhaaesthetic.ie/ (carga, 200; WordPress)
- Premio: Awwwards Honorable Mention 15-jun-2021, studio WONDR. https://www.awwwards.com/sites/likha-aesthetic-clinic
- Rasgos:
  - Hero: manifiesto en dos bloques "Beauty / is a Right" "Not / a Privilege"; preloader; tiles rapidos (Gift Cards, Treatments & Pricing, Location & Hours).
  - Tipografia: Gilda Display (serif de contraste, Google Font) + futura-pt para cuerpo (equivalente Google: Jost).
  - Paleta: fondo casi blanco #FDFCFC con acentos turquesa #49C5B6 y rosa #FF9398 (mascara de degradado en transiciones).
  - Trust: badges "Best Clinic 2025", 22+ años, credenciales medicas (RCSI, ECAMS), boton Book Appointment en cabecera, banda y pie.
- Por que vende: precio accesible pero aspecto de marca de belleza; el CTA de reserva aparece 3 veces.

### 4. Asterie Clinic (clinica estetica, Australia)
- URL: https://asterieclinic.com.au/ (carga con navegador, 200; WebFetch devolvio vacio: es JS)
- Premio: Awwwards Honorable Mention 2-ago-2023, /nk.studio. https://www.awwwards.com/sites/asterie-clinic
- Rasgos: paleta rosa suave #F4B4B0 + malva #A471A0 sobre fondo azul pizarra oscuro #1D2A33 (verificado); tags Typography y Animation; video de transiciones de pagina y menu; FAQ animado; idea de marca "Beauty is within us all".
- Por que vende: una paleta poco comun (rosa + malva + azul oscuro) que ninguna plantilla genera.
- Limitacion: no pude leer su tipografia (el h1 no se detecto).

### 5. Klearmind Clinics (clinica medica, California)
- URL: https://klearmindclinics.com/ (carga, 200; Webflow)
- Premio: Awwwards Honorable Mention 30-ago-2025, Pixeto. https://www.awwwards.com/sites/klearmind-clinics
- Rasgos:
  - Hero: H1 aspiracional "Bloom into the life you deserve", 2 botones, ilustracion de sol/flor; eyebrow pequeño sobre cada H2.
  - Tipografia: Peachi (titulo redondeado calido) + Figtree (cuerpo) (verificado). Alternativas Google: Fraunces/DM Serif + Figtree.
  - Paleta: calida, naranja #FD8124 y amarillo #FFC130 sobre blanco #FFFFFD; ilustracion botanica en vez de fotos de stock; 3D hecho con Blender.
  - Trust: supervision medica, seccion de seguridad, aviso regulatorio, Google Reviews, VA, linea de crisis.
  - Motion: FAQ acordeon, video explicativo.
- Por que vende: demuestra que un tema medico serio puede ser humano y calido sin perder credibilidad.

### 6. Antara Spa & Wellness (spa)
- URL: https://antaraspawellness.com/ (carga, 200; WordPress + GSAP + Lenis + ScrollTrigger verificados)
- Premio: Awwwards Honorable Mention 7-feb-2025, bikebear. https://www.awwwards.com/sites/antara-spa-wellness
- Rasgos:
  - Tipografia: Fraunces (titulos, Google Font) + Manrope (cuerpo, Google Font) (verificado). Pareja directamente reutilizable.
  - Paleta: verde apagado #425E40 como unico acento (lujo, "Luxury" tag).
  - Motion: scroll suave con Lenis, parallax, transiciones, storytelling por secciones.
  - H1 largo en mayusculas con nombre + promesa.
- Por que vende: transmite "retiro de lujo"; justifica precios altos en un spa/salon.

### 7. Hagi's Barbering (barberia, Alemania)
- URL: https://hagisbarbering.com/ (antes hagisbarbershop.de, redirige 301; carga 200; GSAP + Swiper)
- Premio: Awwwards Site of the Day 18-ago-2021, Numbered. https://www.awwwards.com/sites/hagisbarbershop
- Rasgos:
  - Hero: titular a pantalla completa en mayusculas "AN ODYSSEY TO BEDOUIN HERITAGE".
  - Tipografia: Roxborough (serif ligero); nada mas. Equivalente Google: Cormorant Garamond light.
  - Paleta: fondo #151515 casi negro, texto claro.
  - Motion: transiciones de pagina fullscreen (dev score animaciones 8/10), pagina About con video.
  - Concepto: "interiorismo atemporal + oficio tradicional": vende historia, no corte de pelo.
- Por que vende: un barbero ve su local como marca de culto, no un listado de precios.

### 8. Impasto Forno Antico (panaderia italiana, restaurante)
- URL: https://www.impastofornoantico.com/ (carga, 200; Webflow + GSAP + Lenis + ScrollTrigger verificados)
- Premio: Awwwards Honorable Mention 26-oct-2026. https://www.awwwards.com/sites/impasto-forno-antico
- Rasgos:
  - Tipografia: aaux-next (titulos, sans display) + ff-scala (cuerpo, serif humanista) (verificado). Equivalente Google: Instrument Sans + Source Serif / Newsreader.
  - Paleta: papel crema #EFEFE7 con marrones oscuros #312426 / #2A2523 (tonos de horno).
  - Fotografia grande de comida y manos trabajando; microinteracciones, footer cuidado.
- Por que vende: la comida se ve artesanal y cara; ideal para restaurante/cafe.

### 9. Cafe Binocle (microtostador, Montreal)
- URL: https://www.cafebinocle.com/ (carga, 200; GSAP + ScrollTrigger; Shopify)
- Premio: Awwwards Honorable Mention 21-abr-2026, Gymnase Studio Web. https://www.awwwards.com/sites/cafe-binocle
- Rasgos:
  - Fondo amarillo mantequilla #FFE26E y crema #FFFEEC, ilustracion y personajes.
  - Tipografia: Caprasimo (display redondo, Google Font) + Founders Grotesk + Assistant (Google Font) (verificado).
  - Titular con personalidad: "El cafe mas amable del mundo!".
- Por que vende: marca divertida y memorable, no es "otra cafeteria beige".

### 10. Casa Momo (apartamentos de diseño / hospitalidad, Graz)
- URL: https://www.casamomo.at/ (carga, 200; Framer)
- Premio: Awwwards Honorable Mention + Developer Award 31-oct-2026. https://www.awwwards.com/sites/casa-momo
- Rasgos: fondo verde-negro oliva #0E1201 + crema #FFF0CA; tipografia Lay Grotesk + Inter; parallax, minimalismo calido; ejemplo de lo que da Framer.
- Por que vende: lujo tranquilo; sirve de referencia para restaurante/hospitality oscuro y calido.

### 11. Haven Constructions (constructora de casas de lujo, Melbourne)
- URL: https://www.havenconstructions.com.au/ (carga, 200; Next.js)
- Premio: Awwwards Honorable Mention 10-jun-2026, Dobre Agency. https://www.awwwards.com/sites/haven-constructions
- Rasgos:
  - Hero: carrusel a pantalla completa de exteriores y cocina, etiquetas pequeñas flotando (Bespoke, Luxury, MELBOURNE, EST. 1990), titular largo en primera persona.
  - Paleta: azul profundo #0C388D + blanco; minimalismo y parallax.
  - Trust: "desde 1990, familiar, pocos proyectos a la vez", 4 premios 2020-2025, socios nombrados, videos de clientes.
  - Cuidado: tiene erratas ("Award wining"); una web generada debe proofreadear.
- Por que vende: convierte "constructora" en estudio de arquitectura de confianza.

### 12. CI Pavers (hardscape / paisajismo, EE. UU.)
- URL: https://www.cipavers.com (carga, 200; Webflow-style + GSAP + ScrollTrigger + Swiper verificados)
- Reconocimiento: Webflow Made in Webflow (landscaping). https://webflow.com/made-in-webflow/website/ci-pavers
- Rasgos: Inter Tight; fondo blanco; galerias de proyecto con comparativas antes/despues; testimonios; formularios de presupuesto simples; SEO local; animaciones GSAP.
- Por que vende: es el modelo directo para un oficio local: antes/despues + pedir presupuesto.

### 13. Ables Landscapes (paisajismo)
- URL: https://www.ableslandscapes.com (carga, 200; Webflow)
- Reconocimiento: Made in Webflow (landscaping). https://webflow.com/made-in-webflow/website/ables-landscapes
- Rasgos: titulo serif editorial (Garamond Premier) "Creating Beautiful Outdoor Living." + Crimson Text; fondo gris muy claro #FAFAFA; slider CMS de proyectos.
- Por que vende: tono de revista de jardines con muy poco ruido visual; barato de replicar.

## B. Plantillas ejemplares (todas cargan, 200)

### T1. Klaas Dentist (Webflow)
- https://klaas-dentist-template.webflow.io/ — Awwwards Honorable Mention 1-sep-2023 (Metrik.studio). https://www.awwwards.com/sites/klaas-dentist-webflow-template
- Navy #03192C + blanco, Inter, H1 "Excellent dental services", animacion e interaccion en cabecera, CMS de servicios/equipo.
- Vende: el estandar "clinico brillante y fiable".

### T2. Dental (Framer, gratuita, por fourtwelve)
- https://dental-template.framer.website/ — https://www.framer.com/marketplace/templates/dental/
- Fondo lavanda muy claro rgb(246,247,255), Inter, H1 "Exceptional dental care."; secciones servicios, equipo, testimonios, precios, reserva.
- Vende: referencia de estructura minima completa de clinica.

### T3. Smilune (Webflow/Framer, de pago, one-page)
- https://flowcub.com/templates/smilune-one-page-modern-dental-clinic-template
- BDO Grotesk; one-page moderna para clinica dental. Referencia de formato one-page.

## C. Sintesis

### 10 patrones que separan estas webs de las genericas
1. Titular-manifiesto, corto y con voz propia (Beauty is a Right; Bloom into...), no "Welcome to X Dental". Una palabra en cursiva o apilado en lineas.
2. UN serif o display con caracter + un sans neutro. Casi nunca una sola familia generica Arial/Inter para todo.
3. Paleta de 2-3 colores con intencion (carbon + hueso; verde apagado; amarillo mantequilla), no azul-y-blanco por defecto. Fondo nunca blanco puro.
4. Fotografia protagonista y tratada: blanco y negro, retratos de autor, manos trabajando, ilustracion propia. Cero stock sonriente.
5. Scroll suave (Lenis) + revelados con GSAP/ScrollTrigger: texto que entra por lineas, parallax en imagenes, contadores. Motion sutil y consistente.
6. Detalles de microinteraccion: botones con texto que rueda en hover, preloader, cursor/menu overlay a pantalla completa, marquee de etiquetas.
7. Eyebrows pequeños en mayusculas por encima de cada H2 y numeracion (01 / 06) como estructura editorial.
8. Trust visible y concreto: nombres y bio de doctores, años (desde 1990), premios con fecha, credenciales, sedes con telefono, opiniones etiquetadas por servicio, antes/despues en oficios.
9. CTA de reserva persistente (cabecera fija + banda a mitad + pie), tel: clicable y datos de ubicacion/horario arriba.
10. Concepto de marca contado: explicar el nombre, la filosofia o la herencia (MIN+EMAL, Bedouin heritage, "from Bombay with love"). Y revision de detalles: varias de estas webs tienen erratas y enlaces mal; la generada debe validar telefono, email y ortografia.

### 6 direcciones de arte para que la IA elija por cliente

1. **Editorial calido minimalista** (dental estetico, medicina estetica, dermatologia, peluqueria premium)
   - Fuentes: Instrument Serif o Fraunces/Cormorant Garamond para titulos + Manrope/DM Sans/Jost para cuerpo.
   - Paleta: hueso #F6F4EF, carbon #242424, un acento (terracota o verde salvia). Foto en B/N o calida.
   - Motion: medio-bajo; titulos por lineas, palabra en cursiva, fade-up suave.

2. **Clinico luminoso y fiable** (clinica general, pediatrica, ortodoncia, medica)
   - Fuentes: Plus Jakarta Sans o Figtree o Inter Tight; titulos Figtree 600; opcional DM Serif Display como acento.
   - Paleta: blanco azulado/lavanda claro, azul marino #03192C o azul medio, un acento calido (coral/amarillo).
   - Motion: bajo-medio; contadores, tarjetas con hover, FAQ acordeon; reserva muy visible.

3. **Lujo oscuro** (clinica estetica de gama alta, barberia premium, restaurante nocturno, spa)
   - Fuentes: Cormorant Garamond light o Playfair Display + Jost/Manrope; mayusculas con tracking amplio.
   - Paleta: casi negro #14151D/#151515, crema, un metal (dorado apagado #81703F o similar).
   - Motion: alto; transiciones a pantalla completa, parallax, Lenis, titulos gigantes en caps.

4. **Calido artesanal / gastronomico** (restaurantes, panaderias, cafes)
   - Fuentes: Newsreader o Fraunces + Instrument Sans; o Caprasimo/DM Serif como display divertido.
   - Paleta: crema papel #EFEFE7 + marrones horno, o mantequilla #FFE26E + tinta; fotos de comida grandes.
   - Motion: medio; marquee de platos/fotos, galeria horizontal, reserva fija "Book a table".

5. **Spa / wellness orgánico** (spa, salon, masajes, medspa suave)
   - Fuentes: Fraunces + Manrope, o Cormorant + DM Sans.
   - Paleta: verde apagado #425E40, arena, rosa palo/malva; formas redondeadas, ilustracion botanica.
   - Motion: medio; parallax lento, revelados suaves, scroll con inercia.

6. **Oficio con prueba y confianza (trades)** (construccion, paisajismo, limpieza)
   - Fuentes: Inter Tight o Space Grotesk/Archivo para titulos + Source Serif o Crimson Text de apoyo; o Garamond-estilo (EB Garamond) para tono "paisajismo de revista".
   - Paleta: blanco/gris frio #FAFAFA, azul profundo #0C388D o verde bosque, un acento de contraste; fotos de obra reales.
   - Motion: medio-bajo; galeria antes/despues con slider, contadores (años, proyectos), formulario de presupuesto en hero, tel: clicable, premios y socios con fecha.
   - Variante "bold": titulares enormes en caps, bloque de numeros, hero en video del proyecto.

(Todas las fuentes listadas son de Google Fonts; sustituciones a Google de las custom: Roxborough -> Cormorant Garamond; Futura -> Jost; aaux-next -> Instrument Sans; ff-scala -> Newsreader.)
