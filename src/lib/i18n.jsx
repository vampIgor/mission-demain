import { createContext, useContext, useMemo } from 'react';
import { DEFAULT_LANG, isLang, langLocale, translate } from './lang.js';

const I18nContext = createContext(null);

const FALLBACK = {
  lang: DEFAULT_LANG,
  locale: langLocale(DEFAULT_LANG),
  t: (key, vars) => translate(DEFAULT_LANG, key, vars),
  formatDate: (date, options) => date.toLocaleDateString(langLocale(DEFAULT_LANG), options),
  formatNumber: (value, options) => value.toLocaleString(langLocale(DEFAULT_LANG), options),
};

export function I18nProvider({ lang, children }) {
  const value = useMemo(() => {
    const id = isLang(lang) ? lang : DEFAULT_LANG;
    return {
      lang: id,
      locale: langLocale(id),
      t: (key, vars) => translate(id, key, vars),
      formatDate: (date, options) => {
        try {
          return new Intl.DateTimeFormat(langLocale(id), options).format(date);
        } catch {
          return date.toLocaleDateString();
        }
      },
      formatNumber: (value, options) => {
        try {
          return new Intl.NumberFormat(langLocale(id), options).format(value);
        } catch {
          return String(value);
        }
      },
    };
  }, [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext) || FALLBACK;
}

export function useT() {
  return useI18n().t;
}
