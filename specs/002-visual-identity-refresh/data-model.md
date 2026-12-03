# Data Model: Visual Identity Refresh

This feature has no content data. Its "entities" are the design tokens and brand rules from the spec's Key Entities, stored in `site/src/styles/global.css`.

## Brand Presentation

| Field | Value | Rule |
|-------|-------|------|
| `logo.file` | `/images/logo/IS_logo_color.svg` | Unaltered (FR-003) |
| `logo.headerHeight.wide` | 72 px | Screens 900 px and wider (FR-001) |
| `logo.headerHeight.narrow` | 64 px | Screens below 900 px; guideline minimum (FR-001) |
| `logo.footerHeight` | 64 px | All screens (FR-002) |
| `logo.plate` | Mist Grey, padding 8 px | Required on dark surfaces (spec edge case) |
| `logo.clearSpace` | At least 1/4 of the logo width free on all sides (16 px at 64 px; 18 px at 72 px), counted from the logo image edge | Logo guidelines, constitution Principle I |

## Typography

| Field | Value | Rule |
|-------|-------|------|
| `font.display` | Source Serif 4 (variable) | Headings h1 to h3 (FR-004) |
| `font.sans` | Source Sans 3 (variable) | Body, navigation, labels, brand name (FR-004) |
| `font.fallback.display` | Georgia, "Times New Roman", serif | Similar character (US2 scenario 2) |
| `font.fallback.sans` | system-ui, "Segoe UI", Arial, sans-serif | |
| `font.subsets` | Latin, Latin Extended, Cyrillic | FR-005 |
| `size.body` | 19 px | |
| `size.hero` | clamp(52 px, 7 vw, 96 px) | |
| `size.page` | clamp(40 px, 5.5 vw, 72 px) | |
| `size.section` | clamp(32 px, 3.6 vw, 48 px) | |

## Surface Palette

| Token | Value | Text on it | Contrast | Use |
|-------|-------|-----------|----------|-----|
| `--color-ink` | #4B5058 | Mist Grey | 7.43:1 | Header, footer, page headers, services band |
| `--color-mist-mid` | #CACCCE (25% ink in mist) | Charcoal | 5.04:1 | Page background, content sections (FR-006) |
| `--color-mist-light` | #DBDCDE (15% ink in mist) | Charcoal | 5.91:1 | Cards and panels on grey |
| `--color-paper` | #F4F5F6 | Charcoal | 7.43:1 | Logo plate, light buttons on dark; not used as a section background |
| `--color-accent` | #D7263D | n/a | 3.08:1 on grey | Decorative lines only on grey (Principle I) |
| `--color-ink-soft` | #666D76 | n/a | 3.25:1 on grey | **Not allowed** on mid or light grey |

**Validation rules**

- No section uses `--color-paper` or white as its background (FR-006, US3 scenario 1).
- Every text color and background pair is in the table above with at least 4.5:1 (FR-008, SC-003).
- Only the four logo-derived tokens plus the two mixes exist; no other hex value appears outside `@theme` (FR-007).
