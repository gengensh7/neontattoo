# NeonTattoo development instructions

## Architecture and structure

- A Russian-language, single-page studio website built with Next.js 16 App Router, React 19, strict TypeScript, and Tailwind CSS 4. Use pnpm and `pnpm-lock.yaml`. The `@/*` alias resolves to `src/*`.
- `src/app/(site)/page.tsx` composes the sections and owns the homepage metadata and studio JSON-LD. The route-group layout adds the skip link, header, main landmark and footer. The root layout supplies fonts, shared metadata, viewport settings and Google Analytics.
- `src/app/(site)/components/sections/` contains page content; `sections/mocks/mocks.ts` contains portfolio and pricing data. The adjacent `components/ui/` contains gallery, map, navigation, and pricing components. Generated shadcn Button and Sheet primitives live in `src/components/ui/`; shared project components live in `src/components/shared/`.
- `src/lib/config.ts` owns the domain, navigation destinations, confirmed street address, map coordinates and map link. SEO lives in `src/lib/seo/`, `src/app/(site)/seo/`, `robots.ts`, `sitemap.ts` and `manifest.json`. Images live in `public/images/`. The optimized scroll video and first-frame poster ship in `public/videos/`. `scripts/` contains IndexNow and its tests.
- Existing interactions use GSAP/ScrollTrigger, PhotoSwipe, Leaflet/OpenStreetMap, and Radix Dialog. Swiper, react-scroll, and Lucide are also installed. Hero currently uses a video timeline, not a Swiper carousel. Use Server Components by default; introduce client boundaries only for state, effects, or browser APIs. There is no custom API, database, or authentication.

## Workflow and checks

- Work exclusively on `dev`. Do not commit, push, or deploy without a separate request. Preserve existing user edits and unrelated code/data. Do not add dependencies or change backend, API, authentication, or business logic for design work.
- Commands: `pnpm install` installs dependencies; `pnpm dev` runs development; `pnpm lint` runs ESLint; `pnpm test:indexnow` tests IndexNow; `pnpm start` serves a completed production build.
- Use `INDEXNOW_DRY_RUN=1 pnpm build` for production verification without IndexNow network requests. Plain `pnpm build` invokes IndexNow after a successful build and may submit URLs. See README for its safeguards and limits. `pnpm indexnow --dry-run` checks an existing local build.
- Run checks relevant to the changes. For UI work, inspect desktop, tablet, mobile, keyboard navigation, focus, hover/active states, reduced motion, and error/fallback states. Use Chrome DevTools and Playwright when available. Follow ESLint (including import ordering), Prettier, and existing conventions. Do not add tests that merely duplicate implementation.

## Temporary files

- Run Playwright MCP and Chrome DevTools MCP in headless mode. Open visible browser windows only at the user's explicit request. Set Playwright's global `--output-dir` to an absolute path in a dedicated temporary directory outside the repository.
- Save browser screenshots, logs, YAML snapshots, traces, and other temporary artifacts in that external directory. For every explicitly named artifact, pass an absolute path there to the tool's `filename` or `filePath` parameter. Playwright resolves relative names against the workspace root even when `--output-dir` is set. Use an absolute path outside the repository for Chrome DevTools' optional `--logFile` as well.
- Inspect temporary directories before deleting them and preserve useful project materials. Use the existing `DESIGN.md` and `PRODUCT.md` for Impeccable work. Create an additional design brief only when needed.

## Semantic HTML, accessibility and SEO

- Start with the server-rendered document. Give each page one `main` landmark, one descriptive `h1` and a logical heading hierarchy. Use sections, navigation, lists, figures and captions for their native meanings. Keep headings outside `address`. Project convention prohibits `dl`, `dt` and `dd`. Group each label with its value in a paragraph or list item.
- Use links with real destinations for navigation and buttons for actions. Keep a keyboard-visible skip link, working fragment targets, Russian control names and visible focus. On dialog dismissal, restore focus to the opener or to the selected destination. Give informative photos descriptive alt text and decorative artwork empty alt text.
- Use the Next.js Metadata API in Server Components. Keep `metadataBase` and brand defaults in the root layout. Put titles, descriptions, canonical URLs, social previews and indexing directives on the route they describe. Keep the LocalBusiness subtype `TattooParlor` on the homepage. Derive prices and location from the same data as the visible content. Publish only confirmed business facts.
- Keep the sitemap limited to canonical, indexable pages and their relevant images. Supply a modification date only when the actual content change date is known. Verify the raw production HTML, robots.txt, sitemap.xml, response status and robots directives for a real missing URL.
- Preserve headings, links, photos, prices and contacts in HTML before hydration. GSAP enhances these elements after mount. Check reading order, accessible names, reduced motion and JavaScript-free rendering. Reserve media dimensions and measure LCP, CLS and interaction latency on the production build.

