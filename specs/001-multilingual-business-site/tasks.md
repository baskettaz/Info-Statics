# Tasks: Info-Statics Multilingual Business Website (Astro and Tailwind)

**Input**: Design documents from `specs/001-multilingual-business-site/`

**Prerequisites**: [plan.md](plan.md) (required), [spec.md](spec.md) (required), [research.md](research.md), [data-model.md](data-model.md), [contracts/site-routes.md](contracts/site-routes.md) (v2), [quickstart.md](quickstart.md)

**Tests**: Not requested in the spec. No test-framework tasks are generated. Validation uses `tsc --noEmit`, `npm run build` (with the release gate), and the manual scenarios in [quickstart.md](quickstart.md) in the Polish phase.

**Organization**: Tasks are grouped by user story (priority order from spec.md) so each story is independently completable and testable.

**Language scope**: English (`site/src/pages/en/`, `site/src/i18n/en.ts`) is the primary language. German (`site/src/pages/de/`, `site/src/i18n/de.ts`) is the second complete language. Bulgarian is reserved: `site/src/pages/bg/` holds only `.gitkeep`, and `site/src/i18n/bg.ts` is a Partial stub. No Bulgarian page tasks exist.

**Stack**: Astro (static output, TypeScript frontmatter) and Tailwind CSS v4 with `@tailwindcss/vite`, per [plan.md](plan.md) and constitution v2.0.0.

**Conventions**:
- `[P]` means the task touches a file no other unfinished task in the same phase touches, so it can run alongside other `[P]` tasks once its listed prerequisite is done.
- `en.ts` and `de.ts` are edited by several tasks, so those tasks are **not** `[P]` and run in listed order.
- **Release gate**: `Layout.astro` fails `npm run build` while a released language (`en`, `de`) is missing pages or has fallback copy. Until T053 the build fails by design, so the user story checkpoints use `npm run dev`.
- Field citations use the form `data-model.md Entity.field`.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallel-ready (see Conventions)
- **[Story]**: User story label (US1 to US5). Required in user story phases only.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the Astro project, its configuration, the folder tree, and the logo assets.

