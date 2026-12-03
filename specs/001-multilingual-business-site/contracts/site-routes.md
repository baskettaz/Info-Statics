# Contract: Public Site Routes and Navigation (v2.1)

**Feature**: [spec.md](../spec.md) | **Plan**: [plan.md](../plan.md) | **Data model**: [data-model.md](../data-model.md)

**Version**: 2.1.0. Version 1 used identical file names in every language. Version 2 uses localized
slugs for German and Bulgarian, as set out in plan.md Decision 3. Version 2.1 changes the URL form from
`name.html` to directory URLs (`/en/about/`), because Astro's `file` format would serve the English home
at `/en.html` and make `/en/` return 404 on static hosts. This is a breaking change to the public URLs,
so any link made under version 1 or 2.0 must be updated.

**Version 2.2.0 (2026-12-04, owner decision)**: Publications is **suspended**. Its routes (`/en/publications/`,
`/de/publikationen/`) are not built and the navigation has five items. The language switcher is a select
box listing all released languages, with the current one selected; without JavaScript it is replaced by
links to the other languages. Where this section conflicts with the text below, this section applies.

This website exposes no API. Its public contract is the set of URLs, the navigation order, and the
language-switching behavior that visitors and any linking site depend on.

## Routes (released in this plan: `en`, `de`)

| Page (`Page.name`) | English | German |
|--------------------|---------|--------|
| index (Home) | `/en/` | `/de/` |
| about | `/en/about/` | `/de/ueber-uns/` |
| services | `/en/services/` | `/de/dienstleistungen/` |
| projects | `/en/projects/` | `/de/projekte/` |
| publications | `/en/publications/` | `/de/publikationen/` |
| contact | `/en/contact/` | `/de/kontakt/` |

The language chooser is `/` and lists English (default) and German. It does not redirect.

**Reserved, not released**: Bulgarian paths (`/bg/za-nas/`, `/bg/uslugi/`, `/bg/proekti/`,
`/bg/publikacii/`, `/bg/kontakt/`, and `/bg/`). No released page may link to these paths until the
Bulgarian language is complete (FR-004).

Routes are produced by the Astro static build with `build.format: 'directory'` (see `site/astro.config.mjs`),
so each page is `index.html` inside a folder under `dist/`, and the trailing-slash URLs resolve on any
static host.

## Navigation order (every page, every language)

1. Home
2. About
3. Services
4. Projects
5. Publications
6. Contact

The logo in the header links to the Home page of the current language. The order is identical in
every language (FR-005, SC-005). Only the link labels are translated.

## Language switcher

- Appears on every page, through `Layout.astro`.
- Lists released languages only (`releasedLanguages` in `src/i18n/index.ts`: currently English and German).
- Each link targets the equivalent page in the other language, using that language's slug for the same `Page.name`, so the current page is preserved (FR-009, SC-003).
- Each page's `lang` attribute equals its language code (Principle II).

## Untranslated-copy notice

When a piece of copy falls back to English in a non-English page, `FallbackNotice` appears directly
above it, with the notice text in the page's own language (FR-010). A released language must have no
fallbacks; the build fails otherwise (plan.md Decision 7).

## Progressive enhancement hooks

| Hook | Behavior with JavaScript | Behavior without JavaScript |
|------|--------------------------|-----------------------------|
| `data-domain` on project entries | Filter control shows matching entries | All entries shown |
| Mobile menu button | Toggles the navigation panel | Navigation links shown in a wrapped row |
| Progress indicator | Shows reading progress | Not shown; no content loss |

## Stability

Changing any route, slug, navigation order, or switcher behavior is a breaking change to this
contract. Record such a change in a new contract version, and in the constitution's amendment process
when it affects the baseline page set or the language rules.
