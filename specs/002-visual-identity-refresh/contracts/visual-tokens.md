# Contract: Visual Tokens and Brand Sizes (v1.0.0)

The site exposes no API. This contract fixes the visual values that the owner approved, so later
features do not drift from them without a new version.

## Tokens (in `site/src/styles/global.css`, `@theme`)

| Token | Value |
|-------|-------|
| `--color-ink` | #4B5058 |
| `--color-paper` | #F4F5F6 |
| `--color-accent` | #D7263D |
| `--color-ink-soft` | #666D76 (dark-on-light text only on `--color-paper`; never on grey) |
| `--color-mist-mid` | #CACCCE |
| `--color-mist-light` | #DBDCDE |
| `--font-display` | "Source Serif 4 Variable", Georgia, "Times New Roman", serif |
| `--font-sans` | "Source Sans 3 Variable", system-ui, "Segoe UI", Arial, sans-serif |

## Surfaces

| Area | Background | Text |
|------|-----------|------|
| Header, footer | `ink` | `paper` |
| Page header (PageHero), services band, home hero overlay | `ink` | `paper` |
| Page body and content sections | `mist-mid` | `ink` |
| Cards and panels in content sections | `mist-light` | `ink` |

## Brand sizes

| Element | Minimum |
|---------|---------|
| Header logo, screens 900 px and wider | 72 px tall |
| Header logo, narrower screens | 64 px tall |
| Footer logo | 64 px tall |
| Clear space around every logo | 1/4 of the logo width |

## Stability

Changing a token value, a surface assignment, or a brand size is a breaking change to this contract and
needs the owner's approval and a new version.
