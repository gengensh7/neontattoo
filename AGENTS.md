# NeonTattoo development instructions

## Architecture and structure

- A Russian-language, single-page studio website built with Next.js 16 App Router, React 19, strict TypeScript, and Tailwind CSS 4. Use pnpm and `pnpm-lock.yaml`. The `@/*` alias resolves to `src/*`.
- `src/app/(site)/page.tsx` composes the sections. The route-group layout adds the header and footer; `src/app/layout.tsx` supplies fonts, metadata, JSON-LD, and Google Analytics.
- `src/app/(site)/components/sections/` contains page content; `sections/mocks/mocks.ts` contains portfolio and pricing data. The adjacent `components/ui/` contains gallery, map, navigation, and pricing components. Generated shadcn Button and Sheet primitives live in `src/components/ui/`; project wrappers live in `src/components/site-ui/`.
- `src/lib/config.ts` owns the domain and map link. SEO lives in `src/lib/seo/`, `src/app/(site)/seo/`, `robots.ts`, `sitemap.ts`, and `manifest.json`. Images live in `public/images/`; the supplied film, optimized scroll video, and first-frame poster live in `public/videos/`. `scripts/` contains IndexNow and its tests.
- Existing interactions use GSAP/ScrollTrigger, PhotoSwipe, Leaflet/OpenStreetMap, and Radix Dialog. Swiper, react-scroll, and Lucide are also installed. Hero currently uses a video timeline, not a Swiper carousel. Use Server Components by default; introduce client boundaries only for state, effects, or browser APIs. There is no custom API, database, or authentication.

## Workflow and checks

- Work exclusively on `dev`. Do not commit, push, or deploy without a separate request. Preserve existing user edits and unrelated code/data. Do not add dependencies or change backend, API, authentication, or business logic for design work.
- Commands: `pnpm install` installs dependencies; `pnpm dev` runs development; `pnpm lint` runs ESLint; `pnpm test:indexnow` tests IndexNow; `pnpm start` serves a completed production build.
- Use `INDEXNOW_DRY_RUN=1 pnpm build` for production verification without IndexNow network requests. Plain `pnpm build` invokes IndexNow after a successful build and may submit URLs. See README for its safeguards and limits. `pnpm indexnow --dry-run` checks an existing local build.
- Run checks relevant to the changes. For UI work, inspect desktop, tablet, mobile, keyboard navigation, focus, hover/active states, reduced motion, and error/fallback states. Use Chrome DevTools and Playwright when available. Follow ESLint (including import ordering), Prettier, and existing conventions. Do not add tests that merely duplicate implementation.

## Tailwind-first styling

- Write local layout, spacing, sizing, typography, and color utilities on the owning element. Prefer the standard Tailwind scale and the semantic aliases in `globals.css`. Keep an exact custom value when rounding would change the layout or type.
- Use `CustomLink` from `src/components/site-ui/CustomLink.tsx` for booking and inline contact links. Pass the visible label as `text`, the destination as `href`, and use `className` for local layout. Keep each section title's utilities on its own heading.
- Reserve global CSS for tokens, document defaults, keyframes, library selectors, and coordinated effects such as pinning, Liquid Glass, and the pre-hydration scene. Keep related media queries and fallbacks together when utilities would obscure their cascade.
- Before moving a selector, check its use in GSAP, runtime markup, and the no-JavaScript fallback. Compare screenshots and interaction states against the current working tree after each small migration.

## Design system

- Read `DESIGN.md` and `PRODUCT.md` before changing the interface. Implementation is the source of current behavior; keep these documents aligned with it. All project Markdown is maintained in English. Keep the website's existing interface language unchanged.
- The fixed theme is Black & Champagne Gold: background `#080808`, secondary surface `#141414`, primary `#D4A76A`, hover `#F0D5A2`, dark gold `#9C713C`, foreground `#F5F0E8`, muted foreground `#A39B91`, secondary accent `#650E18`.
- `src/app/globals.css` is the canonical color-token source. Use semantic CSS variables and their Tailwind aliases; never duplicate HEX values in components. The static web manifest requires literal colors and must stay synchronized with the background token.
- Write native `h1`/`h2` elements directly in each section. Write each section title’s Tailwind typography utilities directly on that element; do not introduce a shared Heading component, shared heading class, or reusable heading class string. Keep one `h1` for NeonTattoo and `h2` for main section titles. Preserve the original Sedgwick Ave Display 400 (`--font-sedwick`) on the Hero wordmark; do not replace the brand font when adjusting Russian headings. Sedgwick has no Cyrillic glyphs, so Russian section titles use Caveat 700 (`--font-heading`). Keep each section title’s responsive sizes, line heights, tracking, color, and shadow aligned with the Hero; the Hero keeps its own `.hero-title` styles in `src/app/globals.css`. Use sentence case (for example, “Курсы тату” and “Наши услуги”). Preserve smaller `h3`/`h4` subheadings and readable Roboto body text; allow long titles to wrap naturally.
- Do not modify generated shadcn primitives in `src/components/ui/**` directly, including styles, variants, sizes, or behavior: regeneration or upstream updates would overwrite those edits. Keep custom behavior in project wrappers as well. Keep brand variants and composition in `src/components/site-ui/`, semantic tokens in `src/app/globals.css`, and Sheet slot overrides at the end of that stylesheet under `/* sheet-css */`. Use public props, `className`, and documented `data-slot` hooks; verify affected states after a shadcn update.
- Gold marks actions, selection, and restrained emphasis. Dark gold is for decorative details and boundaries, not small text. Burgundy is a secondary surface accent, not an error color. Keep semantic destructive/error, warning, and success tokens separate; green is reserved for meaningful success states.
- Text buttons and links must not contain decorative icons or arrows. Never underline links, including on hover, active, or focus, and never simulate an underline with a pseudo-element. Preserve necessary control icons: menu controls, modal close, gallery navigation/zoom, and map controls.
- Use short color/fill/opacity transitions and subtle press feedback. Hover brightens primary actions; active uses the pressed token. Keep link cues visible at rest (weight, context, or surface), and provide a clearly visible `focus-visible` outline. Hover must not be required to understand an action.
- Preserve Liquid Glass, the header's full-width-to-capsule handoff, Pill Nav, GSAP ScrollTrigger, and the cinematic Hero-to-About transition. Adapt their colors without replacing their architecture or adding a global scroll smoother.

## Quality, safety, and performance

- Preserve semantic structure, clear action labels, image alt text, visible focus, and keyboard access. Target text contrast of at least 4.5:1 (3:1 for large text). Respect `prefers-reduced-motion` and existing reduced-transparency fallbacks.
- Do not put secrets in client code or `public/`; the IndexNow verification key is intentionally public. Use `rel="noopener noreferrer"` for external `target="_blank"` links. Do not insert untrusted HTML. JSON-LD already escapes `<`.
- Preserve `next/image` optimization, dimensions, and priority loading of the first Hero image. Load heavy client libraries only when needed. The gallery and map already use dynamic imports; the map initializes near the viewport and has a fallback. Clean up observers, handlers, video seeking, and library instances.
- For GSAP in the existing dependency set, retain scoped `gsap.matchMedia()` with `revert()` cleanup; do not add `@gsap/react` just to replace working lifecycle code. Keep the scroll timeline on one top-level ScrollTrigger and animate its children rather than the pinned stage.
- For contact, pricing, or SEO changes, cross-check the visible page, `mocks.ts`, `config.ts`, metadata, and JSON-LD. The visible page/map use Tighina 65, while JSON-LD uses Strada Albișoara 4, Atrium, with different coordinates. Do not choose the correct address without confirmation.
