# MR.ARCH Academy

A static Astro and TypeScript portfolio and course catalog. The site serves English at /en/ and Arabic at /ar/. The root opens the English home page.

## Develop locally

Use Node.js 24 and npm. The npm lockfile pins the dependencies.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The build produces static files in dist/. Project details and course details are generated from src/content.ts. Brand assets are in public/images/brand/. Supplied media and legacy concept photographs are in src/media/, where Astro generates responsive WebP variants at build time. The bilingual review data is in src/data/ and the project image originals used by Astro are organized under src/media/student-work/. Design decisions, components and routes are outlined in [the implementation plan](docs/IMPLEMENTATION_PLAN.md).

## Configure a release

Set SITE_URL to the verified canonical HTTPS origin in the build environment. On Vercel the build can use VERCEL_PROJECT_PRODUCTION_URL when system variables are enabled. Without an origin, robots.txt disallows crawling and canonical links, alternate links and sitemap entries are omitted.

The approved phone, WhatsApp link and city are maintained in src/data/contact.ts. Registration and contact use those direct channels. An existing course enquiry link adds its localized course name to a WhatsApp draft on the registration page.

## GitHub Pages

The [deployment workflow](.github/workflows/deploy.yml) uses Astro’s official GitHub Action to check, build, and upload the site, then deploys it to [the project URL](https://ma-sam.github.io/mr.ARCh/). In the repository’s **Settings → Pages**, select **GitHub Actions** as the source. Pushes to `main` trigger deployment. You can also run the workflow manually from `main`.

The workflow sets `DEPLOY_TARGET=github-pages`, which activates the case-sensitive `/mr.ARCh/` base path and the GitHub Pages canonical origin. For a local simulation, set the same variable before running `npm run build` and `npm run preview`, then open `/mr.ARCh/` on the preview server. Leave the variable unset for localhost and Vercel. [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)

## Vercel

1. After approval, create a GitHub repository and push the source and package-lock.json. Keep .env files, build output and dependencies out of the repository.
2. Import the GitHub repository into Vercel. Choose the Astro preset, Node.js 24 and the repository root as the project root.
3. Set the verified canonical URL and approved configuration before deploying production. The supplied vercel.json runs the type check and build, then serves dist/ as static files.
4. Verify the canonical metadata, the language switcher, the unknown-route 404 and the phone and WhatsApp links on the deployed site. Use Vercel Deployment Protection for private preview builds.

[Astro on Vercel](https://vercel.com/docs/frameworks/frontend/astro) · [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)

## Content and launch readiness

The approved logo crops are unchanged. Obtain the original high-resolution horizontal and symbol files before public launch. The Instructor page uses the supplied CV-based professional draft. Confirm the Arabic name spelling, professional title, WPU institution name, qualifications, current roles and CV-reported figures. The local profile uses a metadata-free copy of the supplied CV portrait crop. Confirm publication consent and replace it with an approved high-resolution original before deployment. Confirm student project grouping, title, contributor credit and publication permission. Existing portfolio concept examples and sample course routes remain labeled for review. Approve the actual course catalog and any additional public contact details before publishing.

The privacy notice describes direct enquiries and the WhatsApp handoff. Unknown URLs use the bilingual fallback, with explicit localized 404 pages available under each language.


## Public CV files

The profile links to English and Arabic PDFs in public/cv/ and to print-ready HTML at /en/cv/ and /ar/cv/. Both HTML versions use the sanitized professional profile data in src/data/. Regenerate both PDFs from the localized HTML with A4 printing and browser headers and footers disabled whenever the professional content changes. The original CV and private contact candidates stay outside the site.

## Verification

The type check and production build pass with 36 HTML files, including 34 localized routes. Chromium verified all localized routes at 320, 820, 1024 and 1440 pixels. Checks covered overflow, language links, keyboard menu dismissal, search and filters, course-specific WhatsApp drafts and direct contact links. The Student Works gallery was checked in both languages for image loading, keyboard navigation, Escape dismissal and restored focus.

The temporary mrarch-content-update/ handoff is ignored by Git and sits outside the public directory and asset pipeline. The review build uses sanitized profile data and the student media listed in src/data/student-work.json. The complete handoff includes 21 stills and one MP4. Two identical JPEG copies and one visually matching JPEG/WebP pair were consolidated, leaving 18 unique stills and one walkthrough in a single provisional project. The project grouping comes from matching façades, pavilion and plaza geometry, and overall site composition. Originals remain in the handoff. Site copies use descriptive project-scoped names, with responsive WebP stills, a poster from the clip, and a native video player. The original audio track is retained. The page includes a bilingual description of the visuals. Review the audio and any captioning needs before publication. Do not publish this review build before content approval.
