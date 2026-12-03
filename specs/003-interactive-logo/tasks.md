# Tasks: Interactive Logo (animated IS mark with Info and Statics links)

**Input**: Design documents from `specs/003-interactive-logo/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/interactive-logo.md](contracts/interactive-logo.md), [quickstart.md](quickstart.md)

**Tests**: Not requested. Validation uses `npm run check`, `npm run build`, screenshots, and the scenarios in [quickstart.md](quickstart.md).

**Ordering with feature 002**: Feature 002 also edits `site/src/components/views/HomeView.astro` and `site/src/styles/global.css`. Implement 002 first if possible; otherwise apply its hero changes on top of this feature afterwards (plan.md, Ordering with feature 002).

**Conventions**:
- `[P]` means the task touches a file no other unfinished task in the same phase touches.
- `site/src/components/InteractiveLogo.astro` and `site/src/components/views/HomeView.astro` are each edited by several tasks, which run in listed order.
- Field citations use the form `data-model.md Entity.field`.

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

No setup is needed: no new packages (plan.md Technical Context).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The strings the component reads, in both languages.

- [X] T001 In `site/src/i18n/en.ts`, add a `logo` object under `Dictionary.ui` with the keys `info`, `statics`, `infoAria`, `staticsAria`, `replay`, and `hint`, and the English values from contracts/interactive-logo.md Dictionary keys, filling `data-model.md Logo Link.label.en` and `data-model.md Logo Link.ariaLabel`
- [X] T002 In `site/src/i18n/de.ts`, add the same `ui.logo` keys with the German values from contracts/interactive-logo.md Dictionary keys, filling `data-model.md Logo Link.label.de` and `data-model.md Logo Link.ariaLabel`. Depends on T001 (the type comes from `en.ts`)

**Checkpoint**: `npm run check` passes; the release gate reports no fallback copy for German.

---

## Phase 3: User Story 1 - See the logo come alive (Priority: P1) MVP

**Goal**: A large logo in the Home hero that draws itself and ends identical to the official logo.

**Independent Test**: quickstart.md Scenarios 1, 2, 6, 7 (draw-in, overlay match, reduced motion, no JavaScript) on `/en/` and `/de/`.

- [X] T003 [US1] Create `site/src/components/InteractiveLogo.astro` with prop `lang` (contracts/interactive-logo.md Component interface) and an inline SVG (viewBox 0 0 200 200) whose shapes and colors are copied from `logo/IS_logo_color.svg`: two braces (stroke 6, Charcoal), tile (rx 24, Charcoal), I as three bars (Mist), S path (stroke 7, Mist), and the red line as the official two parts `M100 28V40M100 160V172` and `M100 40V160` in one group, per `data-model.md Interactive Logo.artwork` (research.md section 1). Give the SVG `role="group"` and an `aria-label` of the brand name. No shadow or glow (`data-model.md Interactive Logo.ground`)
- [X] T004 [US1] In the `<style>` of `site/src/components/InteractiveLogo.astro`, add the prototype's draw-in keyframes and timings from `logo/IS_logo_links1.html` (classes `draw`, `tile`, `bar`, `stem`, `s`, `line`), with `pathLength="1"` on the brace and S paths, per `data-model.md Interactive Logo.animation.duration`. Apply the hidden start state only under `:global(.js)` inside `@media (prefers-reduced-motion: no-preference)`, so the finished logo shows without JavaScript or with reduced motion (research.md section 2). Depends on T003
- [X] T005 [US1] In the `<script>` of `site/src/components/InteractiveLogo.astro`, implement the state transitions in `data-model.md Interactive Logo.state`: add `.play` on load when motion is allowed, add `.ready` after 2.4 s, restart on the replay button (label `ui.logo.replay`), and set `.ready` without animation on `pageshow` with `event.persisted`. Plain JavaScript only (constitution Principle V). Depends on T004
- [X] T006 [US1] In `site/src/components/views/HomeView.astro`, change the hero to two columns at 900 px and wider (text block left, logo panel right; panel after the text below 900 px). Render `<InteractiveLogo lang={lang} />` in a Mist Grey panel sized per `data-model.md Interactive Logo.size.desktop` and `data-model.md Interactive Logo.size.narrow`, with padding per `data-model.md Interactive Logo.clearSpace` and ground per `data-model.md Interactive Logo.ground`. Remove the photo and overlay from the hero; the hero background becomes Charcoal Slate (`surface-dark`). Depends on T005
- [X] T007 [US1] In `site/src/components/views/HomeView.astro`, add a full-width photo band after the overview section using `/images/photos/hero-solar-field.jpg` with `ui.photoAlt` and the existing `.hero-overlay`; no logo on the photo (logo guidelines, FR-009). Depends on T006

**Checkpoint**: The Home hero shows the large logo drawing itself in English and German; without JavaScript it is complete at once.

---

## Phase 4: User Story 2 - Use the logo to choose Info or Statics (Priority: P1)

**Goal**: The two halves are working, labelled links to the matching Services sections.

**Independent Test**: quickstart.md Scenarios 3, 4, 5, 7, 8 (links, keyboard, touch, no JavaScript, back button).

- [X] T008 [US2] In `site/src/components/InteractiveLogo.astro`, wrap each half in an SVG `<a>`: left half per `data-model.md Logo Link.key` I, right half S, in that document order for focus. Each contains a transparent hit rectangle per `data-model.md Logo Link.hitArea` (x 0–100 and x 100–200, y 20–180), a pill highlight path, and the letter group (no `<text>` label inside the SVG). Set `href` per `data-model.md Logo Link.href` using `pageHref(lang, 'services')` plus `#informatics` or `#statistics`, and `aria-label` per `data-model.md Logo Link.ariaLabel`. No `target="_blank"`. Depends on T005
- [X] T009 [US2] In the `<style>` of `site/src/components/InteractiveLogo.astro`, add the prototype's link effects: letter lift and scale 1.12, Mist pill at low opacity, label fade-in, dimming the other letter via `:has()`, and a Signal Red pill outline on `:focus-visible`. Set links to `pointer-events: none` only under `:global(.js)` until `.ready`. Labels are always visible as HTML text below the logo (T012), so touch needs no hover state. Depends on T008
- [X] T010 [P] [US2] In `site/src/components/views/ServicesView.astro`, give each service row `id={service.domain}`, so the ids `informatics`, `statistics`, and `both` exist in every language (`data-model.md Service anchor.Service.domain`; contracts/interactive-logo.md Link targets)
- [X] T011 [P] [US2] In `site/src/styles/global.css`, add `scroll-margin-top: 24px` for elements targeted by the service anchors (`[id]` rows in the Services list), so the target row starts near the top of the screen (FR-007)
- [X] T012 [US2] In `site/src/components/InteractiveLogo.astro`, render below the SVG, outside `data-model.md Interactive Logo.clearSpace`: a two-column row of HTML label links (`data-model.md Logo Link.label.en` / `label.de`, same `href` as each half, highlighted together with their half), then the hint `ui.logo.hint` and the replay button. Depends on T009

