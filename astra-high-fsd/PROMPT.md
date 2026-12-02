# NeonTattoo Architecture Refactoring and Universal Starter Kit v1.1

Perform a comprehensive but pragmatic frontend architecture refactoring of the existing NeonTattoo project, then incorporate the resulting architectural principles into the universal Codex Starter Kit for future projects.

The goal is professional, human-readable, maintainable code with clear ownership, separation of concerns and predictable file organization.

Follow pragmatic Feature-Sliced Design (FSD), KISS, DRY, SOLID and Separation of Concerns.

This is an architecture and maintainability task, not a redesign or feature development task.

Work exclusively on the `dev` branch.

# PHASE 1 — NeonTattoo architecture refactoring

## 1. Inspect the existing architecture

Review the relevant project structure, source files, components, hooks, utilities, types, constants, configurations, imports and server/client boundaries.

Read existing project instructions and inspect current Git status and working changes.

Identify:

- Components with too many responsibilities.
- Large components mixing JSX, animation, calculations and lifecycle logic.
- Incorrectly placed files.
- Component-specific logic stored in global directories.
- Duplicated utilities, hooks, types and constants.
- Unnecessary abstractions.
- Circular dependencies.
- Incorrect architectural dependencies.
- Unused exports, files and obsolete implementation code.
- Opportunities to improve readability and maintainability.

Do not scan node_modules, build artifacts, caches or binary media.

Preserve all existing user changes.

## 2. Architecture direction

Use a pragmatic FSD-inspired architecture adapted to Next.js App Router.

Official references:

- https://feature-sliced.design/docs/get-started/overview
- https://feature-sliced.design/docs/reference/layers
- https://feature-sliced.design/docs/reference/slices-segments
- https://feature-sliced.design/blog/nextjs-app-router-guide

Use architectural layers only where justified:

- `app` — Next.js routing, layouts, providers and application initialization.
- `pages` — page-level composition where appropriate and compatible with framework conventions.
- `widgets` — independent substantial UI sections.
- `features` — meaningful user-facing functionality.
- `entities` — reusable business-domain concepts.
- `shared` — reusable domain-independent primitives, infrastructure and utilities.

Preserve Next.js App Router conventions.

Do not introduce conflicting Pages Router directories.

Do not change existing URLs, layouts, localization routes, middleware, metadata, route handlers or routing behavior.

Do not create empty layers merely to follow architectural terminology.

Adapt the architecture to the project instead of forcing a theoretical structure.

## 3. Component-local organization

Organize complex components and sections as cohesive slices.

Preferred project convention:

```text
widgets/
  header/
    ui/
      Logo.tsx
      Navigation.tsx
      Hamburger.tsx
      GlassFilter.tsx
    model/
      useHeaderAnimation.ts
      useHeaderGlass.ts
    lib/
      createGlassMap.ts
    Header.tsx
    index.ts
```

Keeping the primary composition component at the slice root is an intentional FSD-inspired convention.

Segment responsibilities:

- `ui/` — child components and presentation.
- `model/` — state, behavior, custom hooks, animation orchestration and lifecycle logic.
- `lib/` — local helpers, calculations, transformations and utilities.
- `config/` — meaningful configuration and constants.
- `api/` — existing data-access logic when appropriate.
- `index.ts` — minimal public API for external consumers.

Create segments only when justified by their contents.

Do not create unnecessary folders or separate files for trivial expressions, simple state, tiny callbacks or single-use markup.

Do not extract code merely to reduce line count.

## 4. Header refactoring

Use the existing Header as a representative example.

The existing Header mixes:

- JSX composition.
- GSAP entrance animation.
- Scroll position detection.
- Docked state management.
- requestAnimationFrame scheduling.
- ResizeObserver lifecycle.
- SVG displacement filter markup.
- Canvas displacement map generation.
- Browser feature detection and fallback behavior.

Separate these responsibilities appropriately.

Expected direction:

- `Header.tsx` — composition and connection of hooks.
- `ui/Logo.tsx` — logo.
- `ui/Navigation.tsx` — navigation.
- `ui/Hamburger.tsx` — mobile navigation control.
- `ui/GlassFilter.tsx` — SVG filter markup.
- `model/useHeaderAnimation.ts` — entrance animation, scroll scheduling and docked behavior.
- `model/useHeaderGlass.ts` — refractive glass lifecycle, ResizeObserver and debounced updates.
- `lib/createGlassMap.ts` — Canvas displacement map calculations.
- `index.ts` — public export.

