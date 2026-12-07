"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { LANGS, LANG_COOKIE, LANG_LABELS, type Lang } from "@/lib/i18n";
import { useI18n } from "./LangProvider";

export default function LangSwitch() {
  const { lang, t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function choose(next: Lang) {
    if (next === lang) return;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  }

  return (
    <div className="lang-switch" role="group" aria-label={t.header.langSwitch} aria-busy={pending}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          className={l === lang ? "on" : undefined}
          aria-pressed={l === lang}
          onClick={() => choose(l)}
        >
          {LANG_LABELS[l]}
        </button>
      ))}
    </div>
  );
}
