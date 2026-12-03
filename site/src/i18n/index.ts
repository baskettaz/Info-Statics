// Language registry: released languages, the slug map (contracts/site-routes.md v2.2), URL helper, and the
// fallback merge that lets a language fall back to English with a visible notice (plan.md Decision 7).
import { en, type Dictionary, type PageName } from './en';
import { de } from './de';
import { bg } from './bg';

export type Lang = 'en' | 'de' | 'bg';

/** Languages published by the build. Bulgarian is reserved and not listed here. */
export const releasedLanguages = ['en', 'de'] as const satisfies readonly Lang[];

/** Pages published by the build. Publications is suspended (contracts/site-routes.md v2.2). */
export const pageNames = [
  'index',
  'about',
  'services',
  'projects',
  'contact',
] as const satisfies readonly PageName[];

/** Localized folder name for each page in each language (Page.slug in data-model.md). */
export const slugs: Record<Lang, Record<PageName, string>> = {
  en: {
    index: 'index',
    about: 'about',
    services: 'services',
    projects: 'projects',
    contact: 'contact',
  },
  de: {
    index: 'index',
    about: 'ueber-uns',
    services: 'dienstleistungen',
    projects: 'projekte',
    contact: 'kontakt',
  },
  bg: {
    index: 'index',
    about: 'za-nas',
    services: 'uslugi',
    projects: 'proekti',
    contact: 'kontakt',
  },
};

/** Public URL of a page, e.g. /de/ueber-uns/ (directory format; the home page is /de/). */
export function pageHref(lang: Lang, name: PageName): string {
  const slug = slugs[lang][name];
  return slug === 'index' ? `/${lang}/` : `/${lang}/${slug}/`;
}

const dictionaries: Record<Lang, Partial<Dictionary>> = { en, de, bg };

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Merges a language over the English base. Keys missing from the language are recorded as fallbacks. */
function merge(base: unknown, over: unknown, path: string, fallbacks: string[]): unknown {
  if (isPlainObject(base)) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(base)) {
      const overValue = isPlainObject(over) ? over[key] : undefined;
      out[key] = merge(base[key], overValue, path ? `${path}.${key}` : key, fallbacks);
    }
    return out;
  }
  if (over === undefined) {
    fallbacks.push(path);
    return base;
  }
  return over;
}

/** Returns the dictionary for a language, and the keys that fell back to English. */
export function resolve(lang: Lang): { dict: Dictionary; fallbackKeys: string[] } {
  const fallbackKeys: string[] = [];
  const dict = merge(en, dictionaries[lang], '', fallbackKeys) as Dictionary;
  dict.lang = lang;
  return { dict, fallbackKeys: fallbackKeys.filter((key) => key !== 'lang') };
}
