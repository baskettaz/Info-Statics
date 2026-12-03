# Research: Interactive Logo

## 1. Source of the artwork

- **Decision**: Use the shapes from the official `logo/IS_logo_color.svg`, which match the prototype exactly (braces, tile, I bars, S path, stroke widths 6 and 7), except for the red line. The official file draws the red line as two parts, `M100 28V40 M100 160V172` and `M100 40V160`, where the prototype draws one `M100 28V172`. The component uses the official two parts inside one animated group.
- **Rationale**: The finished animated logo must be identical to the official logo (FR-001, SC-002). Taking the official geometry guarantees it; the prototype only supplies the animation.
- **Alternatives considered**: Embedding the prototype unchanged: risks a visible difference at the red line. Animating the official SVG file through `<img>`: an image cannot be animated per part or contain links.

## 2. Animation and progressive enhancement

- **Decision**: Keep the prototype's keyframes (brace draw 0.9 s, tile pop from 0.2 s, bars from 0.8 s, S draw from 1.1 s, red line from 1.8 s, done at about 2.4 s). The hidden start state applies only under `.js` (set by `Layout.astro`) and `prefers-reduced-motion: no-preference`. The script adds `.play`, then `.ready` after 2.4 s; replay removes and re-adds them. On `pageshow` with `persisted` (back/forward cache), the script sets the finished state.
- **Rationale**: Without JavaScript or with reduced motion, nothing is hidden, so the finished logo shows at once (FR-004, US1 scenarios 3 and 4). The back-button edge case never leaves a half-drawn logo.
- **Alternatives considered**: Hidden start state by default: blank logo without JavaScript, rejected.

## 3. Links in the SVG

- **Decision**: Two SVG `<a href="…">` elements, each wrapping a transparent hit rectangle (`x 0–100` and `x 100–200`, `y 20–180`), the pill highlight, the letter, and a `<text>` label. `href` values are rendered by Astro (`pageHref(lang, 'services') + '#informatics'` and `'#statistics'`). Each link has an `aria-label` in the page language. Until `.ready`, links get `pointer-events: none` only under `.js`. No `target="_blank"`: these are same-site links.
- **Rationale**: Real links work without JavaScript and by keyboard (FR-005, FR-006). SVG `<a>` elements are focusable and announced as links. Each half is 100 by 160 units; at the minimum rendered width of 200 px this is 100 by 160 px, above 44 by 44.
- **Alternatives considered**: HTML buttons over the SVG: duplicate geometry and focus handling. Image map: poor accessibility.

## 4. Hover, focus, and touch

- **Decision**: Keep the prototype's effects: the letter lifts and scales 1.12, a translucent Mist pill appears, the label fades in, and the other letter dims (via `:has()`, a nicety that simply does nothing in older browsers). Focus shows the pill outline in Signal Red. Labels are always visible on touch devices (`@media (hover: none)`), so a single tap navigates.
- **Rationale**: US2 scenarios 1, 4, and 5.
- **Removed from the prototype**: the drop shadow (`filter: drop-shadow`) on the SVG, because the guidelines forbid shadows; the white glow on the letter is kept off for the same reason.

## 5. Placement and size in the hero

- **Decision**: Home hero becomes two columns at 900 px and wider: text left, logo panel right. The panel is Mist Grey (`--color-paper`), and the SVG width is `clamp(240px, 24vw, 380px)` (200 px below 900 px, so the 300 px panel fits a 360 px screen) with panel padding of 25% of the logo width, so clear space is at least one quarter of the width on all sides (FR-009). Below 900 px the panel follows the text and the logo is 220 px wide. Revised after analysis (2026-12-04): the labels are not inside the SVG. They are HTML text in a two-column row below the logo, separated from it by the clear space, so they never overlap (German "Informatik" and "Statistik") and use the normal text size. Each label is also a link to its half's target. The hint and the replay control follow below the labels.
- **Rationale**: FR-002, FR-009, FR-010, SC-005. The photo moves to a full-width band after the overview section, with the existing charcoal overlay and no logo on it.

## 6. Anchors on Services

- **Decision**: Each service row in `ServicesView.astro` gets `id={service.domain}` (`informatics`, `statistics`, `both`), plus `scroll-margin-top: 24px` in CSS. Header is not sticky, so the target row starts near the top after the jump (FR-007).
- **Rationale**: Uses existing content; ids are the same in every language, so links only change their page path.
