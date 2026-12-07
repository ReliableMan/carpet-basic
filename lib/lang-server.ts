import { cookies } from "next/headers";
import { DEFAULT_LANG, DICT, LANG_COOKIE, isLang, type Lang } from "./i18n";
import { getData } from "./data";

/** Текущий язык из cookie (по умолчанию — русский). */
export async function getLang(): Promise<Lang> {
  const v = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(v) ? v : DEFAULT_LANG;
}

/** Язык, словарь интерфейса и данные сайта для серверных компонентов. */
export async function getI18n() {
  const lang = await getLang();
  return { lang, t: DICT[lang], data: getData(lang) };
}
