# Implementation plan

The 30-page PDF informs the split hero, editorial imagery, navy calls to action, ivory surfaces, mirrored Arabic flow and reflow at 768 and 1024 px.

## Sitemap

Both /en/ and /ar/ include home, professor, portfolio, courses, register, contact, privacy and 404. Portfolio and course entries have stable detail slugs shared across languages. The root redirects to English and the host serves a bilingual fallback for unknown URLs.

## Components and build order

1. Shared layout with navigation, footer, language switcher and metadata.
2. Editorial sections, responsive imagery and cards for the home page and catalogs.
3. Search and filters, project specifications, course outcomes and preselected course links.
4. Accessible interest and contact forms, privacy notice and localized error pages.
5. Validate static routes, controls and responsive layouts before release.

Tokens live in src/styles/global.css. They cover the approved colors, localized editorial and UI typefaces, spacing, focus and breakpoints. Localized content lives in src/content.ts.