Adapt names and boundaries to the actual implementation.

Preserve the existing Liquid Glass effect, appearance, responsiveness, SVG filters, Canvas displacement map, navigation behavior, CSS selectors, data attributes, animation timing and reduced-motion support.

Ensure proper cleanup of GSAP contexts, listeners, observers, timers and animation frames.

Do not redesign or replace the effect.

## 5. Apply the same principles throughout the frontend

Review all relevant sections:

- Header.
- Hero.
- About.
- Gallery.
- Services.
- Courses.
- Contacts.
- Footer.
- Shared components.
- Other existing frontend pages and features.

For each module:

- Separate presentation from substantial behavior and computation.
- Extract complex GSAP animations into descriptive local hooks when beneficial.
- Extract substantial Canvas, video, image processing and mathematical logic into local library modules.
- Extract substantial child JSX into local UI components.
- Keep component-specific types, constants and configuration within their owning slice.
- Reuse existing implementations.
- Keep simple components simple.

Preserve recently completed Courses layout and animation improvements.

Do not introduce unnecessary abstractions.

## 6. Colocation and ownership

Prefer local ownership over unnecessary global abstraction.

If a helper, hook, type, constant or configuration belongs exclusively to one component or feature, keep it within its owning slice.

Examples:

```text
header/model/useHeaderAnimation.ts
header/lib/createGlassMap.ts
hero/model/useHeroVideoScrub.ts
hero/lib/calculateCanvasSize.ts
gallery/model/useGalleryScroll.ts
courses/config/coursePrograms.ts
```

These examples illustrate placement and naming, not mandatory files to create.

Move code into `shared` only when it represents a genuinely shared, domain-independent responsibility or infrastructure concern.

Do not move component-specific logic into global `hooks`, `utils`, `helpers`, `types` or `constants` directories without justification.

Avoid generic dumping-ground modules such as:

```text
utils.ts
helpers.ts
common.ts
misc.ts
useAnimate.ts
```

Prefer descriptive filenames that communicate purpose.

Avoid speculative reusable abstractions.

## 7. Imports and public APIs

Follow FSD dependency direction where applicable:

```text
app → pages → widgets → features → entities → shared
```

Higher layers may import from appropriate lower layers.

Avoid imports from lower layers into higher layers.

Avoid inappropriate direct dependencies between independent slices on the same layer.

Resolve cross-slice composition at an appropriate higher layer.

Use minimal public APIs.

Example:

```ts
export { Header } from "./Header";
```

External consumers:

```ts
import { Header } from "@/widgets/header";
```

Internal slice imports should normally use direct relative paths.

Avoid unnecessary nested barrel files, wildcard exports, circular dependencies and imports through a slice's own public API.

Preserve tree-shaking and server/client boundaries.

Do not expose server-only modules through client-facing barrels.

Update all affected imports after moving files.

## 8. React and Next.js

- Preserve Server Components wherever possible.
- Keep client boundaries appropriately scoped.
- Do not introduce `"use client"` merely for file organization.
- Keep browser APIs inside appropriate client lifecycle logic.
- Preserve SSR, hydration and rendering behavior.
- Preserve SEO, metadata, localization and structured data.
- Preserve existing accessibility and semantic HTML.
- Do not introduce unnecessary state, effects or memoization.
- Keep TypeScript strict.
- Avoid unnecessary type assertions and `any`.
- Preserve all existing business behavior.

## 9. Styling and visual preservation

This task must not change the website's visual identity.

Preserve all existing:

- Design tokens.
- Typography.
- Colors.
- Spacing.
- Responsive layouts.
- Tailwind utilities.
- CSS classes.
- Animation timing and easing.
- ScrollTrigger behavior.
- Media assets.
- Interactions.
- Accessibility features.

Use Tailwind-first styling and named semantic utilities.

Do not introduce CSS Modules.

Do not rewrite globals.css.

Only make strictly necessary styling reference adjustments related to file relocation.

## 10. Safe implementation workflow

Refactor incrementally in cohesive batches.

Before each migration, determine ownership and dependency boundaries.

Update imports and verify affected behavior.

Preserve uncommitted user changes.

Do not revert unrelated modifications.

Remove duplicate or obsolete code only after confirming that removal is safe, including references through dynamic imports, CSS selectors, runtime configuration, localization and framework conventions.

