# Contract: Public Site Routes and Navigation (v2)

**Feature**: [spec.md](../spec.md) | **Plan**: [plan.md](../plan.md) | **Data model**: [data-model.md](../data-model.md)

**Version**: 2.0.0. Version 1 used identical file names in every language. Version 2 uses localized
slugs for German and Bulgarian, as set out in plan.md Decision 3. This is a breaking change to the
public URLs, so any link made under version 1 must be updated.

This website exposes no API. Its public contract is the set of URLs, the navigation order, and the
language-switching behavior that visitors and any linking site depend on.

## Routes (released in this plan: `en`, `de`)

| Page (`Page.name`) | English | German |
|--------------------|---------|--------|
| index (Home) | `/en/index.html` | `/de/index.html` |
| about | `/en/about.html` | `/de/ueber-uns.html` |
| services | `/en/services.html` | `/de/dienstleistungen.html` |
| projects | `/en/projects.html` | `/de/projekte.html` |
| publications | `/en/publications.html` | `/de/publikationen.html` |
| contact | `/en/contact.html` | `/de/kontakt.html` |

The language chooser is `/index.html` and lists English (default) and German. It does not redirect.

**Reserved, not released**: Bulgarian paths (`/bg/za-nas.html`, `/bg/uslugi.html`,
`/bg/proekti.html`, `/bg/publikacii.html`, `/bg/kontakt.html`, and `/bg/index.html`). No released page
may link to these paths until the Bulgarian language is complete (FR-004).

Routes are produced by the Astro static build with `build.format: 'file'`, so each page is a `.html`
file under `dist/`.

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
