# Copilot Prompt — A B A Nack Muay Thai Camp Website

Use this prompt in GitHub Copilot / Copilot Chat to generate a modern, Spanish-language website for **A B A Nack Muay Thai Camp**, a Muay Thai, K1, kickboxing and combat sports training club in **Recas, Toledo, Spain**.

---

## Prompt to give Copilot

You are a **senior frontend developer, UX/UI designer, SEO specialist, and conversion-focused landing page designer**.

I want you to build a **single-page website** for a Muay Thai / boxing training club called:

```text
A B A Nack Muay Thai Camp
```

The club is located in:

```text
Camino El Molino, 8, 45211 Recas, Toledo, Spain
```

The website content must be written entirely in **Spanish**, aimed at people searching for Muay Thai, kickboxing, K1, defensa personal, cardio box, circuit training, body pump and combat sports classes in Recas, Toledo and La Sagra.

The visual inspiration should be similar in impact and structure to these boxing club websites:

```text
https://theboxerclub.es/clubs/boxer-club-doctor-castelo/
https://www.clubdeboxeomonkeyblack.com/
https://ronycuzco.net/tristanboxingclub/index.html
```

However, do **not** copy them. Use them only as inspiration for:

- strong hero section,
- direct calls to action,
- training/program sections,
- schedules/prices-style information blocks,
- local SEO copy,
- mobile-friendly layout,
- cinematic sport-club feeling.

---

## Required project structure

Generate the project using this structure:

```text
web/
├── index.html
├── css/
│   └── main.css
├── js/
│   └── main.js
└── assets/
    ├── imgs/
    └── videos/
```

Important:

- `index.html` must contain the semantic HTML structure.
- `css/main.css` must contain all styles.
- `js/main.js` must contain all JavaScript.
- Do not place large CSS blocks inside the HTML.
- Do not place large JavaScript blocks inside the HTML.
- This is a **single-page website**, but the CSS and JavaScript must live in their own files.

---

## Available assets

Assume the project contains images, videos, PDFs and logos inside the assets folders. Use relative paths like:

```text
assets/imgs/logo.jpg
assets/imgs/logo-clean-black-background.jpg
assets/imgs/img1.png
assets/imgs/img2.png
assets/imgs/img3.png
assets/imgs/img4.png
assets/imgs/img5.png
assets/imgs/img6.png
assets/imgs/img7.png
assets/imgs/img8.png
assets/imgs/img9.png
assets/imgs/img10.png
assets/imgs/img11.png
assets/videos/video1.mp4
assets/videos/video2.mp4
assets/videos/video3.mp4
```

If a referenced asset is not available, do not break the page. Use another available image or design a graceful placeholder.

Use the club images naturally: ring, training area, punching bags, team photos, kids classes, group photos, coach/student training and logo assets.

Some images include minors. Use them respectfully:

- Do not use close-up images of children as the main commercial hero.
- Prefer wide group shots, facility shots, ring images, bags, logo and training atmosphere.
- Avoid awkward crops of children.
- Use images with children only to communicate community, discipline, sport and family-friendly atmosphere.

If some images are visually noisy, design around them using:

- cinematic dark overlays,
- orange/black gradients,
- selective cropping with `object-fit: cover`,
- soft background blur,
- contrast control,
- cards and masks,
- CSS filters if appropriate.

Do not overprocess the visuals or make them look AI-generated.

---

## Brand and color palette

Base the visual identity on the logo and club materials.

Use a strong, energetic combat-sports palette:

```text
Primary background: near black / charcoal
Main accent: intense orange / burnt orange
Secondary accent: warm amber
Text: white / off-white
Muted text: light gray
Dark surfaces: black, graphite, deep gray
Optional contrast: subtle red-orange for rings, ropes or impact details
```

The design should feel:

- intense,
- disciplined,
- authentic,
- Thai boxing inspired,
- local and welcoming,
- professional but not corporate,
- modern and mobile-first.