## Loading and recovery

- Place feedback where the visitor is waiting. Reserve its final dimensions, keep recovery actions reachable and announce meaningful status changes. Add a route loading boundary or skeleton only for an actual asynchronous wait. Avoid artificial delays and blocking page preloaders.
- Use the Black & Champagne Gold status treatments in DESIGN.md. Keep map loading and failure inside the map frame, gallery failures inside the viewer, and the Hero poster behind the film. Show a plain-language runtime error with a retry button. The 404 page has a home link, its own title, HTTP 404 and `noindex`.

## Tailwind-first styling

- Give each section's content one project `container`. It supplies the responsive width, centering, and horizontal padding. Use the full available width for the section heading and content. Do not narrow the container with another wrapper, `max-w-*`, a percentage width, or extra horizontal padding. Use column widths only inside a composition, such as the photograph and details within a service card.
- Write ordinary Tailwind utilities on the owning element. Use flex rows, columns and wrapping, standard widths and heights, and breakpoint steps such as `h-44 sm:h-52` and `text-3xl md:text-4xl`. Use `gap-*`, `my-*`, `mt-*`, `mb-*` and padding utilities for spacing. Use native list markers. Avoid custom grid tracks, `fr` layouts, and hand-positioned pseudo-elements for ordinary content.
- Do not add arbitrary `em`, `rem`, `ch`, `min()`, `max()`, `clamp()`, or `calc()` values for component layout or typography. Use the existing semantic display utilities for section headings. Measure actual elements when GSAP needs distances for an effect.
- Name project-owned CSS classes in lowercase kebab-case with a single hyphen between words, including GSAP hooks such as `ink-story-track`. Preserve class names generated by libraries, such as PhotoSwipe's `pswp__button`.
- Add a token or Tailwind alias when a component or documented semantic role needs it. Remove obsolete aliases with their last consumer. Use the default shadcn Sheet and Leaflet styles unless a design change specifically calls for an override.
- Use `CustomLink` from `src/components/shared/CustomLink.tsx` for booking and inline contact links. Pass the visible label as `text`, the destination as `href`, and use `className` for local layout. Keep each section title's utilities on its own heading.
- Reserve global CSS for tokens, document defaults, keyframes, library selectors, and coordinated effects such as pinning, Liquid Glass, and the pre-hydration scene. Keep related media queries and fallbacks together when utilities would obscure their cascade.
- When renaming a class, update its CSS selectors, JSX, GSAP queries, and any inline `<noscript>` styles together. Check library-generated markup before deleting a selector. Compare screenshots and interaction states against the current working tree after each small migration.

## Design system

