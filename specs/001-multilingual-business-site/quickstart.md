# Quickstart: Build and Validate the Info-Statics Website (Astro and Tailwind)

**Feature**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md) | **Contract**: [site-routes.md](contracts/site-routes.md) (v2)

This guide proves the release works end to end. It does not contain implementation code.

## Prerequisites

- Node.js LTS installed on the author's machine (build only).
- A current desktop browser (Chrome, Edge, Firefox, or Safari), with responsive device mode for the mobile checks.
- The `site/` Astro project set up per [plan.md](plan.md).

## Setup and build

1. From `site/`, run `npm install`.
2. Type-check with `npx tsc --noEmit`. It must report no errors.
3. Start the local preview with `npm run dev`, and open the address it prints (typically `http://localhost:4321`).
4. Build the static site with `npm run build`. The output goes to `site/dist/`. The build must finish with no errors or warnings.
5. Serve the build with `npm run preview`. Use the preview for the scenarios below, not a double-click of the files.

**Expected**: Type check and build both pass. The release gate passes, which means English and German have no fallback copy and the full six-page set.

## Scenario 1: Chooser and English home (User Story 1)

1. Open the preview root `/index.html`. Confirm the chooser lists English and German, and nothing else.
2. Select English. Confirm the URL is `/en/index.html`.
3. Confirm the first screen shows "Info-Statics" and both domains without scrolling.
4. Confirm the header has the logo and six navigation items in the contract order.

**Expected**: All checks pass. A timed review shows a reviewer naming both domains within 60 seconds (SC-001).

## Scenario 2: Skills matrix and skill set (User Story 2)

1. Open `/en/about.html`.
2. On a wide screen, confirm a table with one proficiency scale and a domain on every row.
3. On a narrow screen, confirm the same data appears as stacked blocks.
4. Confirm the separate skill-set list follows, and evidence links point to real project or publication anchors.

**Expected**: The matrix is correct at both widths, and the skill-set list is separate.

## Scenario 3: Second language parity (User Story 3)

1. From `/en/projects.html`, switch to German.
2. Confirm the URL becomes `/de/projekte.html`.
3. Repeat for all six pages, using the contract v2 slugs (`ueber-uns`, `dienstleistungen`, `projekte`, `publikationen`, `kontakt`), and compare section order with English.
4. Switch back from any German page and confirm the same page is returned in English.

**Expected**: Six German pages exist, with the same section order as English. Switching preserves the page.

## Scenario 4: Brand, palette, and no-JavaScript behavior (Principle I and V, FR-011, FR-012, FR-020)

1. Inspect `site/src/styles/global.css` and confirm the palette is defined only in the `@theme` block.
2. Search `site/src/` for hard-coded hex colors. None may appear outside `global.css`.
3. Confirm the logo in the header is the unaltered file in `site/public/images/logo/`, and that `site/public/favicon.svg` matches the logo mark.
4. Disable JavaScript in the browser and reload every page. Navigation links and all content must remain available.
5. Run a contrast check on body text and navigation. Both must meet WCAG AA for normal text.

**Expected**: Only the logo palette and its tints are used. Signal Red appears only as an accent. Content works without JavaScript.

## Scenario 5: Mobile layout (FR-013, SC-007)

1. Open each page in responsive device mode at 320 px wide.
2. Confirm the navigation opens and closes via the menu button.
3. Confirm no body content scrolls horizontally.
4. Confirm the skills matrix shows the stacked layout.

**Expected**: All six pages in both languages pass with no horizontal scrolling.

## Scenario 6: Projects filter (FR-014)

1. Open `/en/projects.html`.
2. Select each domain filter in turn. Only entries with the matching domain are shown.
3. Disable JavaScript and reload. All entries are visible.

**Expected**: Filtering works with JavaScript, and all entries are visible without it.

## Scenario 7: Contact (FR-016)

1. Open `/en/contact.html` and `/de/kontakt.html`.
2. Confirm a visible email address or profile link is present in each.

**Expected**: Both pages show at least one contact method.

## Release checks (Principle II and IV, FR-004, FR-017, FR-018, FR-019, FR-020, SC-004, SC-008)

1. Search `site/src/i18n/en.ts`, `site/src/i18n/de.ts`, and `site/src/pages/` for placeholder text such as `lorem`, `TODO`, and any law-template wording. None may appear.
2. Confirm every calculation example states its method, assumptions, and data source (`methodNote`).
3. Confirm no personal details beyond the business identity appear (FR-019).
4. Check every link in `site/dist/`. None may be broken, and none may point to a Bulgarian path (contract v2 reserved list).
5. Confirm `site/src/pages/bg/` contains only `.gitkeep`, and that no Bulgarian page is in `dist/`.
6. Confirm every page declares the correct `lang` attribute.
7. Search `site/dist/` for `http://` and `https://` references and confirm none are needed for core content (FR-020).
8. Confirm the release gate passes: no fallback notices appear on any English or German page.

**Expected**: All release checks pass before the `dist/` folder is published.

## Troubleshooting

- The type check reports a missing key in `de.ts`: add the key in German. The type checker requires it for a released language.
- The build fails on the release gate: a released language has fallback copy or a missing page. Complete the translation or the page.
- A color looks wrong: check that the class uses a token from the `@theme` block, not a raw value.
- A table overflows on mobile: check the `md:` breakpoint in `SkillsMatrix.astro`.
- A link to a Bulgarian path appears: remove it. Bulgarian is not released.
