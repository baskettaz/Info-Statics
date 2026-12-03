# Feature Specification: Info-Statics Multilingual Business Website

**Feature Branch**: `001-multilingual-business-site` (not created; no git repository present)

**Created**: 2026-12-03

**Status**: Draft

**Input**: User description: "Personal website representing the Info-Statics business (informatics and statistical calculations), in four languages with English as the primary language, built on the existing skeleton and the Info-Statics logo colors." (Derived from the constitution's deferred next action; no direct description was typed with the command.)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand the business in English (Priority: P1)

A prospective client or collaborator opens the website in English and within a minute understands what Info-Statics offers: informatics services and statistical calculation services, and how the two combine.

**Why this priority**: The English version is the primary language and the reference for all others. Without it, no other value is delivered.

**Independent Test**: Open the English Home page, then navigate to Services and About. A reviewer who has never heard of the business can state the two service domains and the owner's background without further help.

**Acceptance Scenarios**:

1. **Given** a visitor lands on the English Home page, **When** they read the first screen, **Then** the business name "Info-Statics" and both domains (informatics and statistical calculations) are visible without scrolling.
2. **Given** a visitor is on any page, **When** they look at the header, **Then** the logo and primary navigation are present, in the same position and order as on every other page.
3. **Given** a visitor opens the Services page, **When** they read it, **Then** each service states what it delivers and which domain it belongs to.

---

### User Story 2 - Assess skills and experience (Priority: P2)

A visitor who is evaluating the owner reads the skills matrix and the skill-set listing to judge fit for a project.

**Why this priority**: Skills are the main decision input for clients after they understand the offer.

**Independent Test**: Open the About or Skills section and verify that a matrix of skill areas against proficiency or domain is shown, followed by a separate skill-set listing.

**Acceptance Scenarios**:

1. **Given** a visitor opens the skills section, **When** they view it, **Then** skill areas are shown in a matrix with a stated proficiency or domain for each.
2. **Given** a visitor scrolls past the matrix, **When** they reach the skill-set listing, **Then** the listing is separate from the matrix and covers tools and methods.
3. **Given** a skill is shown, **When** a visitor reads it, **Then** the skill can be traced to a project or publication where it was used, where one exists.

---

### User Story 3 - Read the site in a second language (Priority: P2)

A visitor who prefers the second language, of equal standing with English, reads every page in that language with the same content and structure as the English version.

**Why this priority**: The constitution requires the second language to be complete at release. It is a core differentiator for the business.

**Independent Test**: Switch the site to the second language from any page. Confirm every baseline page exists in that language, has the same section order as English, and that the language switcher returns to the equivalent English page.

**Acceptance Scenarios**:

1. **Given** a visitor is on the English Projects page, **When** they switch to the second language, **Then** they arrive at the equivalent page in that language.
2. **Given** a language version is live, **When** the visitor compares it with English, **Then** every section and page present in English is present in that language.
3. **Given** a section has not been translated, **When** the visitor views it, **Then** the English text is shown with a visible notice rather than blank space.

---

### User Story 4 - Reach the owner (Priority: P3)

A visitor who wants to discuss a project finds a contact page in their chosen language and can send an enquiry.

**Why this priority**: Converting interest into conversations is the final business goal, but the site is useful as a showcase before it has a contact form.

**Independent Test**: From each language version, navigate to Contact and confirm a way to reach the owner is present and labelled in that language.

**Acceptance Scenarios**:

1. **Given** a visitor is on any page, **When** they select Contact in the navigation, **Then** the Contact page opens in the same language.
2. **Given** a visitor is on the Contact page, **When** they look for a way to get in touch, **Then** at least one contact method is shown.

---

### User Story 5 - Browse projects and publications (Priority: P3)

A visitor browses the Projects and Publications pages to see concrete work, filtered where relevant.

**Why this priority**: These pages add evidence for the claims made elsewhere, but the site remains useful without them.

**Independent Test**: Open Projects and Publications and confirm each lists entries with a title, a short description, and a domain or type label.

**Acceptance Scenarios**:

1. **Given** a visitor opens Projects, **When** they select a domain filter, **Then** only projects in that domain are shown.
2. **Given** a visitor opens Publications, **When** they read an entry, **Then** the entry shows its title, year, and a link where one exists.

---

### Edge Cases

- What happens when a page exists in English but not yet in another language? The English content is shown with a visible notice; the page is never blank.
- What happens when a visitor opens the site on a narrow mobile screen? The header collapses to a working navigation menu, and all content remains readable without horizontal scrolling.
- What happens when a visitor has no JavaScript enabled? Core content and navigation remain available; only progressive enhancements such as the scroll effects and progress indicator are unavailable.
- What happens when a project or publication has no link? Its entry still displays, without a link, rather than being hidden.
- What happens when a calculation is shown on a statistics page without its method? This is a content defect and MUST be fixed before publication (constitution Principle IV).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The website MUST be offered in four languages: English, German, Bulgarian, and French.
- **FR-002**: English MUST be the primary language. Every other language version MUST be derived from English content.
- **FR-003**: German MUST be the second language of equal standing with English and MUST be complete at release, with the same page set and section order as English.
- **FR-004**: Bulgarian and French MAY be released after the first iteration, provided the language switcher does not offer an incomplete language without the fallback notice defined in FR-010.
- **FR-005**: Every page MUST display a header with the logo and primary navigation, in the same position and order on every page of every language.
- **FR-006**: The baseline page set MUST consist of Home, About, Services, Projects, Publications, and Contact, present in every released language.
- **FR-007**: The Home and Services pages MUST present both domains of the business: informatics and statistical calculations.
- **FR-008**: The About or Skills section MUST present skills as a matrix of skill areas against proficiency or domain, followed by a separate skill-set listing.
- **FR-009**: Every page MUST link to its equivalent page in each other language, and the language switcher MUST preserve the current page.
- **FR-010**: Any untranslated section in a language version MUST display the English text with a visible notice in that language.
- **FR-011**: The site MUST use only the logo palette (Charcoal Slate, Mist Grey, Signal Red as accent) for all colors, as defined in the constitution.
- **FR-012**: The logo MUST be displayed unaltered from the source files in the logo folder.
- **FR-013**: Every page MUST be usable on narrow mobile screens, with a working navigation menu and no horizontal scrolling of body content.
- **FR-014**: Projects MUST be filterable by domain.
- **FR-015**: Publications MUST show title, year, and a link where one exists.
- **FR-016**: The Contact page MUST show at least one way to reach the owner.
- **FR-017**: No placeholder, lorem-ipsum, or residual template text (including text derived from the law-topic template) MUST appear in any published language version.
- **FR-018**: Every statistical or calculation example MUST state its method, assumptions, and data source.
- **FR-019**: Personal details beyond the business identity, including nationality, MUST NOT be published in the first iteration.
- **FR-020**: The site MUST load core content and navigation without depending on external services.

### Key Entities *(include if feature involves data)*

- **Language Version**: A complete or partial set of site content in one language. Attributes: language, completeness status, primary flag (English only).
- **Page**: A site page in the baseline set. Attributes: name, equivalent pages per language, ordered sections.
- **Service**: An offering of the business. Attributes: name, domain (informatics, statistics, or both), description.
- **Skill Area**: A row in the skills matrix. Attributes: name, proficiency or domain, linked projects or publications.
- **Project**: A piece of work presented on the Projects page. Attributes: title, domain, short description, optional link.
- **Publication**: A written work presented on the Publications page. Attributes: title, year, optional link.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time reviewer can correctly name both business domains and the owner's role within 60 seconds of opening the English Home page.
- **SC-002**: 100% of baseline pages exist in every released language, with the same section order as English.
- **SC-003**: 100% of released language versions offer a working switch to the equivalent page of every other language.
- **SC-004**: Zero placeholder or residual template text is found in a review of every released page.
- **SC-005**: Every page displays the same header and navigation items in the same order across all languages.
- **SC-006**: All text on the site meets a contrast level that is readable for normal-size text, verified on every page before release.
- **SC-007**: A visitor on a narrow mobile screen can reach every page from the navigation without horizontal scrolling.
- **SC-008**: 100% of statistical or calculation examples state their method, assumptions, and data source.

## Assumptions

- The skeleton's page structure (Home, Services, Projects, About, Publications, Contact) is the starting blueprint, and its teal palette and law-template copy are replaced rather than preserved.
- The owner is the sole author and reviewer of content, and provides verified facts for every professional claim.
- The second language of equal standing is German (owner decision, 2026-12-03). Bulgarian and French follow in later iterations.
- Contact is provided through a visible method (such as an email address or a link). A working contact form backend is out of scope for the first iteration.
- Analytics, third-party embeds, and hosting choices are out of scope for this specification and require separate owner approval.
- The site is a personal business showcase and not an e-commerce or client-portal product.
- Nationality and personal life details are excluded from the first iteration, per the constitution.

## Clarifications

### Session 2026-12-03

- Q: Which language should be the second complete language of equal standing with English? → A: German. Bulgarian and French follow in later iterations.
