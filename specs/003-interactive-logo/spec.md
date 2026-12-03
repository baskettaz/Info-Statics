# Feature Specification: Interactive Logo (animated IS mark with Info and Statics links)

**Feature Branch**: `003-interactive-logo`

**Created**: 2026-12-04

**Status**: Draft

**Input**: User description: "i need nice appealeaning logo and you should put it to work"

**Source assets**: the owner's own animated and interactive logo prototypes in `logo/IS_logo_animated.html`, `logo/IS_logo_links1.html`, and `logo/IS_logo_links2.html`. In them, the mark draws itself (braces, tile, I, S, red line), and once drawn, the left half (I) and the right half (S) become two links labelled "Info" and "Statics". The link targets are placeholders (`example.com`).

**Builds on**: feature 001 (site, pages, languages) and feature 002 (logo size, typeface, background).

## Clarifications

### Session 2026-12-04

- Q: Where does the large interactive logo go? → A: In the Home hero beside the title, on a calm light panel; the photo moves to a band further down.
- Q: Where do I and S lead? → A: To the informatics and statistics sections of the Services page in the current language.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - See the logo come alive (Priority: P1)

A visitor opens the Home page and sees the IS logo shown large and drawing itself in about two seconds: braces, tile, the letters I and S, and finally the red dividing line. The finished logo is identical to the official logo.

**Why this priority**: This is the "nice, appealing logo" the owner asked for, and it is the first impression of the business.

**Independent Test**: Open the Home page in English and German; the logo animates once, ends identical to the official logo, and can be replayed.

**Acceptance Scenarios**:

1. **Given** a visitor opens the Home page, **When** it loads, **Then** the large logo draws itself once within about 2.5 seconds and ends identical to the official color logo.
2. **Given** the animation has finished, **When** the visitor activates the replay control, **Then** the animation plays again.
3. **Given** a visitor has asked the system for reduced motion, **When** the Home page loads, **Then** the finished logo is shown at once with no animation.
4. **Given** JavaScript is unavailable, **When** the Home page loads, **Then** the finished logo is shown at once and stays fully visible.

---

### User Story 2 - Use the logo to choose Info or Statics (Priority: P1)

After the logo has drawn itself, the visitor can choose a side: the left half (I) leads to the informatics offering, the right half (S) to the statistics offering. Hovering or focusing a half shows its label and highlights it.

**Why this priority**: "Put it to work" means the logo is not only decoration; it is a working entry point into the two domains of the business.

**Independent Test**: On the finished logo, activate each half with a mouse, with the keyboard, and on a touch screen; each opens its destination in the same language.

**Acceptance Scenarios**:

1. **Given** the finished logo, **When** the visitor hovers or focuses the left half, **Then** the I is highlighted, the label "Info" (German: "Informatik") appears, and the S is dimmed.
2. **Given** the finished logo, **When** the visitor activates the left half, **Then** the informatics destination opens, per FR-007.
3. **Given** the finished logo, **When** the visitor activates the right half, **Then** the statistics destination opens, per FR-007.
4. **Given** a keyboard user, **When** they press Tab, **Then** the two halves receive focus in the order I, then S, with a visible focus outline, and Enter opens the destination.
5. **Given** a touch screen, **When** the visitor taps a half, **Then** its destination opens (labels may appear on tap but must not require a second tap).
6. **Given** JavaScript is unavailable, **When** the visitor activates a half, **Then** the link still works.

---

### User Story 3 - Find the same brand everywhere (Priority: P2)

The static (non-animated) logo in the header and footer and the favicon remain the official logo, so the animated version on Home and the logo elsewhere are visibly the same mark.

**Why this priority**: Consistency of the identity across pages; the animation must not create a second, different logo.

**Independent Test**: Compare the finished animated logo on Home with the header logo on another page; shapes, colors, and proportions match.

**Acceptance Scenarios**:

1. **Given** the finished animation, **When** compared with the header logo, **Then** shapes, colors, and proportions are identical.

---

