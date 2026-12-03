# Research: Info-Statics Multilingual Business Website (Astro and Tailwind)

**Feature**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md) | **Date**: 2026-12-03

This revision reflects the owner's starter structure. Decisions 1 to 13 from the previous revision
still hold where not superseded below. Superseded items are marked.

## 1. Framework and output mode

- **Decision**: Astro with `output: 'static'`, so `astro build` writes static HTML, CSS, and JS to `dist/`.
- **Rationale**: Owner directive. Static output keeps the runtime free of servers and external services (FR-020, amended Principle V).
- **Alternatives considered**: Server rendering (adds a runtime; rejected).

## 2. URL format

- **Decision**: `build.format: 'file'`, so pages build to `about.html` rather than `about/index.html`.
- **Rationale**: Matches the `.html` URLs in contracts/site-routes.md v2.
- **Alternatives considered**: Directory format (`/en/about/`), which would change every URL.

## 3. Styling and palette

- **Decision**: Tailwind CSS v4 through `@tailwindcss/vite`. The palette is defined once in `src/styles/global.css` with `@theme`: `--color-ink` (`#4B5058`), `--color-paper` (`#F4F5F6`), `--color-accent` (`#D7263D`), and `--color-ink-soft` (a tint of `#4B5058` that meets WCAG AA on `#F4F5F6`). No separate `tailwind.config` file is used.
- **Rationale**: Principle I requires a single source for the palette, and v4's CSS-first `@theme` provides it.
- **Alternatives considered**: Hard-coded hex values in classes (drift risk); a JavaScript Tailwind config (unnecessary in v4).

## 4. Responsive skills matrix

- **Decision**: `SkillsMatrix.astro` renders a `<table>` at `md` and above. Below `md` it renders stacked label-value blocks, using Tailwind `hidden` and `md:table`.
- **Rationale**: FR-013 with no horizontal scrolling and no JavaScript.
- **Alternatives considered**: A horizontally scrolling table (violates FR-013).

## 5. Multilingual structure and localized slugs (supersedes previous §5)

- **Decision**: Separate page folders `src/pages/en/`, `src/pages/de/`, and `src/pages/bg/` (reserved). Localized slugs per language, mapped in `src/i18n/index.ts` (plan.md Decision 3). Astro's built-in i18n routing is not used.
- **Rationale**: Keeps the owner's structure, the per-language file separation, and explicit URLs. Localized slugs follow the owner's starter (`ueber-uns`, `kontakt`, `za-nas`).
- **Alternatives considered**: Astro i18n routing with one page set (would change the structure and blur the per-language files); identical file names in every language (the owner's starter does not use them).

## 6. Content data and parity (supersedes previous §6)

- **Decision**: Copy and entity data are typed TypeScript objects in `src/i18n/en.ts` and `src/i18n/de.ts`. `en.ts` exports a `Dictionary` type. `de.ts` is typed `Dictionary`, so the compiler reports any missing key.
- **Rationale**: The owner's structure uses `src/i18n/` for language files. Typed objects give parity checks with no extra scripts, and they satisfy the owner's TypeScript setup.
- **Alternatives considered**: JSON files per content type (the previous plan; replaced by the owner's structure); a separate data folder (not in the owner's structure).

## 7. Fallback and release gate (supersedes previous §7 and resolves the earlier build-failure conflict)

- **Decision**: `src/i18n/index.ts` merges a language's dictionary over English and reports keys that fell back. `Layout.astro` renders `FallbackNotice` for those keys. Languages in `releasedLanguages` must have no fallbacks and the full six-page set; the build fails otherwise.
- **Rationale**: Principle II requires fallback with a visible notice for missing sections, and forbids publishing a language with untranslated sections. The release gate applies only to released languages, so it blocks publication without blocking translation work.
- **Alternatives considered**: Failing the build on any missing key (contradicts the fallback rule for non-released languages); no fallback (contradicts Principle II).

## 8. JavaScript scope

- **Decision**: Plain `<script>` blocks inside `Header.astro` (mobile menu), `Layout.astro` (progress indicator), and `ProjectFilter.astro` (domain filter). Astro compiles and bundles them. No UI framework.
- **Rationale**: Principle V permits small progressive enhancements. Each is optional, and content stays visible without it.
- **Alternatives considered**: A React or Svelte island (prohibited without amendment).

## 9. Fonts

- **Decision**: Tailwind `@theme` sets `--font-sans` to the system stack (`system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`).
- **Rationale**: No external font requests (FR-020), and the stack covers Cyrillic and German/French diacritics.

## 10. Contact

- **Decision**: A visible email address or profile link on the Contact page. No form backend.
- **Rationale**: Matches the spec assumption and FR-020.

## 11. Hosting and deployment

- **Decision**: Not decided. Deploy `dist/` to any static host once the owner chooses one.

## 12. Verification

- **Decision**: `tsc --noEmit` and `astro build` must pass without warnings. The release gate runs during the build. Manual scenarios follow quickstart.md, plus a build-output scan for external requests.
- **Rationale**: The type checker and the build catch most parity and structure errors, and the site is small enough for a manual checklist.

## 13. Node.js for build

- **Decision**: Node.js LTS is needed on the author's machine to build. The published site needs no Node.js at runtime.

## 14. TypeScript (new)

- **Decision**: `tsconfig.json` extends `astro/tsconfigs/strict`. TypeScript is used for `.ts` files and for frontmatter in `.astro` files.
- **Rationale**: The owner's starter includes `tsconfig.json` and `.ts` files. Astro compiles TypeScript natively, so the browser receives plain JavaScript.
- **Alternatives considered**: Plain JavaScript with `.js` files (possible, but it departs from the owner's starter).

## 15. Bulgarian reservation (new)

- **Decision**: `src/pages/bg/` holds a `.gitkeep` only. `src/i18n/bg.ts` is a `Partial<Dictionary>` stub. Bulgarian slugs are listed in the slug map but no pages are built.
- **Rationale**: A Bulgarian page built now would be reachable by URL with untranslated content, which Principle II forbids. The owner's structure is kept, and Bulgarian is added when it is complete.
- **Alternatives considered**: Building Bulgarian pages now with fallback copy (would publish untranslated pages by URL).
