# Hero and About handoff

Scope: the first two sections of the studio homepage. Mode: Persuade / Experience. Preserve existing contacts, offers, photographs, fonts, video assets, and the independent Liquid Glass header layer. The global Black & Champagne Gold system now replaces the former green accent.

## Direction contract

THESIS: One continuous scene turns an idea into an image: floating ink becomes a koi and gives way to the studio's approach.

OWN-WORLD: Near-black surfaces, red and gold ink, Sedgwick Ave Display for the name, Roboto for information, and restrained champagne actions. Use the central semantic tokens; no decorative action icons or link underlines.

STORY: Visitors immediately understand the studio, city, and contact action. Scrolling reveals the transformation and the studio's approach; scrolling back restores the ink scene.

FIRST VIEWPORT: Desktop places the large two-line wordmark on the left, overlapping the square artwork on the right. Mobile places the complete square artwork above the single-line name and actions. The poster is visible before the video loads. The lower caption is ordinary local-service text, not a scroll link.

FORM: seed: none (pinned). The prior user direction requested one continuous cinematic scene with GSAP ScrollTrigger, pin, scrub, and Timeline. The signature is reversible video scrubbing followed by a downward koi handoff. CSS entrance starts on first styled paint: 800ms, cubic-bezier(0.16, 1, 0.3, 1), 80ms stagger. Scroll scrub: 450ms with linear video time. On mobile, after the copy leaves, the square moves toward the vertical center before descending into the handoff. The current user direction pins Black & Champagne Gold and preservation of the existing motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Asset provenance and verification scope

`public/videos/koi.mp4` was supplied by the user and is preserved. `koi-scroll.mp4` is its optimized copy; `koi-poster.webp` is the copy's first frame. No new shipping raster assets are introduced by the global design-system refresh. `DESIGN.md` and README describe the implemented video scene, GSAP, header, tokens, and fallbacks. Browser emulation does not establish physical iOS/Android device behavior.
