# Tasks: Visual Identity Refresh (logo, typeface, background)

**Input**: Design documents from `specs/002-visual-identity-refresh/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/visual-tokens.md](contracts/visual-tokens.md), [quickstart.md](quickstart.md)

**Tests**: Not requested. Validation uses `npm run check`, `npm run build`, a contrast calculation, screenshots, and the scenarios in [quickstart.md](quickstart.md).

**Scope**: Styling of the existing site in `site/` only. Content, routes, and languages from feature 001 are unchanged. All paths below are relative to the repository root.

**Conventions**:
- `[P]` means the task touches a file no other unfinished task in the same phase touches.
- `site/src/styles/global.css` is edited by several tasks, so those tasks are **not** `[P]` and run in listed order.
- Field citations use the form `data-model.md Entity.field`.

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

**Purpose**: Swap the font packages.

- [X] T001 In `site/`, run `npm install @fontsource-variable/source-serif-4 @fontsource-variable/source-sans-3` and `npm uninstall @fontsource/space-grotesk @fontsource/dm-sans`, so `site/package.json` lists only the new font packages (research.md section 1, FR-009)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Tokens and font loading that every story builds on.

- [X] T002 In the `@theme` block of `site/src/styles/global.css`, add `--color-mist-mid` and `--color-mist-light` per `data-model.md Surface Palette` (tokens `--color-mist-mid` and `--color-mist-light`), and set `--font-display` and `--font-sans` per `data-model.md Typography.font.display`, `data-model.md Typography.font.sans`, `data-model.md Typography.font.fallback.display`, and `data-model.md Typography.font.fallback.sans`, using the family names "Source Serif 4 Variable" and "Source Sans 3 Variable" (contracts/visual-tokens.md Tokens)
- [X] T003 In `site/src/layouts/Layout.astro`, replace the six `@fontsource/dm-sans` and `@fontsource/space-grotesk` imports with `@fontsource-variable/source-serif-4` and `@fontsource-variable/source-sans-3` (default imports, which include the Latin, Latin Extended, and Cyrillic subsets per `data-model.md Typography.font.subsets`). Depends on T001

**Checkpoint**: `npm run check` passes and the new fonts load.

---

## Phase 3: User Story 1 - Recognize the brand at first glance (Priority: P1) MVP

**Goal**: A larger, unaltered logo in the header and footer.

**Independent Test**: quickstart.md Scenario 1 and Scenario 3: header logo at least 64 px tall on desktop and 48 px on a 360 px screen, footer logo 48 px, header row fits at 360 px.

- [X] T004 [US1] In `site/src/styles/global.css`, replace `.logo-chip` with a `.logo-plate` class (Mist Grey plate, about 8 px padding) and `.logo-plate img` sizes: 64 px tall by default and 72 px at 900 px and wider for the header, per `data-model.md Brand Presentation.logo.headerHeight.wide`, `data-model.md Brand Presentation.logo.headerHeight.narrow`, and `data-model.md Brand Presentation.logo.plate`; add a `.logo-plate.is-footer img` rule fixed at `data-model.md Brand Presentation.logo.footerHeight`
- [X] T005 [US1] In `site/src/styles/global.css`, reduce `.brand` to 18 px below 480 px so the 64 px logo, its plate, and the brand name fit a 360 px row, with the menu button allowed to wrap; keep at least `data-model.md Brand Presentation.logo.clearSpace` between the logo and the brand text (research.md section 3, SC-004)
- [X] T006 [P] [US1] In `site/src/components/Header.astro`, use `class="logo-plate"` and set the logo `<img>` `width` and `height` attributes to 72, leaving the image file and its colors unaltered per `data-model.md Brand Presentation.logo.file` (FR-003)
- [X] T007 [P] [US1] In `site/src/components/Footer.astro`, use `class="logo-plate is-footer"` and set the logo `<img>` `width` and `height` attributes to 64 per `data-model.md Brand Presentation.logo.footerHeight` (FR-002)

**Checkpoint**: Logo sizes match contracts/visual-tokens.md Brand sizes.

---

## Phase 4: User Story 2 - Read the site in a typeface the owner approves (Priority: P1)

**Goal**: Source Serif 4 headings and Source Sans 3 text everywhere.

**Independent Test**: quickstart.md Scenario 2 and Scenario 6: serif headings and sans body on `/en/` and `/de/ueber-uns/`, German characters in the same fonts, text visible at once on a throttled connection.

- [X] T008 [US2] In `site/src/styles/global.css`, set `h1, h2, h3` to `var(--font-display)`, weight 600, line height 1.1, and letter spacing `normal`; set `.display-title`, `.page-title`, and `.section-title` sizes per `data-model.md Typography.size.hero`, `data-model.md Typography.size.page`, and `data-model.md Typography.size.section`, and remove their negative letter spacing (research.md section 4)
- [X] T009 [US2] In `site/src/styles/global.css`, set `body` font size per `data-model.md Typography.size.body`; make `.brand`, `.kicker`, `.nav-link`, `.btn`, and `.lang-select` use `var(--font-sans)` (the brand name stays uppercase and letter-spaced) (FR-004)
- [X] T010 [US2] In `site/src/components/views/HomeView.astro`, `site/src/components/views/ServicesView.astro`, and `site/src/components/views/ProjectsView.astro`, remove the arbitrary heading sizes on `h3` and `h2` card titles (`text-[32px]`, `text-[28px]`, `text-[30px]`) and use `text-3xl` so card titles follow the serif scale consistently

**Checkpoint**: No Space Grotesk or DM Sans reference remains in `site/src/`.

---

## Phase 5: User Story 3 - See the content on a background the owner approves (Priority: P2)

**Goal**: Mid-grey content sections with Charcoal text; dark header, footer, and page headers.

**Independent Test**: quickstart.md Scenario 4 and Scenario 5: no near-white section on any page; every text and background pair is listed in data-model.md Surface Palette with at least 4.5:1.

- [X] T011 [US3] In `site/src/styles/global.css`, set the `body` background to `var(--color-mist-mid)` per `data-model.md Surface Palette` (token `--color-mist-mid`, FR-006); replace `.surface-mist-deep` with `.surface-mist-light` using `var(--color-mist-light)`; change `.card-grid.on-light > *` to use `var(--color-mist-light)` and a Charcoal border at about 25% opacity
- [X] T012 [P] [US3] In `site/src/components/views/HomeView.astro`, replace every `text-ink-soft` with `text-ink` and `surface-mist-deep` with `surface-mist-light` (`data-model.md Surface Palette` validation rule: `--color-ink-soft` is not allowed on grey)
- [X] T013 [P] [US3] In `site/src/components/views/ServicesView.astro`, replace `text-ink-soft` with `text-ink` and strengthen the row borders from `border-ink/15` to `border-ink/30`
- [X] T014 [P] [US3] In `site/src/components/views/AboutView.astro`, replace `text-ink-soft` with `text-ink` and `surface-mist-deep` with `surface-mist-light`
- [X] T015 [P] [US3] In `site/src/components/views/ProjectsView.astro` and `site/src/components/views/ContactView.astro`, replace `text-ink-soft` with `text-ink` and strengthen empty-state borders to `border-ink/30`
- [X] T016 [P] [US3] In `site/src/components/SkillsMatrix.astro`, `site/src/components/ProjectFilter.astro`, and `site/src/components/FallbackNotice.astro`, replace `text-ink-soft` with `text-ink` (`data-model.md Surface Palette` validation rule)

**Checkpoint**: `text-ink-soft` no longer appears in `site/src/components/`.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T017 Palette audit: confirm that `site/src/` contains no hex value outside the `@theme` block, and no `bg-white`, `#fff`, or `--color-paper` section background (FR-007, `data-model.md Surface Palette` validation rules)
- [X] T018 [P] Contrast check: recompute every text and background pair in `data-model.md Surface Palette` with the WCAG formula and record the results; all text pairs at least 4.5:1 (FR-008, SC-003)
- [X] T019 Run `npm run check` and `npm run build` in `site/`; both pass with 11 pages and the release gate passing; no external URL in `site/dist/` (FR-009, quickstart.md Build and preview)
- [X] T020 Capture headless screenshots of `/en/` and `/en/services/` at 1440 px and `/de/` at 600 px, and check them against quickstart.md Scenarios 1, 2, and 4
- [ ] T021 Owner review: the owner checks quickstart.md Scenario 3 (360 px phone) and Scenario 7 (approval of logo size, typeface, and background) (SC-001, SC-004)