**Checkpoint**: Every activation path (mouse, keyboard, touch, no JavaScript) reaches the right Services section in the current language.

---

## Phase 5: User Story 3 - Find the same brand everywhere (Priority: P2)

**Goal**: The static logo in header, footer, and favicon stays the official logo and matches the animated one.

**Independent Test**: quickstart.md Scenario 2 and a visual comparison with the header logo.

- [X] T013 [US3] Confirm that `site/src/components/Header.astro`, `site/src/components/Footer.astro`, and `site/public/favicon.svg` still use the unaltered official logo files (FR-011), and record an overlay comparison of the finished animated logo with `logo/IS_logo_color.svg` at the same size (SC-002)

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T014 Run `npm run check` and `npm run build` in `site/`; both pass with 11 pages and the release gate passing; `site/dist/` contains no external URL (FR-012)
- [X] T015 [P] Capture headless Edge screenshots of `/en/` and `/de/` at 1440 px and 600 px, once at load and once after 3 s, and check them against quickstart.md Scenarios 1, 3, and 9
- [ ] T016 [P] Run quickstart.md Scenarios 4 to 8 manually (keyboard, touch at 360 px, reduced motion, no JavaScript, back button) and record the results (SC-003, SC-004, SC-005)
- [ ] T017 Owner review of `/en/` and `/de/` (quickstart.md Scenario 10, SC-001)

---

## Dependencies & Execution Order

- **Foundational (T001, T002)** before all stories (the component reads `ui.logo`).
- **US1 (T003 → T004 → T005 → T006 → T007)** in order (same files).
- **US2**: T008 → T009 → T012 in `InteractiveLogo.astro` after T005; T010 and T011 can run any time after Foundational.
- **US3 (T013)** after US1.
- **Polish (T014 to T017)** after all stories.

### Parallel Opportunities

- T010 (ServicesView) and T011 (global.css) alongside US1 work.
- T015 and T016 together after T014.

## Parallel Example: User Story 2

```text
# While InteractiveLogo.astro tasks T008 and T009 run in order:
Task: "T010 ServicesView.astro: id={service.domain} on each service row"
Task: "T011 global.css: scroll-margin-top for service anchors"
```

## Implementation Strategy

### MVP First (User Story 1)

1. T001 and T002 (strings).
2. T003 to T007 (animated logo in the hero, photo band).
3. Validate quickstart.md Scenarios 1, 2, 6, 7.

### Incremental Delivery

1. Foundational: strings in both languages.
2. US1: animated logo in the hero.
3. US2: I and S links to the Services sections.
4. US3: confirm brand consistency.
5. Polish: build, screenshots, manual checks, owner review.

## Summary

- **Total tasks**: 17
- **Per phase**: Setup 0, Foundational 2, US1 5 (T003 to T007), US2 5 (T008 to T012), US3 1 (T013), Polish 4 (T014 to T017)
- **Parallel-marked tasks**: 4
- **MVP scope**: T001 to T007