### Edge Cases

- A visitor clicks a half during the animation: the links are inactive until the logo is complete, so nothing happens; without JavaScript the links are active at once.
- Very small screens (360 px): the large logo shrinks to fit, but never below the guideline minimum of 64 px, and the two halves remain large enough to tap (at least 44 by 44 px each).
- The logo guidelines forbid placing the logo on busy photos and prefer very light backgrounds: the large logo needs a calm, light area, not the hero photo.
- German labels are longer ("Informatik", "Statistik"); they must fit under the logo without overlapping.
- The visitor returns to Home with the back button: the animation may replay or show the finished logo, but must not leave a half-drawn logo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The Home page in every released language MUST show a large version of the IS logo, built from the owner's prototype artwork without recoloring, redrawing, stretching, or rearranging it (constitution Principle I).
- **FR-002**: The large logo MUST be placed in the Home hero of every released language, beside the title, intro, and buttons, on a calm light Mist Grey panel. The hero photo MUST move out of the hero into a photo band further down the Home page. On narrow screens the logo panel follows the title block.
- **FR-003**: The large logo MUST play the draw-in animation once on load, finishing within 2.5 seconds, and MUST offer a replay control.
- **FR-004**: When the visitor's system requests reduced motion, or JavaScript is unavailable, the finished logo MUST be shown immediately.
- **FR-005**: The left half (I) and the right half (S) MUST each act as a link, with a visible label on hover and focus, keyboard focus in the order I then S, and a visible focus indicator.
- **FR-006**: The links MUST be real links that work without JavaScript and with touch input; each half's activation area MUST be at least 44 by 44 px.
- **FR-007**: The left half (I) MUST lead to the informatics service section and the right half (S) to the statistics service section of the Services page in the current language (for example `/en/services/#informatics` and `/de/dienstleistungen/#statistics`). Those sections MUST carry the matching anchors, and the target section MUST be visible at the top of the screen after the jump.
- **FR-008**: The link labels MUST be translated: English "Info" and "Statics"; German "Informatik" and "Statistik".
- **FR-009**: The large logo MUST sit on a calm, light surface (Mist Grey), never on a photo, and keep clear space of at least one quarter of its width on all sides (logo guidelines). Labels, hint text, and the replay control MUST sit outside that clear space.
- **FR-010**: The large logo MUST be at least 64 px tall on every screen (logo guidelines) and SHOULD be between 240 and 420 px on desktop screens.
- **FR-011**: The header and footer logo and the favicon MUST remain the official static logo.
- **FR-012**: The feature MUST NOT load anything from an external service, and MUST add no client framework (constitution Principle V).

### Key Entities

- **Interactive Logo**: the large animated mark on Home; states: drawing, ready (links active), reduced-motion (finished at once).
- **Logo Link**: one per half (I, S); attributes: target, label per language, focus order.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The owner approves the large logo as "appealing" in one review of the English and German Home pages.
- **SC-002**: The animation finishes within 2.5 seconds on a typical laptop, and the finished logo matches the official logo exactly when the two are overlaid.
- **SC-003**: 100% of test activations of each half (mouse, keyboard, touch, no JavaScript) reach the correct destination in the current language.
- **SC-004**: With reduced motion requested, no animation runs on any page.
- **SC-005**: No page scrolls horizontally on a 360 px screen, and each half is at least 44 by 44 px there.

## Assumptions

- The owner's prototypes in `logo/` are the approved animated and interactive form of the logo; their artwork is the official logo and is reused, not redrawn.
- The behavior of `IS_logo_links1.html` (highlight the chosen half of the logo) is used rather than `IS_logo_links2.html` (darken half of the whole window), because the whole-window effect conflicts with the page layout around the logo.
- The prototype's drop shadow is not used: the logo guidelines forbid adding shadows.
- The prototype's placeholder targets (`example.com`) are replaced by pages of this site; no external link is added.
- The header and footer keep the static logo; feature 002 sets their sizes (with the 64 px guideline minimum).
