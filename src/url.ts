import type { Lang } from './i18n';

// GitHub Pages serves the site under /alpericoz/, so internal links need that prefix. Turkish pages live under tr/.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string, lang: Lang = 'en') => `${base}/${lang === 'tr' ? 'tr/' : ''}${path.replace(/^\//, '')}`;

/** The same page in the other language. */
export const otherLanguage = (pathname: string, lang: Lang) => {
  const path = pathname.slice(base.length).replace(/^\//, '');
  return lang === 'tr' ? url(path.replace(/^tr\//, '')) : url(path, 'tr');
};