- [X] T001 Create `site/package.json` with dependencies `astro`, `tailwindcss` (v4), `@tailwindcss/vite`, and `typescript` (dev), and scripts `dev`, `build`, `preview`, and `check` (which runs `tsc --noEmit`) (plan.md Technical Context, research.md section 12 and 14)
- [X] T002 Create `site/astro.config.mjs` with `output: 'static'`, `build.format: 'directory'` (URLs end in `/`, per contracts/site-routes.md v2.1), and the Tailwind Vite plugin (research.md sections 1, 2, and 3)
- [X] T003 [P] Create `site/tsconfig.json` that extends `astro/tsconfigs/strict` (research.md section 14)
- [X] T004 Create the folders `site/public/images/logo/`, `site/src/components/`, `site/src/layouts/`, `site/src/pages/en/`, `site/src/pages/de/`, `site/src/pages/bg/`, `site/src/i18n/`, and `site/src/styles/` per plan.md Project Structure
- [X] T005 [P] Copy `logo/IS_logo_color.svg` and `logo/IS_logo_color.png` unaltered into `site/public/images/logo/` (FR-012, Principle I, plan.md Decision 8)
- [X] T006 [P] Create `site/public/favicon.svg` as an unaltered copy of `logo/IS_logo_color.svg` (plan.md Decision 8)
- [X] T007 [P] Create `site/.gitignore` that excludes `node_modules/` and `dist/`
- [X] T008 [P] Create `site/src/pages/bg/.gitkeep` as an empty file, so the reserved folder is kept and no Bulgarian page is built (plan.md Decision 4, research.md section 15)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared styles, i18n keys and slug map, shared components, layout, and the release gate. MUST complete before any user story.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T009 Create `site/src/styles/global.css` with `@import "tailwindcss";` and an `@theme` block defining `--color-ink` (#4B5058), `--color-paper` (#F4F5F6), `--color-accent` (#D7263D), `--color-ink-soft` (a tint of #4B5058 that meets WCAG AA on #F4F5F6), and `--font-sans` as the system font stack (research.md sections 3 and 9, Principle I, FR-011)
- [X] T010 Create `site/src/i18n/en.ts` with the navigation labels (keys match `data-model.md Page.name`: index, about, services, projects, publications, contact), footer text, switcher labels, and the fallback-notice text; export `type Dictionary` from this file. Later tasks add page copy and data to this file, in order (plan.md Decision 6)
- [X] T011 Create `site/src/i18n/de.ts` typed as `Dictionary`, with the same keys as `en.ts`. Because it is typed as `Dictionary`, the compiler reports any missing key (plan.md Decision 6, research.md section 6). Later tasks add to this file in order
- [X] T012 Create `site/src/i18n/bg.ts` as a reserved stub: `Partial<Dictionary> = {}` with a comment that it is not released (plan.md Decision 4)
- [X] T013 Create `site/src/i18n/index.ts` with: `releasedLanguages = ['en', 'de'] as const`; the slug map keyed by `data-model.md Page.name` for each language (en: `index.html`, `about.html`, `services.html`, `projects.html`, `publications.html`, `contact.html`; de: `index.html`, `ueber-uns.html`, `dienstleistungen.html`, `projekte.html`, `publikationen.html`, `kontakt.html`; bg reserved: `za-nas.html`, `uslugi.html`, `proekti.html`, `publikacii.html`, `kontakt.html`, `index.html`), filling `data-model.md Page.slug`; and a merge helper that resolves a language over English and reports the keys that fell back (plan.md Decision 3 and 7, research.md section 7)
- [X] T014 [P] Create `site/src/components/Header.astro` with the logo link to the language home and the six navigation items in contract order (Home, About, Services, Projects, Publications, Contact), with labels from the language's dictionary; apply `data-model.md Page.name` (fixed set) and `data-model.md Page.header` (present and in the same order on every page). Include an optional mobile menu toggle script, with links visible without JavaScript (research.md section 8)
- [X] T015 [P] Create `site/src/components/Footer.astro` with the footer text from the language's dictionary; apply `data-model.md Page.footer` (present on every page)
- [X] T016 [P] Create `site/src/components/LanguageSwitcher.astro` that lists only the languages in `releasedLanguages`; each link targets the same `data-model.md Page.name` in the other language using `data-model.md Page.slug`. Apply `data-model.md Language Version.status` (only released versions listed), `data-model.md Language Version.code` (enum en, de, bg, fr), and `data-model.md Page.equivalents` (one entry for each other released language; the current language is not listed as an equivalent of itself) (FR-009, contracts/site-routes.md)
- [X] T017 [P] Create `site/src/components/FallbackNotice.astro` that renders a visible notice in the page's language, with text from the dictionary, used for copy that fell back to English (FR-010, research.md section 7)
- [X] T018 Create `site/src/layouts/Layout.astro` with props `lang` and `title`; sets `<html lang>` from `data-model.md Page.lang_attribute` (equals the language code); includes `global.css`; renders `Header`, a `<main>` slot, and `Footer`; renders `FallbackNotice` for keys reported by the merge helper in `src/i18n/index.ts`. Adds the **release gate**: during `npm run build`, it fails when a language in `releasedLanguages` has fallback keys or is missing any of the six page files listed by `data-model.md Language Version.pages`, checked with `import.meta.glob` over `src/pages/<lang>/`. In `npm run dev` it logs a warning instead (plan.md Decision 7, FR-006). Depends on T013, T014, T015, T017
- [X] T019 Add the reading progress indicator script to `site/src/layouts/Layout.astro`; the page must be fully readable when the script is absent (research.md section 8, contracts/site-routes.md hooks). Depends on T018

**Checkpoint**: Foundation ready. Shared styles, i18n keys, slug map, components, layout, and the release gate exist. The gate is enforced only by the build, so `npm run dev` works while pages are added.

---

## Phase 3: User Story 1 - Understand the business in English (Priority: P1) MVP

**Goal**: A visitor opens the chooser, reaches the English Home page, sees the business name, both domains, the six-item navigation, and the Services page.

**Independent Test**: Run `npm run dev`, follow quickstart.md Scenario 1, and confirm Services shows both domains with a domain label on each service (spec US1 acceptance 1 to 3). The full build is checked in T053.

- [X] T020 [US1] Create `site/src/pages/index.astro` as the language chooser, using `Layout` with the English dictionary. It lists only the languages in `releasedLanguages` (English by default, then German) and does not redirect. Apply `data-model.md Language Version.code` (enum en, de, bg, fr) and `data-model.md Language Version.status` (only released versions listed) (research.md section 3). Depends on T018
- [X] T021 [US1] Add the English home copy to `site/src/i18n/en.ts`: the business name "Info-Statics" and the two domain descriptions (informatics and statistical calculations), visible without scrolling on the first screen (FR-007, spec US1 acceptance 1). Depends on T010
- [X] T022 [US1] Create `site/src/pages/en/index.astro` using `Layout` with `lang="en"`, rendering the home copy from `en.ts`; apply `data-model.md Page.name` (index), `data-model.md Page.slug` (`index.html`), `data-model.md Page.lang_attribute` (equals `en`), `data-model.md Language Version.is_primary` (true for `en` only), and `data-model.md Page.equivalents` (one entry, for German `de/index.html`). Depends on T018, T021
- [X] T023 [US1] Add the English services array to `site/src/i18n/en.ts`: one entry per service with `name` (non-empty; `data-model.md Service.name`), `domain` (enum informatics, statistics, or both; `data-model.md Service.domain`), and `description`. Depends on T021
- [X] T024 [US1] Create `site/src/pages/en/services.astro` using `Layout` with `lang="en"`, rendering each service with a visible domain label; apply `data-model.md Service.domain` and `data-model.md Page.name` (services), with slug `services.html`. Both domains must appear across Home and Services (FR-007, spec US1 acceptance 3). Depends on T023

**Checkpoint**: User Story 1 is independently testable as the MVP: chooser, English Home, and English Services, with the shared header, footer, and switcher.

---

## Phase 4: User Story 2 - Assess skills and experience (Priority: P2)

**Goal**: A visitor reads a skills matrix followed by a separate skill-set list on the About page.

**Independent Test**: Run `npm run dev` and follow quickstart.md Scenario 2 on `/en/about.html`: a table on wide screens, stacked blocks on narrow screens, one proficiency scale, and a separate skill-set list.

- [ ] T025 [US2] Add the skills data to `site/src/i18n/en.ts`: `skillAreas` (each with `name`, non-empty per `data-model.md Skill Area.name`; `domain` per `data-model.md Skill Area.domain`; `proficiency` per `data-model.md Skill Area.proficiency`; and optional `evidence` per `data-model.md Skill Area.evidence`) and a separate `skillSet` list of tools and methods (FR-008). Depends on T023
- [X] T026 [P] [US2] Create `site/src/components/SkillsMatrix.astro` that renders a semantic `<table>` with `<th scope>` headers from `skillAreas` at `md` and above, and the same data as stacked label-value blocks below `md`, using Tailwind responsive classes with no horizontal scrolling (research.md section 4, FR-013). Apply `data-model.md Skill Area.domain` and `data-model.md Skill Area.proficiency`, one scale for all rows
- [X] T027 [US2] Create `site/src/pages/en/about.astro` using `Layout` with `lang="en"`, rendering `SkillsMatrix` from `skillAreas`, followed by the separate skill-set list. Apply `data-model.md Page.name` (about), `data-model.md Page.slug` (`about.html`), and `data-model.md Skill Area.evidence` (each evidence entry renders as a link to an anchor on the projects or publications page; anchors are defined in T048) (FR-008, spec US2 acceptance 2). Depends on T025, T026

**Checkpoint**: User Story 2 is independently testable on the English About page.

---

## Phase 5: User Story 3 - Read the site in German (Priority: P2)

**Goal**: The German Home, Services, and About pages mirror the English structure, and the switcher preserves the current page.

**Independent Test**: Run `npm run dev` and follow quickstart.md Scenario 3 on the three German pages: same section order as English, and the switcher returns to the equivalent English page.

- [X] T028 [US3] Add the German home copy to `site/src/i18n/de.ts` with the same keys as `en.ts`. The business name and the two domain descriptions must match the English meanings (FR-003, Principle II). Depends on T011, T021
- [X] T029 [US3] Create `site/src/pages/de/index.astro` using `Layout` with `lang="de"`, rendering the home copy from `de.ts`; apply `data-model.md Page.name` (index), `data-model.md Page.slug` (`index.html`), `data-model.md Page.lang_attribute` (equals `de`), and `data-model.md Page.equivalents` (one entry, for English `en/index.html`, not the German page itself) (FR-003, FR-009). Depends on T018, T028
- [X] T030 [US3] Add the German services array to `site/src/i18n/de.ts` with the same keys as the English array. `domain` values must match the English domain for each service per `data-model.md Service.domain`, and `name` must be non-empty per `data-model.md Service.name` (FR-003). Depends on T023, T028
- [X] T031 [US3] Create `site/src/pages/de/dienstleistungen.astro` using `Layout` with `lang="de"`, rendering the German services in the same section order as the English page; apply `data-model.md Service.domain` and `data-model.md Page.name` (services), with slug `dienstleistungen.html`. Depends on T030
- [ ] T032 [US3] Add the German skills data to `site/src/i18n/de.ts` with the same keys as the English skills data. Apply `data-model.md Skill Area.domain`, `data-model.md Skill Area.proficiency` (same scale as English), and `data-model.md Skill Area.name` (non-empty). Depends on T025, T030
- [X] T033 [US3] Create `site/src/pages/de/ueber-uns.astro` using `Layout` with `lang="de"`, rendering `SkillsMatrix` from the German skills data and the same skill-set list structure as English; apply `data-model.md Skill Area.domain`, `data-model.md Skill Area.proficiency`, and `data-model.md Page.name` (about), with slug `ueber-uns.html`. Depends on T026, T032
- [ ] T034 [US3] Verify parity for the three German pages in this phase: run `npm run dev` and check that the section order and navigation order match English, and that the switcher on each page links to the equivalent English page (quickstart.md Scenario 3, SC-002, SC-003). The other three German pages are checked in T056

**Checkpoint**: German Home, Services, and About are complete and mirror English.

---

## Phase 6: User Story 4 - Reach the owner (Priority: P3)

**Goal**: The Contact page in both languages shows at least one visible way to reach the owner.

**Independent Test**: Run `npm run dev` and follow quickstart.md Scenario 7 on the English and German Contact pages.

- [ ] T035 [US4] Add the English contact copy to `site/src/i18n/en.ts`: a visible email address or profile link, and no form (research.md section 10, FR-016). Depends on T025
- [ ] T036 [US4] Create `site/src/pages/en/contact.astro` using `Layout` with `lang="en"`, rendering the contact copy; apply `data-model.md Page.name` (contact), `data-model.md Page.slug` (`contact.html`), and `data-model.md Page.equivalents` (one entry, for German `kontakt.html`). Depends on T035
- [ ] T037 [US4] Add the German contact copy to `site/src/i18n/de.ts` with the same keys and the same contact method as English (FR-003, FR-016). Depends on T032
- [ ] T038 [US4] Create `site/src/pages/de/kontakt.astro` using `Layout` with `lang="de"`, rendering the German contact copy; apply `data-model.md Page.name` (contact), `data-model.md Page.slug` (`kontakt.html`), and `data-model.md Page.equivalents` (one entry, for English `en/contact.html`). Depends on T037

**Checkpoint**: Contact works in both languages.

---

## Phase 7: User Story 5 - Browse projects and publications (Priority: P3)

**Goal**: Projects can be filtered by domain, each calculation example states its method, and publications list newest first.

**Independent Test**: Run `npm run dev` and follow quickstart.md Scenario 6 on the English Projects page, then check publication order and fields against `data-model.md Publication.year` and `data-model.md Publication.link`.

- [ ] T039 [US5] Add the English projects array to `site/src/i18n/en.ts`: each entry has `id` (used as the anchor), `title` (non-empty; `data-model.md Project.title`), `domain` (enum informatics, statistics, or both; `data-model.md Project.domain`), `summary`, an optional `link` (`data-model.md Project.link`; shown without a link when absent), and a `methodNote` for each calculation example (`data-model.md Project.method_note`; FR-018, Principle IV). Depends on T035
- [X] T040 [P] [US5] Create `site/src/components/ProjectFilter.astro` with a domain filter that shows entries whose `data-domain` matches (`data-model.md Project.domain`). It is a plain script, and all entries stay visible without JavaScript (research.md section 8, FR-014)
- [X] T041 [US5] Create `site/src/pages/en/projects.astro` using `Layout` with `lang="en"`, rendering the projects from `en.ts` with `ProjectFilter`; each entry carries `data-domain`, uses its `id` as an anchor, shows the link only when present, and shows its `methodNote`. Apply `data-model.md Page.name` (projects), `data-model.md Page.slug` (`projects.html`), `data-model.md Project.domain`, `data-model.md Project.link`, and `data-model.md Project.method_note`. Depends on T039, T040
- [ ] T042 [US5] Add the English publications array to `site/src/i18n/en.ts`: each entry has `id` (used as the anchor), `title` (non-empty; `data-model.md Publication.title`), `year` (integer, four digits; `data-model.md Publication.year`), and an optional `link` (`data-model.md Publication.link`). Depends on T039
- [X] T043 [US5] Create `site/src/pages/en/publications.astro` using `Layout` with `lang="en"`, rendering the publications from `en.ts` sorted newest first, with the link shown only when present and each entry anchored by its `id`; apply `data-model.md Publication.year`, `data-model.md Publication.link`, `data-model.md Page.name` (publications), and `data-model.md Page.slug` (`publications.html`). Depends on T042
- [ ] T044 [US5] Add the German projects array to `site/src/i18n/de.ts`, with the same keys and the same `id` values as English, `domain` per `data-model.md Project.domain`, and `methodNote` translated in full (FR-003, FR-018). Depends on T037, T039
- [ ] T045 [US5] Add the German publications array to `site/src/i18n/de.ts`, with the same keys and the same `id` values as English, and `year` and `link` per `data-model.md Publication.year` and `data-model.md Publication.link` (FR-003, FR-015). Depends on T044, T042
- [X] T046 [US5] Create `site/src/pages/de/projekte.astro` using `Layout` with `lang="de"`, rendering the German projects with `ProjectFilter`; apply `data-model.md Project.domain`, `data-model.md Project.link`, `data-model.md Project.method_note`, `data-model.md Page.name` (projects), and `data-model.md Page.slug` (`projekte.html`). Depends on T040, T044
- [X] T047 [US5] Create `site/src/pages/de/publikationen.astro` using `Layout` with `lang="de"`, rendering the German publications newest first, with `data-model.md Publication.year`, `data-model.md Publication.link`, `data-model.md Page.name` (publications), and `data-model.md Page.slug` (`publikationen.html`). Depends on T045
- [ ] T048 [US5] Connect the evidence links: for each `data-model.md Skill Area.evidence` entry in `en.ts` and `de.ts`, confirm the referenced `id` exists in that language's projects or publications array, and that `en/about.astro` (T027) and `de/ueber-uns.astro` (T033) link to those anchors. Depends on T027, T033, T041, T043, T046, T047

**Checkpoint**: All six baseline pages exist in English and German.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Release checks that apply across all twelve pages.

- [X] T049 Palette audit: search `site/src/` for hard-coded hex values outside the `@theme` block in `global.css`; confirm utilities reference only the palette tokens, and that Signal Red (`text-accent` or `bg-accent`) appears only as an accent, never for body text or large background areas (Principle I, FR-011)
- [ ] T050 [P] Contrast check of body text, navigation, and the skills matrix against backgrounds, using the `ink`, `ink-soft`, `paper`, and `accent` tokens; all must meet WCAG AA for normal text (Principle V, SC-006)
- [ ] T051 [P] Placeholder, template-text, and personal-detail scan across `site/src/i18n/en.ts`, `site/src/i18n/de.ts`, and `site/src/pages/`: no `lorem`, `TODO`, law-template wording, or nationality or other personal details beyond the business identity (Principle IV, SC-004, FR-017, FR-019)
- [ ] T052 [P] Responsive and performance check on all twelve pages: at 320 px the navigation toggles, no body content scrolls horizontally, and the skills matrix shows the stacked layout (FR-013, SC-007). Check the plan's budgets on the build output: client JavaScript under 10 KB per page, and HTML plus CSS under 150 KB per page (plan.md Performance Goals)
- [X] T053 Type check and build: run `npm run check` and `npm run build`. Both must pass with no errors or warnings, and the release gate must pass for English and German (plan.md Testing, Decision 7). This is the first full build, since the gate blocks earlier builds until all twelve pages exist
- [ ] T054 Link and external-request check on `site/dist/`: no link is broken; no link points to a Bulgarian path (contracts/site-routes.md v2 reserved list); no `http://` or `https://` reference is needed for core content or navigation (FR-020, quickstart.md release checks 4 and 7)
- [X] T055 Confirm the Bulgarian reservation and the output: `site/src/pages/bg/` contains only `.gitkeep`, no Bulgarian page appears in `dist/`, and every page declares the correct `lang` attribute. Confirm the header navigation order matches the contract on every page, and that `dist/images/logo/` and `dist/favicon.svg` match the source logo files (Principle II, FR-005, FR-012, SC-005, quickstart.md release checks 5, 6, and 8)
- [ ] T056 Run quickstart.md Scenarios 1 to 7 and the release checks end to end. Check all six German pages against English for parity (SC-002, SC-003), record the timed first-screen review (SC-001), and record owner sign-off for each language version before go-live (constitution Content Workflow)

---

## Phase 9: Owner Revision 2026-12-04 - Skeleton alignment, larger type, publications suspended, language select

**Owner input**: make the site comparable with the skeleton; the "Info-Statics" name and all fonts are too small; use the skeleton's photos; suspend Publications; change the language switch to a combobox.

**Effect on earlier tasks**: T042, T043, T045, and T047 (publications) are **suspended**, not done. Their pages and data were removed. T048 now covers project anchors only. Navigation has five items (Home, About, Services, Projects, Contact).

- [X] T057 Copy the two skeleton photos (Unsplash, referenced in `skeleton/styles.css`) into `site/public/images/photos/` as `hero-solar-field.jpg` and `lattice-structure.jpg`, so no external image request is made (FR-020)
- [X] T058 Self-host the skeleton fonts: install `@fontsource/space-grotesk` and `@fontsource/dm-sans`, import them in `site/src/layouts/Layout.astro`, and add `--font-display` and `--font-sans` to the `@theme` block in `site/src/styles/global.css`
- [X] T059 Raise the type scale in `site/src/styles/global.css`: body 18px, brand name 26px uppercase, hero title up to 112px, page titles up to 80px, section titles up to 52px, lead 22px, navigation 16px
- [X] T060 Restyle `site/src/styles/global.css` after the skeleton (container 1220px, kicker with accent rule, dark surfaces, buttons, bordered card grid, hero overlay), using only palette tokens and `color-mix()` tints of them (Principle I)
- [X] T061 Suspend Publications: remove `publications` from `data-model.md Page.name` usage in `site/src/i18n/en.ts` (PageName, nav, Dictionary), `site/src/i18n/de.ts`, and `pageNames` and `slugs` in `site/src/i18n/index.ts`; delete `site/src/pages/en/publications.astro` and `site/src/pages/de/publikationen.astro`. The release gate now expects five pages per language
- [X] T062 Replace the language links with a select box in `site/src/components/LanguageSwitcher.astro`: one option per released language pointing to the same `data-model.md Page.name` (current language selected); change navigates with a plain script; without JavaScript the select is hidden and `<noscript>` links are shown (FR-009)
- [X] T063 Rebuild `site/src/components/Header.astro` (dark bar, logo on a Mist chip, large brand name, five-item navigation, language select, menu toggle below 900px) and `site/src/components/Footer.astro` (dark footer with brand, navigation, and copyright)
- [X] T064 Create `site/src/components/PageHero.astro` (dark page header with kicker, title, and intro) for every inner page
- [X] T065 Move page bodies into shared views `site/src/components/views/{Home,Services,About,Projects,Contact}View.astro`, each taking `lang`, so English and German stay structurally identical (Principle II); the route files in `site/src/pages/en/` and `site/src/pages/de/` only select the view and language
- [X] T066 Rebuild the Home view after the skeleton home: photo hero, two-domain overview cards, dark services grid, projects feature with the lattice photo, and a contact call to action; rebuild `site/src/pages/index.astro` as a photo hero with language buttons
- [X] T067 Run `npm run check` and `npm run build`: both pass, 11 pages, release gate passes, no external URL in `site/dist/`. Screenshots at 1440px and 600px checked with headless Edge
- [ ] T068 Owner review: confirm the photos (a solar panel field and a wire lattice) suit the business, review the German copy, and decide whether Publications returns later (spec FR-015 and the routes contract need the matching update)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies. T001 and T002 first, then T004. T003, T005 to T008 follow T004 where they need its folders.
- **Foundational (Phase 2)**: Depends on Setup. Blocks all user stories. T014 to T017 depend on T013 (slug map and dictionary types). T018 depends on T013 to T017. T019 depends on T018.
- **User Stories (Phases 3 to 7)**: Depend on Foundational.
- **Polish (Phase 8)**: Depends on all stories being complete. T053 is the first full build.

### User Story Dependencies

- **US1 (P1)**: Starts after Foundational. Delivers the MVP.
- **US2 (P2)**: Starts after US1 adds to `en.ts` (T025 follows T023). Its evidence links (T027) are connected in T048.
- **US3 (P2)**: Each German page depends on its data and its English pattern: T029 on T028, T031 on T030, T033 on T026 and T032.
- **US4 (P3)**: T036 depends on T035. T038 depends on T037. Both depend on the earlier `en.ts` and `de.ts` edits.
- **US5 (P3)**: T041 depends on T039 and T040. T043 depends on T042. T046 depends on T040 and T044. T047 depends on T045. T048 depends on the pages it links.

### Within Each Phase

- `en.ts` and `de.ts` tasks run in listed order, because several tasks edit the same file.
- Data before the page that renders it.
- Shared components and the layout before any page.

### Parallel Opportunities

- Setup: T003, T005, T006, T007, and T008 can run together once T004 is complete.
- Foundational: T014, T015, T016, and T017 can run together once T013 is complete.
- US2: T026 can run while T025 is in progress.
- US5: T040 can run while T039 is in progress.
- Polish: T050, T051, and T052 can run together after T049.

---

## Parallel Example: Foundational Components

```text
# After T013 (slug map and dictionary types) is complete, these can run together:
Task: "Create site/src/components/Header.astro (T014)"
Task: "Create site/src/components/Footer.astro (T015)"
Task: "Create site/src/components/LanguageSwitcher.astro (T016)"
Task: "Create site/src/components/FallbackNotice.astro (T017)"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: run `npm run dev`, follow quickstart.md Scenario 1, and check Services for both domains
5. Show the MVP if ready. The full build (T053) waits until all twelve pages exist

### Incremental Delivery

1. Setup + Foundational: shared shell, i18n keys, slug map, and components
2. US1: English home and services (MVP)
3. US2: English skills matrix and skill set
4. US3: German home, services, and about
5. US4: contact in both languages
6. US5: projects and publications in both languages, with evidence links
7. Polish: type check, full build with the release gate, release checks, and owner sign-off

---

## Notes

- Tasks are in execution order within each phase. Each forward reference is resolved by a later task.
- Bulgarian has no page tasks. The reserved folder, stub, and slug entries are created in T008, T012, and T013, and are checked in T055. Bulgarian paths must not be linked (contracts/site-routes.md v2).
- Hosting is not decided and has no task (research.md section 11).
- Earlier analysis findings are handled by the new design: the fallback conflict (C2) is resolved by T013 and T018; the self-equivalent conflict (H3) by T016, T022, T029, and T036; the wrong evidence-link reference (H4) by T027 and T048; and the missing dependency and publication-id issues (M2, M3) by the explicit dependencies and T042.
- **Open items, not resolved by these tasks**:
  1. The constitution's Content Workflow requires commits, but the project has no git repository and no task creates one. This needs the owner's decision before implementation.
  2. The constitution v2.0.0 amendment (Principle V and Principle I) needs the owner's approval.
  3. The German slugs (`ueber-uns`, `dienstleistungen`, `projekte`, `publikationen`, `kontakt`) and the reserved Bulgarian slugs need the owner's confirmation.
  4. The spec wording findings (FR-001, the US4 "send an enquiry" wording, and FR-008 "About or Skills") are not yet applied to `spec.md`, pending the owner's approval.

---

## Summary

- **Total tasks**: 56
- **Per phase**: Setup 8 (T001 to T008), Foundational 11 (T009 to T019), US1 5 (T020 to T024), US2 3 (T025 to T027), US3 7 (T028 to T034), US4 4 (T035 to T038), US5 10 (T039 to T048), Polish 8 (T049 to T056)
- **Parallel-marked tasks**: 14
- **MVP scope**: User Story 1 with its setup and foundation (T001 to T024)
