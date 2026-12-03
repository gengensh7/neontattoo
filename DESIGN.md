---
name: Neon Tattoo
description: Black & Champagne Gold design system for the tattoo studio website
colors:
  background: "#080808"
  secondary: "#141414"
  surface-raised: "#211E1B"
  primary: "#D4A76A"
  primary-hover: "#F0D5A2"
  primary-strong: "#9C713C"
  foreground: "#F5F0E8"
  muted-foreground: "#A39B91"
  secondary-accent: "#650E18"
  destructive: "#FF9B92"
  warning: "#F3C969"
  success: "#86C79C"
typography:
  body:
    fontFamily: "Roboto"
  display:
    fontFamily: "Sedgwick Ave Display"
    fontSize: "clamp(96px, 9.5vw, 136px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Caveat"
    fontSize: "clamp(96px, 9.5vw, 136px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  label:
    fontFamily: "Roboto"
    fontSize: "14px"
    fontWeight: 700
rounded:
  base: "0.65rem"
  capsule: "999px"
  text-link: "4px"
components:
  booking-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    typography: "{typography.label}"
    rounded: "{rounded.capsule}"
    padding: "0 22px"
  booking-primary-hover:
    backgroundColor: "{colors.primary-hover}"
---

# Neon Tattoo design system

## Overview

**Creative North Star: "Black & Champagne Gold"**

Black & Champagne Gold takes its material cues from the supplied film of gold, red, and black ink transforming into a koi. Visitors browse real studio work against quiet, dark surfaces; the film and photography provide the visual drama. Warm ivory text carries hierarchy, champagne identifies actions, and burgundy appears only as a restrained supporting surface. Avoid large gold fields, colored glows, gratuitous gradients, and additional decorative effects.

The existing composition, Russian interface, studio photography, brand lettering, and cinematic Hero-to-About transition remain. The raster header logo is presented with a monochrome, warm CSS filter to remove its former green cast; the source image is preserved.

**Key Characteristics:**

- Near-black surfaces with warm, readable text.
- Restrained champagne actions and burgundy supporting surfaces.
- Real photography, ink-to-koi film, Liquid Glass, and reversible motion.

## Colors

`src/app/globals.css` is the source of truth. `@theme inline` maps semantic variables to Tailwind utilities, such as `bg-background`, `text-primary`, and `border-border`. The same dark palette applies at `:root` and `.dark`; there is no light-theme toggle. Do not add raw HEX/RGB/OKLCH colors or palette utilities in components.

### Primary

Champagne (`--primary`) marks actions, links, selection, and active navigation. Its brighter hover tone (`--primary-hover`) also supplies the focus ring. Dark gold (`--primary-strong`) is reserved for decorative markers and subtle highlighted borders, not small text. Pressed primary surfaces use `--primary-active`, an 80% primary mix with dark gold; dark action text uses the background alias `--primary-foreground`.

### Secondary

Burgundy (`--secondary-accent`) supports a small number of surfaces and never communicates an error. The course inclusions panel uses `--accent-surface`, an 18% burgundy mix with the secondary surface.

### Neutral

| Token                               | Role and use                                                     |
| ----------------------------------- | ---------------------------------------------------------------- |
| `--background`                      | Page and cinematic stage                                         |
| `--secondary`                       | Supporting sections, footer, fields, loading/fallback surfaces   |
| `--surface-raised`                  | Raised surfaces, pricing headers, quiet hover fills              |
| `--foreground`                      | Headings and primary reading text                                |
| `--text-secondary`                  | Supporting prose; 80% foreground mixed with background           |
| `--muted-foreground`                | Captions and secondary information                               |
| `--card`, `--card-foreground`       | Secondary / foreground aliases for pricing cards                 |
| `--popover`, `--popover-foreground` | Raised surface / foreground aliases for popover components       |
| `--muted`, `--accent`               | Secondary / raised-surface aliases for subdued/interactive areas |
| `--border`                          | Quiet boundaries; 18% foreground mixed with background           |
| `--input`                           | Control boundaries; 45% foreground mixed with background         |
| `--ring`                            | Primary hover alias for keyboard focus                           |

`--glass-surface`, `--glass-translucent`, `--glass-highlight`, and `--glass-edge` derive from the same neutral tokens. `--shadow-color` is black and is used only for offset depth, never a colored halo. The static manifest needs literal platform colors; keep `theme_color` and `background_color` synchronized with `--background`.

### Semantic status colors

| Token                      | Meaning                                     |
| -------------------------- | ------------------------------------------- |
| `--destructive`            | Errors, invalid fields, destructive actions |
| `--destructive-foreground` | Background alias on a destructive action    |
| `--warning`                | Meaningful warnings                         |
| `--success`                | Meaningful successful operations only       |

