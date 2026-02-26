'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { I18NText } from '@/app/config/i18n';

export type Lang = 'id' | 'en';

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: I18NText) => string;
};

const LS_KEY = 'biolink-lang';

// Safe default — must match server render, never read browser APIs here
const DEFAULT_LANG: Lang = 'id';

const LangContext = createContext<LangContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (text) => text[DEFAULT_LANG],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Initial value must be stable between server and client first render
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const stored = localStorage.getItem(LS_KEY) as Lang | null;
    if (stored === 'id' || stored === 'en') {
      setLangState(stored);
      return;
    }
    const browserLang = navigator.language ?? '';
    setLangState(browserLang.startsWith('id') ? 'id' : 'en');
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem(LS_KEY, next);
  }, []);

  const t = useCallback((text: I18NText) => text[lang], [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  return useContext(LangContext);
}
