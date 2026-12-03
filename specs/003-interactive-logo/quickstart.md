# Quickstart: Validate the Interactive Logo

## Build and preview

```powershell
cd site
npm run check
npm run build      # 11 pages, release gate passes
npm run preview    # open http://localhost:4321/en/
```

## Scenarios

1. **Draw-in (US1)**: Open `/en/` and `/de/`. The large logo in the hero draws itself once and is complete within about 2.5 s. The Replay control plays it again.
2. **Identical artwork (SC-002)**: Screenshot the finished logo and overlay it on `logo/IS_logo_color.svg` rendered at the same size; shapes and colors match, including the red line.
3. **Links (US2)**: After the animation, hover the left half: the I lifts, "Info" appears, the S dims. Click: `/en/services/#informatics` opens with the informatics service at the top. Repeat for the right half and `#statistics`. On `/de/` the labels read "Informatik" and "Statistik" and lead to `/de/dienstleistungen/#…`. Targets per [contracts/interactive-logo.md](contracts/interactive-logo.md).
4. **Keyboard (US2 scenario 4)**: Tab from the hero buttons: focus goes to I, then S, with a visible red outline; Enter follows the link.
5. **Touch (US2 scenario 5, SC-005)**: In device mode at 360 px, labels are visible, one tap on a half navigates, each half is at least 44 × 44 px, and the page does not scroll horizontally.
6. **Reduced motion (SC-004)**: Turn on "reduce motion" in the operating system (or emulate it in developer tools) and reload: the finished logo appears at once.
7. **No JavaScript (US1 scenario 4, US2 scenario 6)**: Disable JavaScript and reload `/en/`: the finished logo is visible and both halves link correctly.
8. **Back button (edge case)**: Follow a half, press Back: the logo is complete, never half-drawn.
9. **Guidelines (FR-009)**: The logo sits on a light panel, not on the photo; no shadow; clear space at least a quarter of the logo width on every side; the photo appears in its own band further down.
10. **Owner review (SC-001)**: The owner approves the logo on `/en/` and `/de/`.