Typography should feel bold and athletic. Use Google Fonts if needed, for example:

- `Bebas Neue` or `Oswald` for headings,
- `Inter`, `Montserrat` or `Roboto` for body text.

Use CSS variables for colors, spacing, shadows, border-radius and transitions.

---

## Required sections

The page must include at least these sections:

### 1. Header / navigation

Create a sticky responsive header with:

- logo,
- navigation links,
- WhatsApp CTA button,
- mobile hamburger menu,
- dark/light theme switcher.

Navigation links should scroll smoothly to sections.

Suggested menu items:

```text
Inicio
Clases
Horarios
Instalaciones
Ubicación
Contacto
```

---

### 2. Hero section

Create a cinematic hero section using one of the strongest facility/ring/training images or a single muted video background.

Hero content in Spanish:

```text
A B A Nack Muay Thai Camp
Muay Thai, K1 y Kick Boxing en Recas, Toledo
Entrena disciplina, fuerza, confianza y defensa personal en un ambiente cercano y exigente.
```

Include two CTAs:

```text
Pedir información por WhatsApp
Ver horarios
```

Use subtle Apple-like transitions:

- fade-in,
- parallax-style image movement,
- smooth section reveals,
- elegant scroll animations,
- not too flashy.

If using video:

- use only one autoplay video,
- muted,
- loop,
- playsinline,
- provide poster fallback,
- avoid making the page heavy.

---

### 3. About / club story

Create a section explaining the club in Spanish.

Use this source content, improved naturally:

```text
Descubre la fuerza y disciplina del Muay Thai en A B A Nack Muay Thai Camp, ubicado en Recas, Toledo. Sumérgete en el arte marcial tailandés, un entrenamiento completo que combina técnicas de golpeo con una filosofía de vida. En A B A Nack ofrecemos un ambiente profesional y acogedor donde podrás desarrollar tu potencial físico y mental.

El Muay Thai no solo ayuda a mejorar la forma física, también aumenta la confianza, fortalece la disciplina y proporciona habilidades de defensa personal. Además, es una excelente forma de liberar estrés y canalizar la energía.
```

Make the tone more professional and landing-page friendly.

---

### 4. Classes / disciplines section

Create a visual grid of classes. Include these disciplines and training types:

```text
Muay Thai
K1
Kick Boxing
Thai Boxing
Muay Thai infantil
Kick Boxing infantil
Defensa personal
Cardio Box
Circuit Training
Body Pump
Entrenamiento libre
```

For each card, include:

- short title,
- 1–2 sentence benefit-oriented description,
- optional icon or small image,
- CTA: “Consultar disponibilidad”.

Do not invent belt systems, official federations, champions, certificates, tournaments or awards unless they are present in the provided assets.

---

### 5. Business hours / schedule section

Create a clear, beautiful, responsive schedule section.

Use this schedule information:

```text
Mañanas
Lunes, miércoles y viernes:
- Cardio Box: 10:00 a 11:00
- Circuit Training: 11:00 a 12:00

Martes y jueves:
- Body Pump: 10:00 a 11:00
- Defensa Personal: 11:00 a 12:00

Tardes
De lunes a jueves:
- Kick Boxing / Thai infantil: 18:00 a 19:00
- K1 / Thai Boxing: 19:15 a 20:15
- K1 / Thai Boxing: 20:30 a 21:30

Sábados
- Entrenamiento libre: 10:00 a 13:00
```

Present it as:

- desktop table or timeline,
- mobile cards,
- visually separated morning / afternoon / Saturday blocks.

Add a note:

```text
Los horarios pueden variar. Contacta por WhatsApp para confirmar disponibilidad y grupos.
```

---

### 6. Facilities / gallery section

Create a gallery using the provided images.

Show:

- ring,
- bags,
- training area,
- group environment,
- coach/student training,
- club identity.

Use modern image cards with hover effects, CSS masks or rounded corners.

Images should have meaningful Spanish alt text, for example:

