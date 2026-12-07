"use client";

import { useState } from "react";
import { useI18n } from "./LangProvider";

// В рабочей версии сюда вставляется видео фабрики: VK Видео, Rutube или файл .mp4.
export default function VideoBlock() {
  const { t: { video: t } } = useI18n();
  const [clicked, setClicked] = useState(false);
  return (
    <div className="video reveal">
      <img src="/img/about-3.webp" alt="" loading="lazy" />
      <button type="button" className="play" onClick={() => setClicked(true)} aria-label={t.aria}>
        <i>
          <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#fff" /></svg>
        </i>
        {t.label}
      </button>
      {clicked && <div className="note" role="status">{t.note}</div>}
    </div>
  );
}
