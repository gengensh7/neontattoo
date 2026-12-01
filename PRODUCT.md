# Neon Tattoo product

## Platform

web

## Purpose and audience

A Russian-language tattoo studio website in Chișinău introduces the studio's work, services, indicative prices, and contact details, and directs visitors toward an advance appointment. Content suggests an audience interested in tattoos, piercing, permanent makeup, and beginner tattoo training. This is an inference from the website, not validated audience research.

## Implemented experience

- The homepage includes the cinematic ink-to-koi Hero, studio advantages, a ten-photo scroll gallery with process information and full-size viewing, service cards, training course, contacts, and map. Navigation links to sections. The mobile Sheet provides the same destinations.
- The fixed header retains Liquid Glass, its full-width-to-capsule handoff, and Pill Nav. GSAP ScrollTrigger connects Hero and About. Reduced-motion, video-poster, no-JavaScript, and map fallbacks remain available.
- Starting service prices: small tattoo 300 MDL, large tattoo 1200 MDL, permanent makeup 900 MDL, piercing 150 MDL. The page describes individual project pricing. Source: `sections/mocks/mocks.ts`.
- Individual training costs €450 for seven days: one theoretical day and six practical days. The program, materials, bonuses, diploma details, and stated benefits are in `Course.tsx`.
- Appointments require prior contact. Visitors can call, open Telegram from service cards, or visit Instagram. WhatsApp and Viber are listed beside the phone number. There is no embedded booking form, calendar, payment, or appointment confirmation.
- Contacts include opening hours, a Google Maps link, and an interactive Leaflet/OpenStreetMap map. SEO metadata, JSON-LD, sitemap, robots, web manifest, Google Analytics, and IndexNow are present.
- The Hero's former scroll link is ordinary visible text describing individual tattoos in Chișinău. It provides studio/location context and is not a control.

## Visitor journeys

1. Explore services and real work, open portfolio photographs, compare starting prices, then contact the studio.
2. Review the course program and call about enrollment.
3. Find the address and opening hours, open the map, or use the listed contact channels.

## Visual and interaction commitments

- Black & Champagne Gold is the site-wide identity, inspired by the supplied gold, red, and black ink video. Near-black surfaces and warm readable text lead; gold identifies actions and burgundy supports a small number of surfaces. Avoid excessive gold, glow, and added decoration. `DESIGN.md` documents the actual tokens and states.
- Keep the Russian interface, real portfolio, recognizable lettering, and existing cinematic interactions. Do not introduce new dependencies or product flows for a visual change.
- The NeonTattoo Hero wordmark retains its original Sedgwick Ave Display font. Main Russian section titles use Caveat with Cyrillic support at the same responsive size, line height, and tracking. Write the single `h1` and section `h2` elements directly in their sections, with Tailwind styles written separately on every section title, without a shared Heading component or heading class; use sentence case. Smaller subheadings and body copy retain their reading hierarchy.
- Text buttons and links contain no decorative icons/arrows and never use underlines, including hover/active states. Necessary control icons remain. Use restrained fills/colors/press feedback, visible keyboard focus, and clear link cues at rest.
- Keep semantic error, warning, and success colors independent from the brand palette, and support reduced motion and keyboard access.

## Constraints and unresolved questions

- Starting prices are not final quotes, and opening a contact link is not a completed booking. The studio confirms terms and actual cost.
- The visible page and map popup use Tighina 65. JSON-LD uses Strada Albișoara 4, Atrium, with different coordinates. Confirm the correct address before changing these facts.
- There is no confirmed roadmap in the repository. Do not describe absent features as planned or invent testimonials, guarantees, or business metrics.
- This is a frontend site without a custom backend, API, database, or authentication. Development takes place on `dev`; commits, pushes, and deployments require a separate request.
- Project Markdown is maintained in English; the website interface is not translated as part of documentation work.