```text
Ring de entrenamiento de A B A Nack Muay Thai Camp en Recas
Sacos de boxeo y zona de entrenamiento en Recas Toledo
Clase de Muay Thai infantil en A B A Nack Muay Thai Camp
Entrenamiento de K1 y Thai Boxing en Recas
```

---

### 7. Why train here / value proposition

Create a section with 4–6 value cards.

Suggested ideas:

```text
Entrenamiento para todos los niveles
Clases infantiles y adultos
Disciplina, respeto y superación
Defensa personal y confianza
Ambiente cercano y familiar
Preparación física completa
```

Write the copy in Spanish and make it sound natural, not generic.

---

### 8. Contact and location section

Create a strong contact section with:

```text
A B A Nack Muay Thai Camp
Camino El Molino, 8, 45211 Recas, Toledo, Spain
Teléfonos: 633 972 417 / 628 305 495
Instagram: https://www.instagram.com/aba_nak_muay_thai_/
Facebook: https://www.facebook.com/abanack.muaythaicamp
```

Include buttons:

```text
Abrir en Google Maps
Enviar WhatsApp
Ver Instagram
Ver Facebook
```

For Google Maps, use a safe external link based on the address:

```text
https://www.google.com/maps/search/?api=1&query=Camino%20El%20Molino%208%2045211%20Recas%20Toledo%20Spain
```

For WhatsApp, use the Spanish phone number format and pre-filled messages.

Main WhatsApp phone:

```text
+34 633 972 417
```

Secondary phone:

```text
+34 628 305 495
```

Use contextual WhatsApp messages:

```text
General CTA:
Hola, me gustaría pedir información sobre las clases y horarios de A B A Nack Muay Thai Camp.

Trial class CTA:
Hola, me gustaría probar una clase en A B A Nack Muay Thai Camp. ¿Me podéis informar?

Schedule CTA:
Hola, me gustaría confirmar los horarios disponibles para entrenar en A B A Nack Muay Thai Camp.
```

Use URL-encoded WhatsApp links.

Example:

```text
https://wa.me/34633972417?text=Hola%2C%20me%20gustar%C3%ADa%20pedir%20informaci%C3%B3n%20sobre%20las%20clases%20y%20horarios%20de%20A%20B%20A%20Nack%20Muay%20Thai%20Camp.
```

---

### 9. Floating WhatsApp button

Add a floating WhatsApp button visible on mobile and desktop.

Requirements:

- fixed position,
- accessible label,
- strong orange/green or brand-compatible visual,
- opens WhatsApp in a new tab,
- does not cover important content on mobile.

---

### 10. Footer

Footer must include:

- club name,
- address,
- phones,
- social links,
- local SEO phrase,
- copyright text,
- quick links.

Example local SEO phrase:

```text
Muay Thai, K1, Kick Boxing y defensa personal en Recas, Toledo y La Sagra.
```

---

## SEO requirements

Make the page SEO-friendly.

In `index.html`, include:

- descriptive `<title>`,
- meta description,
- canonical placeholder,
- Open Graph tags,
- Twitter Card tags,
- local business structured data using JSON-LD,
- semantic headings,
- descriptive alt text,
- Spanish language attribute: `<html lang="es">`,
- accessible buttons and links,
- proper section landmarks.

Suggested title:

```text
A B A Nack Muay Thai Camp | Muay Thai, K1 y Kick Boxing en Recas, Toledo
```

Suggested meta description:

```text
Entrena Muay Thai, K1, Kick Boxing, defensa personal, Cardio Box y clases infantiles en A B A Nack Muay Thai Camp, en Recas, Toledo. Consulta horarios por WhatsApp.
```

Natural local SEO keywords to integrate without stuffing:

```text
Muay Thai en Recas
Kick Boxing en Recas
K1 en Toledo
Thai Boxing en Toledo
Defensa personal en Recas
Clases infantiles de Muay Thai en Toledo
Gimnasio de deportes de contacto en La Sagra
A B A Nack Muay Thai Camp
```