If a module cannot be safely reorganized without changing business logic or visible behavior, leave it unchanged and document the reason.

Do not force every component into the same directory structure.

## 11. Relevant Skills and MCP

Use only relevant installed Skills and MCP tools.

Potentially applicable Skills:

- `vercel-react-best-practices`
- `gsap-react`
- `gsap-scrolltrigger`
- `gsap-performance`
- `web-design-guidelines`

Potentially applicable MCP:

- Context7 for version-specific documentation.
- Playwright for visual and functional regression checks.
- Next DevTools for targeted Next.js diagnostics.
- Chrome DevTools for targeted runtime debugging.

Do not load every Skill or call every MCP automatically.

Avoid broad reference research and repeated environment diagnostics.

## 12. Project verification

Before completing the project refactoring:

- Verify moved files and updated imports.
- Check unresolved imports and circular dependencies.
- Run configured lint and TypeScript checks.
- Run the existing production build when appropriate after checking script side effects.
- Verify Next.js routing and localization.
- Check hydration, console errors and runtime exceptions.
- Use Playwright for representative desktop and mobile regression checks.
- Capture relevant visual states before and after refactoring where practical.
- Verify affected GSAP animations during forward and reverse scrolling.
- Verify Header docking, Liquid Glass behavior and navigation.
- Verify that recently completed Courses improvements remain intact.
- Review the final Git diff.

Scale verification to the actual scope and risk.

# PHASE 2 — Update universal Codex Starter Kit to v1.1

After completing and verifying the NeonTattoo architecture refactoring, update the existing universal Starter Kit.

Location:

```text
~/Documents/skills-backup/
  AGENTS.md
  DESIGN.md
  PRODUCT.md
  skills-backup.md
```

Read the existing documents before editing.

They are already approved as Starter Kit v1.0.

Make targeted additions and preserve all existing approved engineering, design, SEO, accessibility, security, privacy, analytics, Tailwind, Skills and MCP rules.

Do not rewrite the documents from scratch.

## 13. Update AGENTS.md

Update the Starter Kit version to v1.1.

Add a concise architecture and file organization section covering:

### Architecture

- Prefer pragmatic Feature-Sliced Design where it improves maintainability.
- Adapt architectural layers to the framework, application size and product requirements.
- Use Next.js App Router conventions without introducing routing conflicts.
- Create only architectural layers and segments that have a real purpose.
- Prioritize simplicity over strict architectural purity.

### Separation of concerns

- Keep substantial UI components focused on presentation and composition.
- Extract substantial behavior, lifecycle management and animation orchestration into local hooks.
- Extract complex calculations, processing and transformations into local library modules.
- Extract child UI components when doing so improves readability or ownership.
- Keep trivial logic and markup local.
- Do not split components merely to reduce line count.

### Slice organization

Document this preferred generic convention:

```text
widgets/
  example-section/
    ui/
      SectionContent.tsx
    model/
      useSectionBehavior.ts
    lib/
      calculateSectionValue.ts
    config/
      sectionConfig.ts
    ExampleSection.tsx
    index.ts
```

All segments are optional.

Keeping the primary composition component at the slice root is an intentional convention.

Explain the responsibilities of `ui`, `model`, `lib`, `config`, `api` and the public API.

### Colocation

- Keep component-specific hooks, helpers, types, constants and configurations within their owning slice.
- Prefer local ownership over global directories.
- Move code to shared only when it has a genuine shared responsibility.
- Avoid generic dumping-ground files and speculative abstractions.
- Use descriptive filenames.

### Dependencies and public APIs

- Follow architectural dependency direction.
- Avoid inappropriate cross-slice dependencies.
- Use minimal public APIs for external slice consumers.
- Prefer direct internal imports.
- Avoid wildcard exports, unnecessary barrels and circular dependencies.
- Preserve server/client boundaries.

### Refactoring discipline

- Refactor incrementally.
- Preserve existing behavior and appearance.
- Verify affected imports and functionality.
- Remove obsolete code only after confirming it is unused.
- Do not perform architecture migrations during unrelated small tasks.
- Request approval before undertaking a broad architecture migration unless the current task explicitly authorizes it.

Keep this section compact, practical and applicable to future landing pages, frontend applications and full-stack projects.

Integrate it with existing engineering rules without unnecessary duplication.

## 14. Update DESIGN.md

Add concise design implementation guidance for complex visual components.

Cover:

