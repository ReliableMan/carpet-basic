"use client";

import { useState } from "react";

// В рабочей версии сюда вставляется видео фабрики: VK Видео, Rutube или файл .mp4.
export default function VideoBlock() {
  const [clicked, setClicked] = useState(false);
  return (
    <div className="video reveal">
      <img src="/img/about-3.webp" alt="" loading="lazy" />
      <button type="button" className="play" onClick={() => setClicked(true)} aria-label="Смотреть видео с производства">
        <i>
          <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#fff" /></svg>
        </i>
        Видео с производства · [1:40]
      </button>
      {clicked && <div className="note" role="status">Здесь будет видео фабрики — ткацкие станки, склад, упаковка.</div>}
    </div>
  );
}
