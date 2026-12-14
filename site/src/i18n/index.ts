import en from './en.json';
import hi from './hi.json';

export const languages = { en: 'English', hi: 'हिन्दी' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const enabledLangs: Lang[] = ['en', 'hi'];
export const htmlLang: Record<Lang, string> = { en: 'en-IN', hi: 'hi-IN' };
export const ogLocale: Record<Lang, string> = { en: 'en_IN', hi: 'hi_IN' };

const dictionaries: Record<Lang, Record<string, string>> = { en, hi };

export const getLang = (url: URL): Lang => (url.pathname === '/hi' || url.pathname.startsWith('/hi/') ? 'hi' : 'en');
export const localePath = (lang: Lang, path = '/') => (lang === 'hi' ? `/hi${path}` : path);

// In the browser the page language comes from <html lang>; on the server pass lang explicitly.
const runtimeLang = (): Lang =>
  typeof document !== 'undefined' && document.documentElement.lang.startsWith('hi') ? 'hi' : defaultLang;

export const t = (key: string, lang: Lang = runtimeLang()) =>
  dictionaries[lang]?.[key] ?? dictionaries[defaultLang][key] ?? key;

export const plural = (n: number, lang: Lang = runtimeLang()) =>
  `${n} ${t(n === 1 ? 'calc.item.one' : 'calc.item.other', lang)}`;
