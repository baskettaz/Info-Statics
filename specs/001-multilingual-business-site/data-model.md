# Data Model: Info-Statics Multilingual Business Website

**Feature**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md) | **Research**: [research.md](research.md)

The site stores no database. Each entity below is stored as a typed object in `site/src/i18n/<lang>.ts` (one object per language,
with identical keys in every language) and rendered by Astro components and pages. The fields define what each entry must contain, and the rules define
what makes an entry valid for publication.

## Language Version

One complete set of pages in one language.

| Field | Type | Rules |
|-------|------|-------|
| `code` | enum: `en`, `de`, `bg`, `fr` | Matches the folder name under `site/` |
| `status` | enum: `released`, `planned` | Only `released` appears in the switcher |
| `is_primary` | boolean | True only for `en` |
| `pages` | list of Page | Must contain all six baseline pages (FR-006) |

**Validation**:
- `en` is the only primary language (FR-002).
- A `released` version has every baseline page and the same section order as `en` (FR-003, SC-002).
- A `planned` version is not linked from the switcher (FR-004).

## Page

One of the six baseline pages in a language version.

| Field | Type | Rules |
|-------|------|-------|
| `name` | enum: `index`, `about`, `services`, `projects`, `publications`, `contact` | Fixed set (FR-006) |
| `language` | enum (Language Version code) | Matches the containing folder |
| `header` | Brand header | Present and identical in order on every page (FR-005, SC-005) |
| `footer` | Footer | Present on every page |
| `equivalents` | map of code to URL | One entry for each other released language (FR-009) |
| `lang_attribute` | string | Equals the language code (Principle II) |
| `slug` | string | Localized file name for this page in this language, from `src/i18n/index.ts` (contract v2) |

**Validation**:
- Every page declares its `lang` attribute.
- No placeholder or template text (SC-004).

## Service

An offering listed on the Services page.

| Field | Type | Rules |
|-------|------|-------|
| `name` | string | Non-empty, in the page's language |
| `domain` | enum: `informatics`, `statistics`, `both` | Required (FR-007) |
| `description` | string | States what it delivers |

**Validation**: Home and Services together must show both domains (FR-007).

## Skill Area

A row in the skills matrix on the About page.

| Field | Type | Rules |
|-------|------|-------|
| `name` | string | Non-empty |
| `domain` | enum: `informatics`, `statistics`, `both` | Required |
| `proficiency` | enum: `working`, `proficient`, `expert` | Required, same scale for all rows |
| `evidence` | list of Project or Publication references | Optional; links where one exists |

**Validation**: Matrix rows use one proficiency scale (FR-008). A separate Skill Set list
(tools and methods) is rendered from a plain list of strings with no matrix values.

## Project

An entry on the Projects page.

| Field | Type | Rules |
|-------|------|-------|
| `title` | string | Non-empty |
| `domain` | enum: `informatics`, `statistics`, `both` | Drives the filter (FR-014) |
| `summary` | string | Short description |
| `link` | URL, optional | If absent, shown without a link (edge case) |
| `method_note` | string, required for calculation examples | Method, assumptions, and data source (FR-018) |

**Validation**: Any project with a calculation example must have a `method_note` (Principle IV, SC-008).

## Publication

An entry on the Publications page.

| Field | Type | Rules |
|-------|------|-------|
| `title` | string | Non-empty |
| `year` | integer | Four digits |
| `link` | URL, optional | Shown only when present (FR-015) |

**Validation**: Entries are listed newest first.

## Relationships

- Language Version has many Pages (six each).
- Page belongs to one Language Version and lists equivalents in the other released versions.
- Skill Area references zero or more Projects and Publications as evidence.
- Service, Project, and Publication belong to one Language Version. The same logical item appears
  in each released language with the same domain and link, and a translated title and summary.
