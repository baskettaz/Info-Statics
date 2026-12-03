<!--
SYNC IMPACT REPORT (scratch material for review; remove before committing)

Version change: 2.0.0 -> 2.1.0
Bump rationale: MINOR. Two owner decisions of 2026-12-04 materially change guidance without removing
or redefining a principle and without changing the three palette colors:
  - Principle I: page and content backgrounds may use a tint of Charcoal Slate mixed into Mist Grey,
    provided text contrast meets WCAG AA (needed by feature 002, mid-grey background).
  - Principle III: Publications is suspended from the baseline page set (owner revision in
    feature 001, 2026-12-04). The published page set is Home, About, Services, Projects, Contact.

Modified principles:
  - I. Brand Fidelity (clarified: background role of Mist Grey and its tints)
  - III. Classical Site Structure (baseline page set: Publications suspended)
Added sections: none.
Removed sections: none.

Templates: no template files changed (dependent commands read this file at run time).

Deferred TODOs:
  - TODO(GUIDANCE_FILE): no runtime development guidance file exists yet.
  - Content Workflow requires commits, but the project has no git repository yet (owner decision).
-->

# Info-Statics Constitution

## Core Principles

### I. Brand Fidelity (NON-NEGOTIABLE)
The logo palette is the only brand palette for the website:
- Charcoal Slate `#4B5058`: primary text, navigation, and structural elements.
- Mist Grey `#F4F5F6`: light surfaces. Page and content backgrounds use Mist Grey or a tint of
  Charcoal Slate mixed into Mist Grey, chosen so that Charcoal Slate text meets WCAG AA.
- Signal Red `#D7263D`: the single accent, reserved for calls to action and key highlights.

All other colors MUST be tints or shades of Charcoal Slate or Mist Grey. Signal Red MUST NOT be used
for body text or large background areas. The skeleton's teal palette MUST be fully replaced before any
page is published. The palette MUST be defined once, as theme tokens in the site's Tailwind configuration,
and utility classes MUST reference only those tokens.

The logo files in `logo/` are the source of truth. The logo MUST NOT be recolored, redrawn, stretched,
or rearranged, and the clear-space and minimum-size rules in `logo/IS_logo_guidelines.pdf` MUST be
followed.

Rationale: one consistent identity across four languages keeps the business recognizable.

### II. Four-Language Parity
The website MUST be offered in four languages: English (EN), German (DE), Bulgarian (BG), and French (FR).
- English is the primary language. All copy MUST be authored in English first, and the English version
  is the reference for every translation.
- The second language, of equal standing with English, is German.
  It MUST be complete at release with the same content as English.
- French and any language beyond the second MAY lag behind English in the first iteration. A
  language MUST NOT be published with untranslated sections. Missing sections MUST fall back to
  English with a visible notice.
- Every language version MUST have the same page set and the same section order as the English version.
- Every page MUST declare its `lang` attribute and link to its equivalent page in each other language.

Rationale: the business is presented to international clients, and inconsistent language versions
undermine credibility.

### III. Classical Site Structure
The site MUST follow a classic, predictable structure:
- Every page MUST have a header banner with the logo and primary navigation, a main content area,
  and a footer. The banner MUST stay consistent across all pages.
- Skills MUST be presented as a matrix (skill areas against proficiency or domain), with a separate
  skill-set listing.
- The business MUST be presented as a combination of informatics (information technology) and statics
  (statistical calculations). Both domains MUST appear on the Home and Services pages.
- The baseline page set for the first iteration is Home, About, Services, Projects, and Contact.
  Publications is suspended (owner decision, 2026-12-04): it MUST NOT be published or linked until
  an amendment restores it. Adding, removing, suspending, or restoring a page is an amendment to this
  principle.

Rationale: a familiar structure lets visitors find information quickly and keeps the four language
versions aligned.

### IV. Verifiable and Original Content
- Every professional claim (credentials, certifications, project outcomes, publications) MUST be
  verified by the owner before publication. Placeholder or lorem-ipsum text MUST NOT appear in any
  published version.
- Text and imagery from the skeleton, which was derived from a law-topic template, MUST be fully
  rewritten for Info-Statics. No residual law-related copy or imagery may remain.
- Statistical and calculation content MUST state the method, assumptions, and data source, so that
  a reader can reproduce the result.
- Personal details beyond the business identity, including nationality, MUST NOT be published unless
  the owner explicitly adds them. They are excluded from the first iteration.

Rationale: credibility is the core asset of a consultancy, and unverified claims or copied content
create legal and reputational risk.

### V. Simple Static Delivery
- The site MUST be built with Astro and styled with Tailwind CSS. Astro MUST produce fully static output
  (HTML, CSS, and JavaScript) with no server runtime. Build-time tooling is permitted.
- Client-side JavaScript MUST be limited to small progressive enhancements in plain JavaScript inside
  Astro components. No client UI framework (React, Vue, Svelte, or similar) is permitted unless amended.
- All core content and navigation MUST work without JavaScript.
- Every page MUST be responsive and provide a working mobile navigation.
- Markup MUST be semantic. Body text MUST meet WCAG AA contrast. Charcoal Slate on Mist Grey is about
  7.5:1, and Signal Red on Mist Grey is about 4.7:1, which passes for normal text, but Signal Red
  MUST still be reserved for accents.

Rationale: a static site is fast, cheap to host, and easy to maintain by one person.

## Technical Constraints

- Framework and styling: Astro for the site build and Tailwind CSS for all styling. Both are build-time
  dependencies only. The published site MUST NOT require a runtime external service.
- Source assets: the logo lives in `logo/` (SVG and PNG are the canonical formats). The page skeleton
  lives in `skeleton/` and serves as the starting blueprint only.
- Language files MUST be kept separate, with one folder or file set per language, so that each
  language can be reviewed in isolation.
- Font choices MUST support Cyrillic (Bulgarian) and the German and French diacritics.
- Scripts MUST NOT depend on external services for core behavior (navigation, language switching,
  progress indicator). Third-party embeds, such as analytics or a contact form backend, MUST be
  declared and approved by the owner.

## Content Workflow

- Drafting order: English first, then the second language, then any remaining languages.
- Each content change MUST be checked against Principles I through V before it is published.
- The owner MUST sign off on each language version before it goes live.
- Changes MUST be committed in small, descriptive units so that each change can be reverted.

## Governance

This constitution supersedes all other practices for the Info-Statics website. Where a design,
template, or script conflicts with it, the constitution wins.

Amendment procedure: the owner proposes an amendment in writing, states the affected principles, and
records the change in a Sync Impact Report. The amendment takes effect once the owner approves it,
and the constitution version and dates are updated in the same commit.

Versioning policy (semantic versioning):
- MAJOR: removing or redefining a principle, changing the primary language, or changing the brand palette.
- MINOR: adding a principle or section, adding a language, adding a page to the baseline set, or
  materially expanding guidance.
- PATCH: wording, typo, or clarification changes with no change in meaning.

Compliance review: every page or content change MUST be checked against this constitution before it
is published. Any deviation MUST be either corrected or recorded as an amendment with justification.
Runtime development guidance: TODO(GUIDANCE_FILE): none is defined yet.

**Version**: 2.1.0 | **Ratified**: 2026-12-03 | **Last Amended**: 2026-12-04
