# Improvements for the Claude Prompt — Tristan Boxing Club Website

Use the following improvements to strengthen the Claude prompt for generating a single-file landing page for **Tristan Boxing Club**.

The original prompt is already strong: it defines the business data, visual style, Spanish-language requirement, SEO, accessibility, responsive design, and technical constraints. These additions mainly fix leftover restaurant-related wording, improve privacy handling for images with minors, and make the final website more conversion-focused.

---

## 1. Remove restaurant/menu references

The current prompt still contains some wording that sounds like a restaurant website, especially references to menus or PDF menu viewers.

Replace this idea:

```text
menu integrated to a separated menu page or to the pdf
```

With this:

```text
Do not include a restaurant-style menu or food menu section. Instead, include a clear “Tarifas y horarios” section and, if useful, a downloadable or visual “información del club” block based on the available business information.
```

Also replace this sentence:

```text
I am sharing with you some images, videos and pdf files containing the menus and the logo of the restaurant.
```

With this:

```text
I am sharing images, videos, business information, and logos for the boxing club.
```

---

## 2. Add privacy-aware guidance for images with minors

Some of the images include children or teenagers. The website should use those images carefully and respectfully.

Add this block:

```text
Some images include minors. Use them respectfully and avoid making close-up images of children the main commercial hero unless explicit permission exists. Prefer wide group shots, facility images, ring images, equipment, or atmospheric boxing images. When using images with minors, avoid suggestive cropping, avoid overexposure of faces, and use them only to communicate community and family atmosphere.
```

---

## 3. Ask Claude to apply a conversion-focused narrative

The prompt already includes sections, but Claude should also think about the order and storytelling of the landing page.

Add this block:

```text
Before writing the HTML, internally decide the best storytelling order for conversion:

1. Impact and credibility.
2. What the club offers.
3. Why it feels different.
4. Schedules and prices.
5. Location and WhatsApp contact.

Do not output the reasoning. Apply it directly in the final HTML.
```

---

## 4. Define how videos should be used

The prompt mentions videos but does not clearly define how they should be used.

Add this block:

```text
Use videos only if they improve the experience and do not slow down the site excessively. Prefer one muted, autoplay, looped, playsinline video in the hero or a short atmospheric section. Always provide a poster image fallback. Do not use multiple autoplay videos.
```

---

## 5. Add fallback logic for logo files

The prompt references cleaned logo files. If Claude cannot find those files in the project, it should not reference missing assets.

Add this block:

```text
If `logo-cleaned.png` or `logo-info-cleaned.png` are not available, use `logo.png` and `logo-info.png`. Do not reference missing files.
```

---

## 6. Make the no-fake-testimonials rule stronger

The prompt already says not to invent fake testimonials, but it is useful to make this stricter.

Add this block:

```text
Do not create named testimonials, star ratings, or quoted reviews unless they exist in the provided files. You may write general positioning copy such as “ambiente cercano” or “entrenamiento exigente y familiar” if supported by the visual material and business context.
```

---

## 7. Use contextual WhatsApp messages

The main business goal is lead generation through WhatsApp. Different calls to action can open WhatsApp with different pre-filled messages.

Add this block:

```text
Use contextual WhatsApp links:

- General CTA: “Hola, me gustaría pedir información sobre horarios y clases de Tristan Boxing Club.”
- Trial class CTA: “Hola, me gustaría probar una clase en Tristan Boxing Club. ¿Me podéis informar?”
- Pricing CTA: “Hola, me gustaría información sobre precios y horarios de Tristan Boxing Club.”
```

---

## 8. Strengthen local SEO guidance

The prompt already asks for SEO, but this addition helps avoid keyword stuffing and makes the local positioning more natural.

Add this block:

```text
Avoid keyword stuffing. Integrate local SEO naturally in headings, paragraphs, footer, image alt text, and structured data. The site should read naturally for humans while helping searches like “boxeo en Numancia de la Sagra”, “club de boxeo en Toledo” and “gimnasio de boxeo en La Sagra”.
```

---

## 9. Recommended final block to paste into the Claude prompt

You can paste this full block near the end of the prompt, before the final output requirements.

```text
## Additional quality rules

This is a boxing club website, not a restaurant website. Do not include food menus, restaurant copy, dishes, reservations, or PDF menu viewers.

Use the available images and videos carefully:

- Prefer facilities, ring, group atmosphere, gloves, training, and club identity.
- Avoid using close-up images of minors as the main hero unless clearly appropriate.
- Use images with natural crops, overlays, gradients, and `object-fit`.
- Do not overprocess the visuals or make them look AI-generated.

If some assets are imperfect, design around them with cinematic cropping, dark overlays, blur backgrounds, and editorial layouts instead of forcing them into unsuitable positions.

The main conversion goal is WhatsApp contact. Every major section should make it easy for the visitor to:

- ask for information,
- check schedules,
- see prices,
- find the location,
- request a trial class.

Use contextual WhatsApp messages for different CTAs:

- General CTA: “Hola, me gustaría pedir información sobre horarios y clases de Tristan Boxing Club.”
- Trial class CTA: “Hola, me gustaría probar una clase en Tristan Boxing Club. ¿Me podéis informar?”
- Pricing CTA: “Hola, me gustaría información sobre precios y horarios de Tristan Boxing Club.”

Do not invent testimonials, awards, champions, official programs, disciplines, or claims that are not supported by the provided material.

If cleaned logo files are not available, fall back to the original logo files and do not reference missing assets.

Some images include minors. Use them respectfully and avoid making close-up images of children the main commercial hero unless explicit permission exists. Prefer wide group shots, facility images, ring images, equipment, or atmospheric boxing images. When using images with minors, avoid suggestive cropping, avoid overexposure of faces, and use them only to communicate community and family atmosphere.

Use videos only if they improve the experience and do not slow down the site excessively. Prefer one muted, autoplay, looped, playsinline video in the hero or a short atmospheric section. Always provide a poster image fallback. Do not use multiple autoplay videos.

Before writing the HTML, internally decide the best storytelling order for conversion:

1. Impact and credibility.
2. What the club offers.
3. Why it feels different.
4. Schedules and prices.
5. Location and WhatsApp contact.

Do not output the reasoning. Apply it directly in the final HTML.

Avoid keyword stuffing. Integrate local SEO naturally in headings, paragraphs, footer, image alt text, and structured data. The site should read naturally for humans while helping searches like “boxeo en Numancia de la Sagra”, “club de boxeo en Toledo” and “gimnasio de boxeo en La Sagra”.
```

---

## Final assessment

With these improvements, the prompt becomes more precise and production-ready because it:

- removes restaurant-related confusion,
- protects the use of images with minors,
- improves conversion strategy,
- defines how videos should be used,
- avoids broken asset references,
- prevents fake testimonials or exaggerated claims,
- improves WhatsApp lead generation,
- strengthens local SEO naturally.

Recommended score after improvements: **9.5/10**.
