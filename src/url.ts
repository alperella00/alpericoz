// GitHub Pages serves the site under /alpericoz/, so internal links need that prefix.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;
