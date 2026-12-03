# Implementation Plan: Visual Identity Refresh (logo, typeface, background)

**Branch**: `002-visual-identity-refresh` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/002-visual-identity-refresh/spec.md`

## Summary

Make the logo larger (header at least 64 px on wide screens, 48 px on phones; footer 48 px), replace
Space Grotesk and DM Sans with Source Serif 4 (headings) and Source Sans 3 (body, navigation, labels),
and replace the near-white Mist Grey content background with a mid-grey tint of the palette
(`#caccce`, 25% Charcoal Slate in Mist Grey) carrying Charcoal Slate text. The header, footer, page
headers, and the services band stay dark Charcoal Slate. The change is confined to styling and the
shared header and footer components of the existing Astro site in `site/`; content, routes, and
languages from feature 001 are untouched.

## Technical Context

**Language/Version**: TypeScript (strict) in Astro components; CSS with Tailwind CSS v4 `@theme` tokens

**Primary Dependencies**: Astro 7, Tailwind CSS v4 (`@tailwindcss/vite`); add `@fontsource-variable/source-serif-4` and `@fontsource-variable/source-sans-3` (self-hosted fonts); remove `@fontsource/space-grotesk` and `@fontsource/dm-sans`

**Storage**: N/A (static site; copy in `site/src/i18n/*.ts`)

**Testing**: `npm run check` (tsc), `npm run build` (with the release gate from feature 001), contrast calculation script, headless Edge screenshots at 1440 px and 600 px, manual check at 360 px on a phone

**Target Platform**: Static HTML/CSS served from any static host; current evergreen browsers

**Project Type**: Static multilingual website (single project in `site/`)

**Performance Goals**: Font files add at most about 150 KB per page for Latin subsets (variable fonts, two families); text visible immediately with `font-display: swap`

**Constraints**: Logo palette only (Principle I); WCAG AA 4.5:1 for normal text (FR-008); no external font service (FR-009); identical EN and DE output (Principle II); no horizontal scrolling at 360 px (SC-004)

**Scale/Scope**: 11 pages (chooser plus five pages in two languages); about 8 files changed

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Check | Result |
|-----------|-------|--------|
| I. Brand palette | New grey is a mix of Charcoal Slate and Mist Grey, defined once as a theme token; red stays accent only; logo unaltered (FR-003, FR-007) | PASS |
| II. Language parity | Styling lives in shared components and views, so EN and DE change together (FR-010) | PASS |
| III. Classic structure | Header, footer, page set, and navigation unchanged | PASS |
| IV. Verifiable content | No content change | PASS |
| V. Static build, progressive enhancement | Fonts are self-hosted files bundled by the build; no new client script | PASS |
| Accessibility (WCAG AA) | Contrast verified by calculation in research.md section 2 | PASS |

No violations, so Complexity Tracking is empty.

## Project Structure

### Documentation (this feature)

```text
specs/002-visual-identity-refresh/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (design tokens)
├── quickstart.md        # Phase 1 output (validation guide)
├── contracts/
│   └── visual-tokens.md # Phase 1 output (token and size contract)
└── tasks.md             # Phase 2 output (/speckit-tasks, not created here)
```

### Source Code (repository root)

```text
site/
├── package.json                      # swap font packages
├── src/
│   ├── styles/global.css             # tokens: --color-mist-mid, fonts, type scale, logo sizes, surfaces
│   ├── layouts/Layout.astro          # font imports
│   └── components/
│       ├── Header.astro              # larger logo plate
│       ├── Footer.astro              # larger logo plate
│       ├── PageHero.astro            # unchanged markup; restyled by tokens
│       └── views/*.astro             # replace text-ink-soft on grey, card surfaces
```

**Structure Decision**: Keep the single `site/` project from feature 001. All visual values change through the `@theme` tokens and component classes in `global.css`, plus two logo-size edits in the header and footer.

## Complexity Tracking

None.
