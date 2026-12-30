export type Lang = 'en' | 'tr';

/** 78.5 -> "78.5%" in English, "%78,5" in Turkish. */
export const percent = (value: number | string, lang: Lang) => (lang === 'tr' ? `%${String(value).replace('.', ',')}` : `${value}%`);
/** The same for percentages inside a longer value, such as "97% → 10%". */
export const localNumbers = (text: string, lang: Lang) => text.replace(/(\d+(?:\.\d+)?)%/g, (_, n: string) => percent(n, lang));
