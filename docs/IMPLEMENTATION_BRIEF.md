# Implementation brief

## Scope and build order
1. Inspect the PDF and create an implementation plan, sitemap, component inventory and design tokens.
2. Scaffold an Astro static project in this existing directory without overwriting docs, assets or AGENTS.md.
3. Build the public shell: localized header, footer, language switcher, navigation, typography and buttons.
4. Implement home, professor, portfolio listing/details, course listing/details, interest form and contact pages.
5. Implement responsive layouts, proper Arabic RTL, SEO, error/empty/form states and accessible interactions.
6. Replace demo content with verified professor, academy, project, course and contact information once supplied.
7. Run checks and build, initialize Git, then prepare a GitHub repository and Vercel deployment only when requested.

## Reference assets
- The PDF is the primary reference; do not treat it as a website mockup to be embedded as a screenshot.
- `public/images/brand/` contains unchanged raster crops from the approved PDF. They are reference-quality, not the original editable logo files.
- `public/images/concept/` contains illustrative AI-generated editorial photographs for prototypes. The depicted professor is fictional; buildings and projects are not verified real portfolio works.
- No professor name, qualifications, prices, address, phone, email, social links or form service details have been provided. Use transparent placeholders or unavailable states.

## Acceptance criteria
All public pages render in both languages; static project and course detail routes work; controls and filters work; no fake form success; no unverified content is represented as fact; mobile and desktop layouts match the visual direction; npm run check and npm run build pass; deployment instructions are documented.
