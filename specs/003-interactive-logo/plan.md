# Implementation Plan: Interactive Logo (animated IS mark with Info and Statics links)

**Branch**: `003-interactive-logo` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/003-interactive-logo/spec.md`

## Summary

Bring the owner's animated, two-link logo prototype (`logo/IS_logo_links1.html`) into the site as an
Astro component, `InteractiveLogo.astro`, shown large in the Home hero of every released language on a
light Mist Grey panel. The finished artwork is taken from the official `logo/IS_logo_color.svg`
(including its split red line), and the prototype's draw-in animation is kept. The two halves are
real SVG links with `href` in the markup: I goes to `#informatics` and S to `#statistics` on the
Services page of the current language. The animation is progressive enhancement: without JavaScript or
with reduced motion, the finished logo and working links appear at once. The hero photo moves from the
hero into a photo band further down Home.

## Technical Context

**Language/Version**: TypeScript (strict) in Astro components; inline SVG; CSS animations

**Primary Dependencies**: Astro 7, Tailwind CSS v4 (existing). No new packages.

**Storage**: N/A. New UI strings in `site/src/i18n/en.ts` and `de.ts`.

**Testing**: `npm run check`, `npm run build` (release gate), headless Edge screenshots before and after the animation, an overlay comparison with the official SVG, manual keyboard, touch, reduced-motion, and no-JavaScript checks (quickstart.md)

**Target Platform**: Static site; evergreen browsers (CSS `transform-box`, `:has()` used only for the dim-the-other-letter nicety, which degrades gracefully)

**Project Type**: Static multilingual website (`site/`)

**Performance Goals**: Inline SVG under 3 KB, script under 1 KB; animation finishes within 2.5 s (SC-002)

**Constraints**: Logo guidelines (64 px minimum, clear space 1/4 of width, no shadows, no busy photo, color version on light ground); constitution Principles I, II, V; touch targets at least 44 by 44 px; no external requests

**Scale/Scope**: 1 new component, 2 Home views touched through the shared view, 1 Services view (anchors), 2 dictionaries, CSS

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Check | Result |
|-----------|-------|--------|
| I. Brand fidelity | Final artwork is the official SVG's shapes and colors, unaltered; the animation only reveals it; clear space, 64 px minimum, no shadow, light ground per the guidelines | PASS |
| II. Language parity | One component used by the shared `HomeView`; labels from both dictionaries; links resolve per language | PASS |
| III. Classic structure | Header, footer, page set unchanged; logo in header stays | PASS |
| IV. Verifiable content | No new professional claims; labels are the business's own domain names | PASS |
| V. Static delivery, progressive enhancement | Plain script inside the component; links and finished logo work without JavaScript; no client framework | PASS |
| Accessibility | Keyboard focus order I then S, visible focus, accessible names, reduced motion honored, 44 px targets | PASS |

## Project Structure

### Documentation (this feature)

```text
specs/003-interactive-logo/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── interactive-logo.md
└── tasks.md            # created by /speckit-tasks
```

### Source Code (repository root)

```text
site/src/
├── components/
│   ├── InteractiveLogo.astro        # NEW: inline SVG, animation CSS, link halves, replay, script
│   └── views/
│       ├── HomeView.astro           # hero becomes two columns; photo band added below
│       └── ServicesView.astro       # anchors #informatics, #statistics, #both on service rows
├── i18n/
│   ├── en.ts                        # logo labels, replay, aria strings
│   └── de.ts
└── styles/global.css                # hero panel, scroll-margin for anchors
```

**Structure Decision**: One self-contained Astro component holds the SVG, its scoped styles, and its script, so the logo can later be reused (for example on the language chooser) without copying markup.

## Ordering with feature 002

Feature 002 (larger static logo, typeface, grey background) is not yet implemented and touches the same
Home hero and `global.css`. Implement 002 first, then 003, or implement 003 against the current styles
and accept a small rebase of the hero classes. Nothing in 003 depends on 002's values.

## Complexity Tracking

None.
