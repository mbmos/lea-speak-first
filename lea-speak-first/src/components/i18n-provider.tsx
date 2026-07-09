'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Lang, t as translate, DictKey } from '@/lib/i18n';

type I18nCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: DictKey) => string;
};

const Ctx = createContext<I18nCtx | null>(null);

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'fr';
  const saved = localStorage.getItem('lea-lang');
  return saved === 'en' ? 'en' : 'fr';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== 'undefined') localStorage.setItem('lea-lang', l);
  };

  const toggle = () => setLang(lang === 'fr' ? 'en' : 'fr');

  const t = (key: DictKey) => translate(key, lang);

  return (
    <Ctx.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
