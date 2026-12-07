"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LANG, DICT, type Lang } from "@/lib/i18n";
import { getData } from "@/lib/data";

const LangContext = createContext<Lang>(DEFAULT_LANG);

export default function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Язык, словарь интерфейса и данные сайта для клиентских компонентов. */
export function useI18n() {
  const lang = useContext(LangContext);
  return { lang, t: DICT[lang], data: getData(lang) };
}
