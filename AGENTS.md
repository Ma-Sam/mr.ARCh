# MR.ARCH Academy — project instructions

## Mission
Build a production-ready, bilingual, static website for an architecture professor and academy. This is a portfolio and informational site, not a learning management system or an e-commerce platform.

## Source of truth
Read and visually inspect every relevant page in `docs/design-reference/MR.ARCH_Academy_Visual_Identity_and_UIUX_Guidelines.pdf` before implementation. The first six pages are approved brand guidelines; the subsequent pages specify the website UI/UX. Respect the approved logo and visual identity. Use the existing approved logo reference crops without redrawing or recoloring; request the original high-resolution logo file before final production if needed.

## Stack
- Astro, with static output and TypeScript.
- Tailwind CSS or well-structured CSS custom properties with responsive design tokens. Keep dependencies minimal.
- GSAP only where it meaningfully improves architectural storytelling; prioritize CSS transitions.
- Astro content collections or local typed Markdown/JSON data files.
- Arabic and English with correct `lang`, `dir`, and URL routing.
- Deploy via GitHub and Vercel; no database, admin panel, authentication, payment system, SSR server, or custom backend for version 1.

## Visual system
- Architectural Navy #0B2442; Metallic Blue #2F6F99; Ice Silver #C1D3DE; Warm Ivory #F7F1E6; Architectural Charcoal #20252B.
- Playfair Display Bold/Regular for English editorial headings; Inter for body and UI.
- Noto Naskh Arabic / Noto Sans Arabic for Arabic typography.
- Architectural minimalism, visual hierarchy, premium editorial style, realistic imagery, intentional whitespace.
- Use the supplied fictional concept imagery for layout prototyping only. Label it clearly in source/documentation and replace it before launch. Never claim these are the real professor, real projects or actual student testimonials.

## Required pages (EN and AR)
Home; professor biography; project gallery with category filters; static project details; course catalog with filters; course details; register interest; contact; privacy notice; 404.

## Registration and contact
Create accessible forms with full name, international phone, optional WhatsApp, email, preferred course and separate optional consent. Use a configured external form endpoint (e.g. Formspree) only after the owner supplies it. Do not invent phone numbers, emails, addresses, prices or enrollment details. If no endpoint is configured, show a clear unavailable/demo state rather than pretending submission succeeds. Contact links and map require verified production configuration.

## Engineering
- Semantic HTML, keyboard navigation, visible focus, proper contrast, alt text and reduced-motion support.
- Responsive mobile, tablet and desktop layouts; no horizontal overflow.
- Use responsive optimized images. No generic template UI.
- Unique localized titles and descriptions, canonical URLs and hreflang, Open Graph, sitemap and robots.txt.
- No secrets in committed files. Document configuration in README and use an example environment file if required.
- Before completing each implementation milestone, run the type/content check and production build. Check the rendered responsive pages and document known limitations.
- Never delete the reference PDF, alter the approved mark, push to a remote or deploy without explicit instruction.

## Deliverables
Source code, README containing local development and Vercel deployment instructions, reusable components, localized static data, and validated production build.