- Read `DESIGN.md` and `PRODUCT.md` before changing the interface. Implementation is the source of current behavior; keep these documents aligned with it. All project Markdown is maintained in English. Keep the website's existing interface language unchanged.
- The fixed theme is Black & Champagne Gold: background `#080808`, secondary surface `#141414`, primary `#D4A76A`, hover `#F0D5A2`, dark gold `#9C713C`, foreground `#F5F0E8`, muted foreground `#A39B91`, secondary accent `#650E18`.
- `src/app/globals.css` is the canonical color-token source. Use semantic CSS variables and their Tailwind aliases; never duplicate HEX values in components. The static web manifest requires literal colors and must stay synchronized with the background token.
- Write native `h1`/`h2` elements directly in each section. Write each section title’s Tailwind typography utilities directly on that element; do not introduce a shared Heading component, shared heading class, or reusable heading class string. Keep one `h1` for NeonTattoo and `h2` for main section titles. Preserve the original Sedgwick Ave Display 400 (`--font-sedwick`) on the Hero wordmark; do not replace the brand font when adjusting Russian headings. Sedgwick has no Cyrillic glyphs, so Russian section titles use Caveat 700 (`--font-heading`). Keep each section title’s responsive sizes, line heights, tracking, color, and shadow aligned with the Hero; the Hero keeps its own `.hero-title` styles in `src/app/globals.css`. Use sentence case (for example, “Курсы тату” and “Наши услуги”). Preserve smaller `h3`/`h4` subheadings and readable Roboto body text; allow long titles to wrap naturally.
- Do not modify generated shadcn primitives in `src/components/ui/**` directly, including styles, variants, sizes, or behavior: regeneration or upstream updates would overwrite those edits. Keep custom behavior in project wrappers as well. Use `CustomButton` from `src/components/shared/CustomButton.tsx` for the menu trigger and retry action. It composes the shadcn Button and defines Tailwind styles for each action. Keep semantic tokens in `src/app/globals.css`. Import the shadcn Sheet directly and use its default styles. Use public props, `className`, and documented `data-slot` hooks; verify affected states after a shadcn update.
- Gold marks actions, selection, and restrained emphasis. Dark gold is for decorative details and boundaries, not small text. Burgundy is a secondary surface accent, not an error color. Keep semantic destructive/error, warning, and success tokens separate; green is reserved for meaningful success states.
- Text buttons and links must not contain decorative icons or arrows. Never underline links, including on hover, active, or focus, and never simulate an underline with a pseudo-element. Preserve necessary control icons: menu controls, modal close, gallery navigation/zoom, and map controls.
- Use short color/fill/opacity transitions and subtle press feedback. Hover brightens primary actions; active uses the pressed token. Keep link cues visible at rest (weight, context, or surface), and provide a clearly visible `focus-visible` outline. Hover must not be required to understand an action.
- Preserve Liquid Glass, the header's full-width-to-capsule handoff, Pill Nav, GSAP ScrollTrigger, and the cinematic Hero-to-About transition. Adapt their colors without replacing their architecture or adding a global scroll smoother.

## Typography Motion System

- In every new section, wrap each native content heading from `h1` through `h6` in `<ScrollFloat>`. Wrap each paragraph, price, list entry, and other reading text in `<FadeContent>`. Import both from `@/components/shared/TypographyMotion`. Each component takes one native element and keeps its tag, typography utilities, and position in the layout.
- For headings with badges, screen-reader descriptions, or art-directed line breaks, mark the visible text runs with `data-float-text`. For mixed text and links, apply Fade Content only to the reading text. Navigation, actions, form fields, map and gallery controls, status messages, and footer legal text keep their own behavior.
- Use the shared GSAP timing and viewport settings in `TypographyMotion.tsx`. The Hero uses `playback="intro"` for its opening copy and `playback="scene"` for text that the existing film timeline controls. Keep the About handoff on that same timeline. Render readable HTML before hydration and revert all text effects when reduced motion is active.
- Check the accessible heading name and line breaks with motion enabled, with reduced motion, and with JavaScript disabled. Check a heading and paragraph during ordinary scrolling. Once a paragraph enters the viewport, its fade must reach full opacity even if the visitor stops scrolling.

## Quality, safety, and performance

- Preserve semantic structure, clear action labels, image alt text, visible focus, and keyboard access. Target text contrast of at least 4.5:1 (3:1 for large text). Respect `prefers-reduced-motion` and existing reduced-transparency fallbacks.
- Do not put secrets in client code or `public/`; the IndexNow verification key is intentionally public. Use `rel="noopener noreferrer"` for external `target="_blank"` links. Do not insert untrusted HTML. JSON-LD already escapes `<`.
- Preserve `next/image` optimization, dimensions, and priority loading of the first Hero image. Load heavy client libraries only when needed. The gallery and map already use dynamic imports; the map initializes near the viewport and has a fallback. Clean up observers, handlers, video seeking, and library instances.
- For GSAP in the existing dependency set, retain scoped `gsap.matchMedia()` with `revert()` cleanup; do not add `@gsap/react` just to replace working lifecycle code. Keep the scroll timeline on one top-level ScrollTrigger and animate its children rather than the pinned stage.
- For contact, pricing or SEO changes, cross-check the visible page, map, `mocks.ts`, `config.ts`, metadata and JSON-LD. The confirmed address is 65 Tighina Street, Chișinău.