Never replace status colors with gold or burgundy. Pair any status with a clear label; color alone does not communicate its meaning. The site has no booking form or success workflow; these tokens support future controls without inventing a new product flow.

## Tailwind-first implementation

Project-owned classes use lowercase kebab-case with one hyphen between words, as in `site-header-glass` and `ink-story-stage`. A named class belongs on an element when CSS or JavaScript needs to select it. Library-owned selectors follow the library's spelling.

Use one project `container` per section's content. Its built-in width and side padding align the gallery, services and neighboring sections. The heading row and the service deck span the same content edges. Keep the container free of additional width caps, fractional outer wrappers and extra side gutters. Photographs and text can share space inside that width.

Compose ordinary layouts with flex, wrapping, standard column widths, spacing and breakpoint utilities. Use `gap-4`, `mt-6`, `mb-4`, `p-6`, `h-44 sm:h-52` and `text-3xl lg:text-6xl` as examples. Avoid custom grid tracks, character-width caps, hand-tuned offsets and per-component fluid size formulas. The Tailwind-first rules in AGENTS.md apply to new work and edits to existing sections.

Use semantic colors such as `text-text-secondary` and `bg-surface-raised`. Section headings use the shared display size, leading, tracking and shadow tokens. The existing Hero track, Liquid Glass and header handoff retain their coordinated geometry in the global stylesheet. Scroll effects measure the rendered layout when they need exact travel distances.

Booking actions use `<CustomLink href="…" text="…" />`. Use `variant="secondary"` for an outlined action and `variant="text"` for an inline contact link. The component owns the shared hover, pressed, and reduced-motion styles. Callers supply local dimensions and spacing through Tailwind utilities.

## Typography

- Roboto carries body copy, controls, and smaller `h3`/`h4` subheadings. Preserve the original Sedgwick Ave Display 400 on the NeonTattoo Hero wordmark. Russian section titles use Caveat 700 because Sedgwick has no Cyrillic glyphs. All three families are loaded through `next/font/google` in `src/app/layout.tsx`; do not replace the brand face when adjusting section typography.
- Write native `h1`/`h2` elements directly in each section, without a shared Heading component. Use one `h1` with `.hero-title` for NeonTattoo and native `h2` elements for advantages, galleries, process, services, course, and contacts. Write the complete Tailwind typography utilities separately on every `h2`; do not use a shared heading class or reusable class string. Keep responsive sizes, line heights, tracking, color, and shadow aligned with the Hero’s own CSS in `src/app/globals.css`; their font families and weights are intentionally distinct. Use sentence case, including “Курсы тату” and “Наши услуги”, without uppercase transforms.
- The frontmatter display values apply equally to the Hero and section titles at the same viewport. Below 1024px all use `clamp(56px, 16.8vw, 88px)` and a 1.1 line height. At widths of at least 768px and heights up to 700px all use 88px; below 560px height this becomes `clamp(52px, 16svh, 72px)` with a 0.96 line height. Only the Hero controls its two-word composition separately. Section titles use balanced natural wrapping, without forced line breaks.
- The gallery introduction pairs its two-line title and prose with the opening print on wide screens. On phones, the title, print and prose follow in reading order.
- Supporting descriptions sit below headings. Hero prose uses 17px / 1.65 on desktop and 15px / 1.6 below 1024px. Booking labels use the frontmatter label role; desktop navigation uses 14px at weight 500.
- Pricing numerals use tabular figures. Removed image flourishes do not need replacement ornament.

### Typography Motion System

