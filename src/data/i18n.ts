export const langs = ['en', 'ko'] as const;
export type Lang = (typeof langs)[number];

/** One piece of copy in both languages. Every visible string on the site and in the resume is one of these. */
export type Text = { en: string; ko: string };

export const pick = (text: Text, lang: Lang) => text[lang];

export const other = (lang: Lang): Lang => (lang === 'en' ? 'ko' : 'en');

/** Site path for a language: '' -> '/' or '/ko/', 'projects/replica' -> '/projects/replica/' or '/ko/projects/replica/'. */
export const pathFor = (lang: Lang, path = '') => {
  const prefix = lang === 'en' ? '/' : '/ko/';
  return path ? `${prefix}${path.replace(/^\/|\/$/g, '')}/` : prefix;
};
