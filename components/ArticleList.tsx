"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ARTICLES } from "@/lib/data";

export default function ArticleList() {
  const cats = useMemo(() => ["Все", ...Array.from(new Set(ARTICLES.map((a) => a.cat)))], []);
  const [cat, setCat] = useState("Все");
  const list = cat === "Все" ? ARTICLES : ARTICLES.filter((a) => a.cat === cat);
  const [first, ...rest] = list;

  return (
    <>
      <div className="pills" role="tablist" aria-label="Рубрики" style={{ marginBottom: 32 }}>
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={c === cat}
            className={"pill" + (c === cat ? " on" : "")}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {first && (
        <Link href={`/articles/${first.slug}`} className="art-feature">
          <div className="art-cover"><img src={first.cover} alt="" /></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, justifyContent: "center" }}>
            <span className="art-cat">{first.cat}</span>
            <h2 className="h2">{first.title}</h2>
            <p className="lead">{first.excerpt}</p>
            <span className="art-meta">{first.date} · {first.minutes} мин</span>
          </div>
        </Link>
      )}

      <div className="grid-cards" style={{ marginTop: 40 }}>
        {rest.map((a) => (
          <Link key={a.slug} href={`/articles/${a.slug}`} className="card">
            <div className="ph art-cover" style={{ aspectRatio: "16 / 10" }}><img src={a.cover} alt="" loading="lazy" /></div>
            <span className="art-cat">{a.cat}</span>
            <span className="t">{a.title}</span>
            <span className="s">{a.date} · {a.minutes} мин</span>
          </Link>
        ))}
      </div>
    </>
  );
}
