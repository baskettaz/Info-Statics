# Data Model: Interactive Logo

## Interactive Logo

| Field | Value / Type | Rule |
|-------|--------------|------|
| `artwork` | Inline SVG, viewBox 0 0 200 200, shapes from `logo/IS_logo_color.svg` | Unaltered (FR-001); red line as the official two parts (research.md section 1) |
| `size.desktop` | clamp(240 px, 24 vw, 380 px) wide (screens 900 px and wider) | FR-010 (240 to 420 px on desktop) |
| `size.narrow` | 200 px wide; with the clear space the panel is 300 px, so it fits a 360 px screen | Never below 64 px (FR-010) |
| `clearSpace` | At least 25% of the rendered logo width free on all sides; labels, hint, and replay sit outside it | FR-009 |
| `ground` | Mist Grey panel, no photo, no shadow | FR-009, logo guidelines |
| `animation.duration` | About 2.4 s total | FR-003, SC-002 |
| `state` | `static` → `drawing` → `ready` | See transitions below |

**State transitions**

| From | Event | To |
|------|-------|-----|
| (page load, no JavaScript) | none | `ready` (finished, links active) |
| (page load, reduced motion) | none | `ready` |
| (page load, JavaScript, motion allowed) | script adds `.play` | `drawing` (links inactive) |
| `drawing` | 2.4 s elapsed | `ready` |
| `ready` | replay control | `drawing` |
| any | `pageshow` from back/forward cache | `ready` |

## Logo Link

| Field | Value | Rule |
|-------|-------|------|
| `key` | `I` or `S` | Focus order I, then S (FR-005) |
| `href` | `pageHref(lang, 'services')` + `#informatics` (I) or `#statistics` (S) | FR-007 |
| `label.en` | "Info" (I), "Statics" (S); HTML text in a two-column row below the logo, outside the clear space, aligned with the I and S halves | FR-008, FR-009 |
| `label.de` | "Informatik" (I), "Statistik" (S) | FR-008 |
| `ariaLabel` | Localized, for example "Info: informatics services" | Accessible name |
| `hitArea` | Half of the viewBox (100 × 160 units) | At least 44 × 44 px rendered (FR-006) |

## Service anchor (existing Service entity, feature 001)

| Field | Value | Rule |
|-------|-------|------|
| `Service.domain` used as element id | `informatics`, `statistics`, `both` | Target of the Logo Link `href` (FR-007) |
