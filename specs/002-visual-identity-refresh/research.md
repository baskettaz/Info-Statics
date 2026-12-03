# Research: Visual Identity Refresh

All open points from the spec were resolved by the owner's clarifications (2026-12-04) or below.

## 1. Typeface delivery

- **Decision**: Use the variable-font packages `@fontsource-variable/source-serif-4` and `@fontsource-variable/source-sans-3`, imported in `Layout.astro`. Remove `@fontsource/space-grotesk` and `@fontsource/dm-sans`.
- **Rationale**: Self-hosted by the build, so no external font service (FR-009). One variable file per family covers all weights. Both families include Latin, Latin Extended (German), and Cyrillic subsets (FR-005); the browser downloads only the subsets it needs through `unicode-range`. Fontsource CSS uses `font-display: swap`, so text shows immediately in the fallback (SC-005).
- **Alternatives considered**: Static weight packages (`@fontsource/source-serif-4/600.css` and so on): more files and requests. Google Fonts link: external service, rejected by FR-009.

## 2. Mid-grey background and contrast

Contrast calculated with the WCAG relative-luminance formula for mixes of Charcoal Slate (#4B5058) into Mist Grey (#F4F5F6):

| Charcoal share | Grey | Charcoal text | Ink-soft text (#666D76) | Signal Red |
|----------------|------|---------------|-------------------------|------------|
| 15% | #DBDCDE | 5.91:1 | 3.81:1 | 3.61:1 |
| 20% | #D2D4D6 | 5.46:1 | 3.52:1 | 3.34:1 |
| **25%** | **#CACCCE** | **5.04:1** | 3.25:1 | 3.08:1 |
| 30% | #C1C4C7 | 4.63:1 | 2.99:1 | 2.83:1 |
| 35% | #B9BBBF | 4.22:1 (fails) | 2.72:1 | 2.58:1 |

- **Decision**: Content background `--color-mist-mid: #caccce` (25%). Card and panel surfaces on it use `--color-mist-light: #dbdcde` (15%) for subtle separation.
- **Rationale**: 25% clearly reads as grey (FR-006) with a safe margin above 4.5:1 for Charcoal text (FR-008). 30% leaves almost no margin; 35% fails.
- **Consequences**:
  - All text on grey and on the 15% panels uses Charcoal Slate. `text-ink-soft` is **not allowed** on these surfaces (3.25:1 fails). Hierarchy comes from size and weight instead.
  - Signal Red on grey is below 4.5:1, so it stays a decorative line (kicker rule, active-nav bar, arrow glyphs at large size). Non-text UI needs 3:1; 3.08:1 passes.
  - Mist Grey text on Charcoal Slate (dark bands) is 7.43:1, unchanged.
- **Alternatives considered**: Darker grey with Mist text: that is the "dark throughout" option the owner did not choose.

## 3. Logo size and plate

- **Decision** (revised after analysis, 2026-12-04): Header logo image 72 px tall at 900 px and wider, 64 px below; footer 64 px. The logo guidelines set 64 px as the screen minimum, so nothing smaller is used. The logo keeps its Mist Grey plate on the dark header and footer, with padding of about 8 px.
- **Rationale**: The current image is 40 px, so 64 px is 1.6 times larger (SC-002 asks for at least 1.5 times). The plate keeps the Charcoal parts of the logo visible on the dark header without recoloring it (FR-003).
- **Header fit at 360 px**: 64 px logo + 8 px plate padding each side (80 px plate) + 16 px gap + brand text. Below 480 px the brand text is 18 px and the menu button wraps to its own row if needed; checked in quickstart scenario 3. Clear space: 8 px plate padding + 16 px gap = 24 px to the brand text, above the 16 px required at 64 px.

## 4. Type scale with the serif

- **Decision**: Headings in Source Serif 4 at weight 600, normal letter spacing (no negative tracking, which suits grotesques but crowds serifs); hero title clamp(52 px, 7 vw, 96 px); page titles clamp(40 px, 5.5 vw, 72 px); section titles clamp(32 px, 3.6 vw, 48 px). Body Source Sans 3 at 19 px, line height 1.6. Brand name and kickers in Source Sans 3, uppercase, letter-spaced.
- **Rationale**: Source Sans 3 is optically smaller than DM Sans, so 19 px keeps the reading size the owner asked for in the last revision. Serifs at display size need slightly tighter line height (1.1) and no negative tracking.
- **Alternatives considered**: Serif body text: harder to read in the skills matrix and on phones.