Every content heading from `h1` through `h6` uses Scroll Float. Whole words rise by 60% of their height, preserving the connected strokes in Caveat and the original wordmark. The reveal follows scroll from the bottom of the viewport to the 64% line with a 250ms scrub. Words share a 640ms base tween with `sine.out` easing and up to 180ms of stagger across the heading. [React Bits Scroll Float](https://reactbits.dev/text-animations/scroll-float)

Paragraphs, prices, list entries and captions use Fade Content. Viewport entrances start at 85% opacity so muted text stays readable even when scrolling stops on the first frame. A paragraph reaches full opacity in 640ms independently of further scrolling. Headings share the readable starting opacity and retain their word movement. The timed intro and the film handoff keep their own starting opacity. [React Bits Fade Content](https://reactbits.dev/animations/fade-content)

Use the two components from `src/components/shared/TypographyMotion.tsx` around the existing semantic elements. The Hero wordmark and description enter together on hydration. Their exit and the lower captions follow the film. At the About handoff, the heading and description start transparent and complete their entrance within the existing 0.20 timeline interval. On short screens the handoff text follows normal viewport motion. Reduced motion and JavaScript-free rendering show the complete text in its reading position.

### Semantic content and discovery

Write semantic HTML first and style the owning elements with Tailwind. Each page has one main landmark and a native heading outline. Groups of facts use lists with adjacent labels and values. The project excludes `dl`, `dt` and `dd`. A visible keyboard focus indicator, a skip link and named dialog controls support navigation throughout the page.

Keep the same meaningful text and links available to readers and crawlers in server HTML. Apply GSAP to the rendered content and preserve its accessible name through text splitting. The homepage owns its canonical, Russian search and social copy, and studio structured data through the App Router conventions documented in AGENTS.md.

## Layout

- The container is centered with 16px horizontal padding. Gallery photographs follow a vertical wave with space on either side for the copy. Reduced motion lays out the portfolio in two columns, three from 768px and four from 1280px. Services use a full-container column of cards. At 768px the photograph and details sit side by side within each card.
- Sections commonly use 64px vertical spacing, increasing to 96px at 768px. Common section gaps are 40px; cards usually use 24px padding, with 20px on the course inclusions panel before 640px.
- The Hero is `100svh`, with a wide desktop scene and a stacked scene below 1024px. Keep CTA labels readable at narrow and short viewport sizes.

## Elevation & Depth

Most surfaces use tonal layering and quiet boundaries. The supplied film and real photographs carry visual depth. The independent Liquid Glass header adds neutral highlights, a refractive bevel, blur, and a low black shadow; preserve that material rather than extending it to every card. Its outer shadow is `0 12px 32px` with the black shadow token at 22% opacity. The Hero wordmark uses a soft text shadow (`0 4px 32px`, black at 30%). Do not add colored halos.

## Shapes

The base radius comes from `--radius`; About photographs use it directly. Pricing cards and the course inclusions panel use the larger radius derived by adding 4px. Primary actions and header controls are capsules; circular Pill Nav fills remain clipped within those capsules. Small text links have the frontmatter text-link radius so hover surfaces and focus remain tidy.

## Components

Keep each visual effect with its widget. The header owns its glass filter, displacement map and docking behavior. The Hero owns video seeking and the About handoff. Courses owns the photograph reveal, program progress and ink motion. Share the typography entrance only where headings and reading text use the same treatment. See the ownership rules in [AGENTS.md](AGENTS.md#architecture-and-structure).

### Buttons, links, and states

Keep generated shadcn files in `src/components/ui/` unchanged. Shared project components live in `src/components/shared/`. `CustomButton` composes the shadcn Button and owns the styles for its two actions, `menu` and `retry`. The mobile menu uses the default shadcn Sheet panel, overlay, close control, and transitions. Global semantic tokens remain in `src/app/globals.css`. Use these extension points for future customization and verify them after upstream updates instead of patching generated components.

- **No decorative icons or arrows inside text buttons or links.** A text label must carry the action. Necessary icon controls remain, including modal close, gallery previous/next/zoom, and map zoom/marker controls.
- **No underlines in any link state.** Do not recreate one with a border, pseudo-element, or expanding line.
- Gold buttons use background-colored text. Booking actions have a 46px minimum height and the frontmatter padding; Hero booking actions increase to 52px on desktop and 50px below 1024px, with fitting rules for narrow or short viewports. The mobile menu button is 46px high with 22px horizontal padding. The retry button is 44px high with 20px horizontal padding. Secondary buttons use a dark/transparent surface, visible neutral border, and ivory text. Text links use champagne and stronger weight; inline contact links also use a supporting surface so they remain distinguishable at rest.
- **Hover:** primary fill changes to `--primary-hover`; secondary boundaries/text brighten with restrained surface feedback. Pill Nav retains its circular gold fill and rolling labels. No decorative arrow movement.
- **Active/pressed:** primary fill changes to `--primary-active`; secondary actions use a darker surface. Booking buttons may move down 1px. This movement is disabled under reduced motion.
- **Current section:** Pill Nav keeps its filled state with dark text and `aria-current="location"`. Do not communicate current location with an underline.
- **Keyboard focus:** a 2px `--ring` outline with 4px offset is the default. Gallery and library controls use inset outlines where an outside outline would be clipped. Section links move focus to their destination. Keyboard navigation shows the outline there, and touch navigation keeps the section clear.
- Disabled controls suppress interaction and lower opacity. Invalid fields use the destructive boundary token.
- Color/fill transitions are usually 180–200ms. Prefer explicit transitioned properties. Touch targets are generally at least 44px; reduced motion removes nonessential movement and transitions.
- Selection, caret, native control color scheme, and scrollbars inherit the theme. Preserve text contrast of 4.5:1, or 3:1 for large text; do not use dark gold as body/link text.

### Navigation

- **Liquid Glass / Handoff Nav:** the fixed header begins full width, then docks into a capsule after 32px of scroll. Chromium refracts the live backdrop through separate RGB channels. Safari and Firefox use frosted blur with a diagonal highlight. Reduced transparency uses an opaque dark surface. Below 1024px the header opens the lazy Radix Sheet menu. [React Bits Glass Surface](https://reactbits.dev/components/glass-surface)
- **Pill Nav:** GSAP owns a scoped, reversible circular fill and rolling text. Active location and keyboard focus share the filled state. Reduced motion uses an opacity-only treatment. Preserve observer/listener cleanup.

### Loading, errors and missing pages

- The homepage renders immediately. Reserve the final area of each asynchronous component. Present the map's short Russian status on its secondary surface and keep the Google Maps link available in its caption. The poster covers the film's initial load. The mobile menu keeps its trigger in place while the Sheet loads and can fall back to the footer navigation.
- Runtime errors use a descriptive Russian heading, a short recovery message, a champagne retry button and a secondary home link. Keep technical exception details out of the interface. PhotoSwipe uses localized controls and an inline image error.
- The missing-page composition pairs the 404 numerals with existing gold ink artwork and a Caveat heading. A single champagne link returns to the homepage. Shared GSAP entrance timing applies to the copy, with complete text available on first render and under reduced motion.
- Add local loading feedback only for real work. Keep page transitions free of blocking preloaders and artificial delays.

### Hero and About

- The first viewport identifies the studio, Chișinău, and the booking action. On desktop, place the two-line wordmark on the left so it overlaps the square artwork on the right. Below 1024px, place the full square above the single-line wordmark and actions.
- One GSAP ScrollTrigger timeline pins the stage and advances the video playhead linearly as the ink becomes a koi. The copy fades, the artwork moves toward the vertical center on smaller screens, and the koi descends as About appears. Scrolling back reverses the sequence. The CSS track reserves `340svh` and the scrub is 0.45s. The Typography Motion System controls the text entrances. The booking actions keep their 800ms CSS entrance and 160ms delay. Do not replace this architecture or introduce a global scroll smoother.
- `public/videos/koi-scroll.mp4` is the optimized film and `public/videos/koi-poster.webp` is its first frame. The video and poster blend their black matte into the near-black background. Keep the poster prioritized through `next/image` and visible during loading or a video error.
- At reduced motion or viewport heights below 560px, the video is not downloaded and the long track/pin is disabled. Without JavaScript, the poster and normal content flow remain. GSAP scopes revert on cleanup.
- The lower Hero caption is plain local-service text, not a scroll control.

### Services

The four cards pair real studio photographs with starting prices, service lists and the existing booking links. One ScrollTrigger pins a viewport tall enough for one complete card and its exposed edges. The active card stays still for reading between transitions. During a transition the next card slides into that viewport while the previous one recedes. All four service names appear below the progress line, in a column on phones and a row from the medium breakpoint. Fine pointers add a shallow tilt and a champagne highlight. Keyboard focus brings the relevant card into view. Reduced motion, viewports too short for a complete card and JavaScript-free rendering use normal document flow.

### Gallery, map, and fields

- **Gallery.** The introduction and portfolio share ten unfiltered studio photographs and one on-demand PhotoSwipe collection. Each print rotates continuously within Tailwind's `perspective-midrange` and faces the visitor at its greatest depth halfway through the turn. Adjacent prints have a positive gap. A single ScrollTrigger drives the sequence in both directions. Compact viewports use shallower turns and depth. Keyboard focus flattens the selected print. The original motion reference is [Codrops Variation 2](https://github.com/codrops/RotatingOnScrollAnimations/blob/main/js/index2.js).
- **Map:** Leaflet initializes near the viewport with standard OpenStreetMap tiles, a custom studio pin, and an always-open studio popup. Below the medium breakpoint, the map is taller to fit the popup, zoom controls, and linked attribution. A map failure still offers Google Maps.
- **Forms:** there is no live booking form. Shared field styles cover surfaces, placeholders, focus, and invalid states. Action buttons support keyboard focus, disabled, and pressed states.

## Do's and Don'ts

- **Do** use the central semantic tokens, maintain visible focus, and preserve the Russian interface and English project documentation.
- **Do** preserve Liquid Glass, the header handoff, Pill Nav, GSAP lifecycle cleanup, original photography, and media/fallback behavior.
- **Do** keep studio facts, contact channels, starting prices and course terms consistent with the visible page and `PRODUCT.md`.
- **Don't** add decorative icons/arrows to text buttons or links, or underlines in any state; functional control icons remain necessary.
- **Don't** use dark gold for small text, green as brand decoration, or gold/burgundy in place of semantic status colors.
- **Don't** add decorative effects, a global scroll smoother, testimonials, claims, booking confirmations, or a new submission flow during a visual refresh.