- Keep visual composition separate from substantial animation orchestration.
- Keep GSAP lifecycle logic and complex scroll effects within the owning component or slice.
- Extract substantial Canvas, video, SVG filter, media-processing and mathematical logic into local library modules.
- Keep animation-specific configuration close to its consumer.
- Reuse shared motion presets only when they serve a genuine common purpose.
- Avoid introducing a centralized animation system for unrelated effects.
- Preserve reduced-motion support, fallbacks and lifecycle cleanup.
- Preserve static-first design and optional cinematic techniques.
- Avoid splitting simple visual components unnecessarily.

Reference the architecture and ownership rules in AGENTS.md rather than duplicating the entire FSD architecture section.

Keep all project-specific design placeholders unfilled.

## 15. Update PRODUCT.md

Keep PRODUCT.md an unfilled universal product requirements template.

Extend its existing Technical Constraints section, if necessary, to allow recording:

- Required architectural constraints.
- Existing architectural conventions.
- Framework and integration constraints.
- Legacy compatibility requirements.
- Approved migration boundaries.

Do not turn FSD into a mandatory business requirement.

General engineering conventions belong in AGENTS.md.

Visual implementation conventions belong in DESIGN.md.

Do not duplicate those rules in PRODUCT.md.

Do not fill project-specific placeholders.

## 16. Preserve skills-backup.md

Do not modify skills-backup.md.

No tools, Skills or MCP servers need to be installed, updated, removed or reconfigured.

Preserve all 16 Skills, six MCP servers, recorded verification evidence and existing recovery instructions.

## 17. Project documentation consistency

If NeonTattoo already has its own AGENTS.md, DESIGN.md or PRODUCT.md, inspect them and synchronize only the applicable architecture and implementation conventions.

Preserve all project-specific decisions, colors, typography, content, business requirements, references and approved architecture settings.

Do not overwrite project documents with unfilled universal templates.

Do not create unnecessary duplicate documentation files.

Keep project documentation and the universal Starter Kit clearly separated.

## 18. Starter Kit quality verification

Verify that the updated universal documentation:

- Remains entirely in English.
- Remains compact and practical.
- Contains no NeonTattoo-specific implementation details.
- Preserves all previously approved rules.
- Contains no contradictory architecture instructions.
- Does not make FSD mandatory for trivial projects.
- Does not encourage unnecessary component fragmentation.
- Maintains clear separation between engineering, design and product requirements.
- Keeps project-specific placeholders unfilled.
- Uses relevant Skills and MCP tools only when necessary.
- Does not require a full repository analysis for every task.

Verify that skills-backup.md remains unchanged.

Avoid additional browser tests, builds or MCP diagnostics solely for documentation edits.

# STRICT RESTRICTIONS

- Work only on the `dev` branch.
- No visual redesign.
- No new features.
- No new dependencies.
- No architecture enforcement packages.
- No new state management libraries.
- No unnecessary abstractions.
- No backend, API, authentication, database or business logic changes.
- No pricing, content or translation changes.
- No unrelated global CSS changes.
- No global Codex configuration changes.
- No Skills or MCP installation or updates.
- No commit, push, merge or deployment.

Authorized modification scope:

1. Relevant NeonTattoo frontend architecture and directly related project documentation.
2. AGENTS.md, DESIGN.md and PRODUCT.md inside `~/Documents/skills-backup/`.

Do not modify unrelated files outside these locations.

# FINAL REPORT

Implement both phases directly rather than returning only a proposal.

Provide a concise report divided into two parts.

## Part A — NeonTattoo

- Previous architecture issues.
- Final directory structure.
- Components and responsibilities separated.
- Files moved, created or removed.
- Duplicate or obsolete code removed.
- Import and dependency improvements.
- Completed technical and visual checks.
- Remaining issues intentionally left unchanged.
- Any limitations or risks.

## Part B — Starter Kit v1.1

- Updated documents.
- New universal architecture conventions.
- New component ownership and organization rules.
- Confirmation that all previously approved rules remain intact.
- Confirmation that project-specific placeholders remain unfilled.
- Confirmation that skills-backup.md remains unchanged.
- Confirmation that no global tools or configuration were modified.

The final goal is a professional, predictable and human-readable NeonTattoo codebase together with a reusable Starter Kit that encourages the same architecture in future projects.

Prioritize simplicity, correctness, local ownership and maintainability over architectural purity.

The website must look and behave the same as before this refactoring.
