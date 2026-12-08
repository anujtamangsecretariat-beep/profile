import translations from '../data/translations.js';

export type Language = 'en' | 'ne';

export const languages = ['en', 'ne'] as const satisfies readonly Language[];
export const defaultLang: Language = 'en';

export function isLanguage(value: string): value is Language {
  return value === 'en' || value === 'ne';
}

export function translate<T = string>(lang: string, key: string): T {
  const dictionary = translations[isLanguage(lang) ? lang : defaultLang];
  const value = key
    .split('.')
    .reduce<unknown>((current, segment) => {
      if (current == null || typeof current !== 'object') return undefined;
      return (current as Record<string, unknown>)[segment];
    }, dictionary as unknown);

  if (value == null) {
    throw new Error(`Missing translation: ${lang}.${key}`);
  }

  return value as T;
}

export function translationsFor<T = string>(key: string): Record<Language, T> {
  return {
    en: translate<T>('en', key),
    ne: translate<T>('ne', key),
  };
}
