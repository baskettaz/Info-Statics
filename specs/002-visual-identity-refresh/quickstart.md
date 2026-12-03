# Quickstart: Validate the Visual Identity Refresh

## Prerequisites

- Node.js and the dependencies installed in `site/` (`npm install`).
- A browser; for scenario 3 a phone or the browser's device mode at 360 px.

## Build and preview

```powershell
cd site
npm run check
npm run build
npm run preview   # then open http://localhost:4321/en/
```

Expected: `check` and `build` pass with no errors, and the build lists 11 pages.

## Scenarios

1. **Logo size (US1)**: On `/en/` at a desktop width, the header logo is at least 64 px tall on a light plate; in the footer it is at least 48 px. Compare with the previous 40 px logo: about 1.6 times larger (SC-002). See [contracts/visual-tokens.md](contracts/visual-tokens.md) Brand sizes.
2. **Typeface (US2)**: Headings show a serif (Source Serif 4) and body text a sans (Source Sans 3) on `/en/` and `/de/ueber-uns/`; German ä, ö, ü, ß render in the same fonts. In the browser's developer tools, the Network panel shows font files only from the site itself.
3. **Narrow screen (SC-004)**: At 360 px on `/de/` and `/de/dienstleistungen/`, the header shows the 48 px logo, brand name, and menu button in one row, and no page scrolls horizontally.
4. **Background (US3)**: On every page, content sections are mid grey (#CACCCE) with Charcoal text, the header, footer, and page headers are dark; no section is near-white (FR-006).
5. **Contrast (SC-003)**: Every text/background pair matches the table in [data-model.md](data-model.md) Surface Palette. Search `site/src/` for `text-ink-soft`: it must not appear inside grey sections.
6. **Slow font load (SC-005)**: In developer tools, throttle the network to "Slow 3G" and reload: text appears at once in the fallback font, then switches.
7. **Owner review (SC-001)**: The owner reviews `/en/` and `/en/services/` and approves logo size, typeface, and background.