Structured data should use `SportsActivityLocation` or `LocalBusiness` where appropriate.

Include:

```text
name: A B A Nack Muay Thai Camp
address: Camino El Molino, 8, 45211 Recas, Toledo, Spain
telephone: +34 633 972 417
sameAs:
- https://www.instagram.com/aba_nak_muay_thai_/
- https://www.facebook.com/abanack.muaythaicamp
```

Do not invent ratings, reviews, aggregateRating, fake testimonials or awards.

---

## Accessibility requirements

The page must be accessible:

- good color contrast,
- keyboard-friendly navigation,
- visible focus states,
- `aria-label` where needed,
- no text hidden only in images,
- alt text for images,
- reduced motion support with `prefers-reduced-motion`,
- semantic HTML tags: `header`, `nav`, `main`, `section`, `article`, `footer`.

---

## Animation and interaction requirements

Use modern but lightweight JavaScript.

Recommended features:

- smooth scrolling,
- mobile menu open/close,
- active nav link on scroll,
- reveal-on-scroll animations using `IntersectionObserver`,
- dark/light theme switcher saved in `localStorage`,
- optional gallery lightbox if implemented lightly,
- optional hero parallax effect, disabled for reduced motion.

Use industry-standard libraries only if truly useful. Prefer vanilla JavaScript unless a library adds clear value.

If using a library, use a stable CDN and explain why inside comments. Acceptable examples:

```text
GSAP for advanced smooth animations
AOS for scroll reveals
Swiper for gallery/carousel
```

But do not add unnecessary dependencies.

The site should feel modern, smooth and premium, with transitions inspired by Apple-style browsing:

- clean fades,
- subtle scale,
- smooth transforms,
- elegant reveal timing,
- no chaotic effects.

---

## Responsive design requirements

The page must look excellent on:

- mobile phones,
- tablets,
- desktop,
- large screens.

Use:

- mobile-first CSS,
- CSS Grid and Flexbox,
- responsive images,
- fluid typography with `clamp()`,
- safe spacing,
- no horizontal scrolling.

---

## Content tone

The Spanish copy should feel:

- energetic,
- confident,
- local,
- welcoming,
- disciplined,
- honest,
- suitable for adults, teens and children.

Avoid sounding like a generic AI website.

Do not say this is a restaurant. Do not include food menus, restaurant reservations, dishes, drinks or restaurant copy.

This is a Muay Thai / combat sports club website.

---

## Conversion strategy

Before coding, internally decide the best storytelling order for conversion:

1. Impact and credibility.
2. What the club offers.
3. Why it feels different.
4. Schedules and training options.
5. Location and WhatsApp contact.

Do not output your internal reasoning. Apply it directly in the final code.

The main conversion goal is WhatsApp contact.

Every major section should make it easy for the visitor to:

- ask for information,
- check schedules,
- find the location,
- request a trial class,
- follow social networks.

---

## Quality rules

- Produce production-quality HTML, CSS and JavaScript.
- Keep the code clean, readable and maintainable.
- Use comments only where helpful.
- Do not invent unsupported claims.
- Do not create fake testimonials.
- Do not create fake prices unless provided.
- Do not create fake opening days beyond the schedule provided.
- If prices are unknown, use “Consultar por WhatsApp”.
- The page must work by opening `web/index.html` locally in the browser.
- External links must use `target="_blank"` and `rel="noopener noreferrer"`.
- Use lazy loading for non-critical images.
- Optimize for fast loading.
- Use CSS variables and reusable utility-style classes.

---

## Final output expected from Copilot

Create these files with complete code:

```text
web/index.html
web/css/main.css
web/js/main.js
```

After creating the files, briefly explain:

- what sections were implemented,
- how to replace or add images/videos,
- where to change phone numbers, address and social links,
- how the theme switcher works,
- how WhatsApp links are built.

Do not omit any required file.