---

## Dependencies & Execution Order

- **Setup (T001)** before **Foundational (T002, T003)**.
- **Foundational** blocks all stories: T002 defines the tokens used by US1 to US3; T003 needs T001.
- **US1 (T004 to T007)**, **US2 (T008 to T010)**, and **US3 (T011 to T016)** are independent of each other except that their `global.css` tasks (T004, T005, T008, T009, T011) run in listed order.
- T010 and T012 to T015 edit some of the same view files; run T010 before T012 to T015.
- **Polish (T017 to T021)** after all stories.

### Parallel Opportunities

- US1: T006 and T007 together (Header and Footer), after T004.
- US3: T012, T013, T014, T015, and T016 together, after T011 (and after T010 for the view files).
- Polish: T018 alongside T017.

## Parallel Example: User Story 3

```text
# After T011 (global.css surfaces) is complete:
Task: "T012 HomeView.astro: text-ink-soft -> text-ink, surface-mist-deep -> surface-mist-light"
Task: "T013 ServicesView.astro: text-ink-soft -> text-ink, borders /30"
Task: "T014 AboutView.astro: text-ink-soft -> text-ink, surface-mist-deep -> surface-mist-light"
Task: "T015 ProjectsView.astro and ContactView.astro"
Task: "T016 SkillsMatrix.astro, ProjectFilter.astro, FallbackNotice.astro"
```

## Implementation Strategy

### MVP First (User Story 1)

1. T001 to T003 (fonts swapped, tokens defined).
2. T004 to T007 (larger logo).
3. Validate quickstart.md Scenario 1, then continue.

### Incremental Delivery

1. Setup and Foundational.
2. US1: larger logo.
3. US2: serif and sans typefaces.
4. US3: mid-grey background with Charcoal text.
5. Polish: audit, contrast, build, screenshots, owner review.

## Summary

- **Total tasks**: 21
- **Per phase**: Setup 1, Foundational 2, US1 4 (T004 to T007), US2 3 (T008 to T010), US3 6 (T011 to T016), Polish 5 (T017 to T021)
- **Parallel-marked tasks**: 8
- **MVP scope**: T001 to T007
