# Feature Specification: Visual Identity Refresh (logo, typeface, background)

**Feature Branch**: `002-visual-identity-refresh`

**Created**: 2026-12-04

**Status**: Draft

**Input**: User description: "the logo is too small, the font is bad to the bone and the white background is simply bad"

**Builds on**: [001-multilingual-business-site](../001-multilingual-business-site/spec.md). Pages, languages, content, and navigation are unchanged. This feature changes only how the site looks.

## Clarifications

### Session 2026-12-04

- Q: Which typeface direction replaces the current one? → A: Classic serif: Source Serif 4 for headings, Source Sans 3 for body text.
- Q: Which background direction replaces the near-white? → A: Mid grey content sections with dark text; dark header and footer.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Recognize the brand at first glance (Priority: P1)

A visitor opens any page and immediately sees the Info-Statics logo, large enough to read its mark and colors without zooming, in the header of every page.

**Why this priority**: The logo is the business identity. The owner judged it too small, and it appears on every page, so it has the widest effect.

**Independent Test**: Open the Home page and one inner page on a desktop and a phone screen; the logo is clearly legible and visibly larger than in the current version.

**Acceptance Scenarios**:

1. **Given** a desktop screen, **When** any page loads, **Then** the logo in the header is shown at a height of at least 64 pixels, with its own colors unaltered.
2. **Given** a phone screen (360 pixels wide), **When** any page loads, **Then** the logo is shown at a height of at least 64 pixels (the logo guidelines' screen minimum) and the header still fits the screen width without horizontal scrolling.
3. **Given** the logo and the business name side by side, **When** the header is viewed, **Then** the logo is the dominant element and the name does not overpower it.

---

### User Story 2 - Read the site in a typeface the owner approves (Priority: P1)

A visitor reads headings and body text in a typeface that the owner finds appropriate for an informatics and statistics practice, replacing the current typeface the owner rejected.

**Why this priority**: The owner rejected the current typeface outright. Every word on the site is affected.

**Independent Test**: Compare a page before and after; all headings and body text use the newly chosen typeface, and the owner approves it.

**Acceptance Scenarios**:

1. **Given** any page, **When** it loads, **Then** headings and body text use the typeface chosen in FR-004, in both English and German, including the German characters ä, ö, ü, ß.
2. **Given** a slow or interrupted connection, **When** the typeface has not loaded yet, **Then** the text is still readable in a fallback typeface of similar character, and no text is hidden while waiting.

---

### User Story 3 - See the content on a background the owner approves (Priority: P2)

A visitor sees page sections on a background color the owner approves, replacing the current near-white background the owner rejected, while all text stays easy to read.

**Why this priority**: The background affects the overall impression, but it must stay within the logo palette and readability rules, so it depends on the owner's chosen direction.

**Independent Test**: Open every page; no section uses the current near-white background, and all text meets the contrast requirement in FR-008.

**Acceptance Scenarios**:

1. **Given** any page, **When** it loads, **Then** the main content background follows the direction chosen in FR-006, and no large area uses the current near-white background.
2. **Given** the new background, **When** body text, links, and the skills matrix are viewed, **Then** each meets the contrast level in FR-008.
3. **Given** the new background, **When** the logo is shown, **Then** it remains clearly visible with its own colors (on its own light plate if the background is dark).

---

### Edge Cases

- The logo's own colors include Charcoal Slate; on a dark background the logo must sit on a light plate or remain otherwise visible, without recoloring the logo.
- German words are long (for example "Dienstleistungen"); larger logo and type must not cause the header or headings to overflow on a 360-pixel screen.
- If the typeface fails to load, the fallback must not change the page layout so much that elements overlap.
- Photos with a dark overlay must remain consistent with the new background direction.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The header MUST show the logo at a height of at least 64 pixels on every screen (logo guidelines minimum, constitution Principle I), and at least 72 pixels on screens 900 pixels wide or more.
- **FR-002**: The footer MUST show the logo at a height of at least 64 pixels.
- **FR-003**: The logo MUST be shown unaltered (no recoloring, stretching, or cropping), as required by the constitution (Principle I).
- **FR-004**: Headings MUST use a classic serif typeface (Source Serif 4) and body text, navigation, and labels MUST use its companion sans (Source Sans 3), replacing the current typefaces entirely.
- **FR-005**: The replacement typeface MUST include all characters needed for English, German, and French, and Cyrillic for the reserved Bulgarian version (constitution Technical Constraints).
- **FR-006**: Content sections MUST use a mid-grey background, a tint between Mist Grey and Charcoal Slate, with dark Charcoal Slate text; the header and footer stay dark Charcoal Slate. The mid grey MUST be dark enough to read as grey rather than white, and light enough that Charcoal Slate text meets FR-008. Dark feature bands (for example the services grid and page headers) may remain.
- **FR-007**: All colors MUST remain within the logo palette (Charcoal Slate, Mist Grey, Signal Red) and tints derived from it; Signal Red stays an accent only (constitution Principle I).
- **FR-008**: Body text, navigation, and the skills matrix MUST meet WCAG AA contrast (at least 4.5:1 for normal text) on the new background.
- **FR-009**: The typeface MUST be served with the site itself, with no request to an external font service (constitution: no external services for core behavior).
- **FR-010**: The changes MUST apply identically to the English and German versions (constitution Principle II).

### Key Entities

- **Brand presentation**: the logo, its minimum display sizes, and the plate it sits on.
- **Typography**: the chosen typeface family or families and their use for headings and body text.
- **Surface palette**: the background colors of the header, content sections, and footer, all derived from the logo palette.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The owner approves the logo size, typeface, and background on the Home page and one inner page in a single review.
- **SC-002**: The logo is displayed at least 1.5 times larger than in the current version on desktop and on phone screens.
- **SC-003**: 100% of text and background combinations on all pages meet WCAG AA contrast.
- **SC-004**: No page in either language scrolls horizontally on a 360-pixel-wide screen after the change.
- **SC-005**: Pages remain readable within 1 second of first display even if the typeface has not finished loading.

## Assumptions

- "White background" refers to the current Mist Grey (#F4F5F6) and near-white section backgrounds.
- The logo files themselves are correct; only their displayed size and backing plate change.
- The photos from the skeleton stay in use.
- Content, navigation, page set, and languages from feature 001 are unchanged, including the suspension of Publications.
- The owner reviews the result in a browser before the change is accepted.
- Charcoal Slate is the darkest palette color, so the mid grey cannot be darker than about the point where Charcoal text still reaches 4.5:1 (relative luminance of the grey around 0.53 or higher). The exact tint is chosen in planning.
- Source Serif 4 and Source Sans 3 are open-licensed (SIL Open Font License) and include Latin, German, and Cyrillic characters.
