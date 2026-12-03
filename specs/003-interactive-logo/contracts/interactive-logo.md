# Contract: Interactive Logo Component and Link Targets (v1.0.0)

## Component interface

`site/src/components/InteractiveLogo.astro`

| Prop | Type | Required | Meaning |
|------|------|----------|---------|
| `lang` | `Lang` (`en`, `de`) | yes | Selects labels and link paths |

The component reads its strings from the dictionary of `lang` (keys under `ui.logo`) and builds both
`href` values with `pageHref(lang, 'services')`.

## Link targets (public URLs)

| Language | I (Info) | S (Statics) |
|----------|----------|-------------|
| en | `/en/services/#informatics` | `/en/services/#statistics` |
| de | `/de/dienstleistungen/#informatics` | `/de/dienstleistungen/#statistics` |

The fragment ids `informatics`, `statistics`, and `both` on the Services page are part of this contract
and are identical in every language.

## Dictionary keys (both languages)

| Key | en | de |
|-----|----|----|
| `ui.logo.info` | Info | Informatik |
| `ui.logo.statics` | Statics | Statistik |
| `ui.logo.infoAria` | Info: informatics services | Informatik: Dienstleistungen |
| `ui.logo.staticsAria` | Statics: statistics services | Statistik: Dienstleistungen |
| `ui.logo.replay` | Replay | Erneut abspielen |
| `ui.logo.hint` | Choose a side of the logo | Wählen Sie eine Seite des Logos |

## Behavior guarantees

- Without JavaScript or with reduced motion: finished logo, links active at once.
- With JavaScript: links active only after the animation (about 2.4 s).
- The finished artwork equals `logo/IS_logo_color.svg`.

## Stability

Changing a link target, a fragment id, or the finished artwork is a breaking change and needs a new
version and the owner's approval.
