# Neon Tattoo

A Russian-language, single-page website for the Neon Tattoo studio in Chișinău. Built with Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, and pnpm. The visual system is Black & Champagne Gold, inspired by the supplied ink-to-koi film.

Read [AGENTS.md](AGENTS.md) for development rules, [DESIGN.md](DESIGN.md) for implemented tokens/interactions, and [PRODUCT.md](PRODUCT.md) for business facts and constraints. Work on `dev`; do not commit, push, deploy, add dependencies, or alter business logic as part of a design refresh. Preserve existing local edits.

## Local development

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Reuse an existing development server for this checkout if one is already running.

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm test:indexnow
INDEXNOW_DRY_RUN=1 pnpm build
pnpm start
```

`pnpm start` requires a completed production build. Plain `pnpm build` runs IndexNow after a successful build and can make network requests; use the dry-run environment variable for local verification. Next.js build/font loading may still require network access independently of IndexNow.

The homepage composes sections from `src/widgets/` in `src/app/(site)/page.tsx`. Each widget owns its UI and behavior. The studio catalog in `src/entities/studio-catalog/` supplies photographs and offers to the page and SEO. Generated shadcn primitives are in `src/components/ui/` and must not be edited directly. Shared project components live in `src/components/shared/`. The mobile menu imports the default shadcn Sheet directly. Roboto, Caveat and Sedgwick Ave Display load through `next/font/google`. There is no custom backend, database, authentication, or booking form.

## Design-system maintenance

Use one full-width project `container` for section content and standard responsive Tailwind utilities for layout, type and spacing. Keep project-owned class names in lowercase kebab-case. See the [Tailwind-first rules](AGENTS.md#tailwind-first-styling) and the [design guide](DESIGN.md#tailwind-first-implementation).

`src/app/globals.css` owns semantic CSS variables and Tailwind aliases. Use near-black `background`/`secondary`, ivory `foreground`, champagne `primary`/`primary-hover`, and the restrained burgundy `accent-surface`; see DESIGN for exact values and supported status tokens. Do not duplicate color literals in components. The static web manifest's literal theme/background values must match the CSS background token.

Text links and buttons have no decorative icons/arrows and no underlines in any state. Retain necessary control icons. Use clear labels, visible focus, distinct resting link cues, short color/fill transitions, and reduced-motion-safe press feedback. Error, warning, and success colors remain semantic; green is not a brand accent.

Inspect desktop, tablet, and mobile in Chrome DevTools and Playwright after UI changes. Check the full page, keyboard focus, active navigation, Sheet focus trapping/Escape, PhotoSwipe navigation/close, map controls and fallback, short viewports, reduced motion, and missing-page/error presentation. Confirm there are no obsolete green accents or link underlines. Do not add tests that merely mirror implementation.

## IndexNow

The ordinary `DOMAIN_URL` constant in `src/lib/config.ts` supplies the domain to Next.js and IndexNow. No domain or key environment variable is required.

The script discovers the verification key in `public/<key>.txt`. Exactly one valid key file must exist: the filename without `.txt` and the content must match exactly, without a trailing newline. A key is 8–128 characters long and may contain a–z, A–Z, 0–9, and hyphens. Other text files are ignored. This verification file is intentionally public. To rotate the key, replace the old file in `public/` and publish the new file. Submission stops if the local and public verification files disagree.

```bash
pnpm build                       # next build --webpack, then IndexNow on success
pnpm indexnow                    # resubmit after publication
INDEXNOW_DRY_RUN=1 pnpm build     # check build and automatic invocation without IndexNow network requests
pnpm indexnow --dry-run          # local sitemap/build HTML; no network
pnpm indexnow --dry-run --online # GET public key/pages; no IndexNow POST
pnpm test:indexnow               # mocked fetch; no real submissions
```

Automatic invocation is part of the `build` command through `&&`; it does not depend on pnpm's `enablePrePostScripts` setting and never runs after a failed build. IndexNow failures are logged without changing a successful build's exit code. When the build precedes deployment, the public key may not exist yet. After publication, run `pnpm indexnow` in the production environment with the same domain. In CI, this is a separate step after a successful deployment.

The script reuses `/sitemap.xml`: first Next.js build output in `.next/server/app/**/*.body`, then `out/` and `public/`, and finally the public sitemap if local output is unavailable. Sitemap indexes, nesting, and cycles are supported; external sitemaps/URLs are discarded. No new sitemap generator is introduced. Check a dynamic sitemap after deployment with `--dry-run --online`; a local dry run skips pages without prebuilt HTML.

Before real submission, the script verifies the HTTPS key file, each page's available HTML, `X-Robots-Tag`, robots/bingbot meta, and canonical URL. Duplicates, API/admin/internal URLs, errors, and redirects are excluded. Local dry runs inspect build HTML but cannot see hosting headers or restrictions. The existing `robots.ts` permits crawling.

Submissions go to the [official IndexNow API](https://www.indexnow.org/documentation) in batches of up to 10,000 URLs. Each request has a 10-second timeout and up to two retries for network/temporary HTTP errors, honoring `Retry-After` with waits capped at 10 seconds.

Localhost, IP addresses, test domains, and common preview domains are blocked. Vercel and Netlify checks use `VERCEL_ENV`/`VERCEL_TARGET_ENV` and `CONTEXT`; when `DEPLOY_ENV` is present it must equal `production`. On Cloudflare Pages, `CF_PAGES_BRANCH` must equal an explicitly supplied `CF_PAGES_PRODUCTION_BRANCH`. For custom CI, set `DEPLOY_ENV=preview` on preview jobs: the script cannot identify an arbitrary preview environment without a signal.

## Cinematic Hero and navigation

`src/widgets/hero/model/useHeroScene.ts` connects the Hero video to the start of About through one GSAP timeline. It coordinates the opening frame, copy entrance, reversible scroll-driven seeking, and a downward koi handoff revealing the studio advantages. The lower caption describes the local tattoo service and is plain text. Header/Liquid Glass remain independent; there is no global scroll smoother. About remains a Server Component passed through `children`.

The header begins full width and docks into a glass capsule after 32px of scroll. It retains its refractive bevel, blur fallback, and reduced-transparency surface. Desktop Pill Nav keeps its reversible circular fill/rolling labels, current-section state, and keyboard-focus behavior. Mobile navigation uses a lazily imported Radix Sheet.

The Hero wordmark and description use the shared typography entrance on hydration. The booking actions use an 800ms CSS entrance with a 160ms delay from the first styled paint. A server-rendered `pinSpacer` keeps the scene subtree stable during pin/refresh and prevents entrance animations from restarting when elements move.

The repository ships `koi-scroll.mp4`, the 1080 × 1080 H.264 copy of the supplied film at 25fps, without B-frames or audio, with a keyframe every four frames (160ms) and faststart. `koi-poster.webp` is its first frame. It loads with priority through `next/image` and stays beneath the video during loading/errors. One square asset serves all screen sizes with `object-fit: contain`; its black matte blends into the dark stage.

To reproduce the assets, supply the original film as `public/videos/koi.mp4` and run FFmpeg.

```bash
ffmpeg -i public/videos/koi.mp4 -map_metadata -1 -an \
  -vf 'scale=1080:1080:flags=lanczos,setsar=1' \
  -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p \
  -g 4 -keyint_min 4 -sc_threshold 0 -bf 0 -movflags +faststart \
  public/videos/koi-scroll.mp4
ffmpeg -i public/videos/koi-scroll.mp4 -frames:v 1 \
  -c:v libwebp -quality 88 public/videos/koi-poster.webp
```

At `prefers-reduced-motion: reduce` or viewport heights below 560px, the video is not downloaded and the long track/pin is disabled. Without JavaScript, the poster, contacts, and normal section sequence remain usable. Video failures keep the poster and content available. Seek requests coalesce to the latest requested frame and wait for any ongoing decode. Handlers, video state, and ScrollTrigger are cleaned up on teardown.

## Search and recovery checks

The homepage owns the canonical URL, social preview and `TattooParlor` JSON-LD. The sitemap lists the homepage and its ten portfolio photos. On a local production build, request a missing nested URL and check for HTTP 404, a dedicated title and the framework's `noindex` directive. The studio address and map coordinates come from `src/lib/config.ts`. Service prices are minimums in MDL, and each training program has its own fixed price in EUR.
