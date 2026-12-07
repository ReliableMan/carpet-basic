"use client";

import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/lib/data";
import { useI18n } from "./LangProvider";

export default function ArticleList({ articles }: { articles: Article[] }) {
  const { t: { articles: t } } = useI18n();
  const cats = Array.from(new Set(articles.map((a) => a.cat)));
  // null — «Все»; категория хранится как индекс, чтобы фильтр переживал смену языка
  const [catIdx, setCatIdx] = useState<number | null>(null);
  const cat = catIdx === null ? null : cats[catIdx];
  const list = cat ? articles.filter((a) => a.cat === cat) : articles;
  const [first, ...rest] = list;

  const tabs: { idx: number | null; label: string }[] = [{ idx: null, label: t.all }, ...cats.map((c, i) => ({ idx: i, label: c }))];

  return (
    <>
      <div className="pills" role="tablist" aria-label={t.rubrics} style={{ marginBottom: 32 }}>
        {tabs.map((tab) => (
          <button
            key={tab.idx ?? "all"}
            type="button"
            role="tab"
            aria-selected={tab.idx === catIdx}
            className={"pill" + (tab.idx === catIdx ? " on" : "")}
            onClick={() => setCatIdx(tab.idx)}
          >
            {tab.label}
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
            <span className="art-meta">{first.date} · {first.minutes} {t.min}</span>
          </div>
        </Link>
      )}

      <div className="grid-cards" style={{ marginTop: 40 }}>
        {rest.map((a) => (
          <Link key={a.slug} href={`/articles/${a.slug}`} className="card">
            <div className="ph art-cover" style={{ aspectRatio: "16 / 10" }}><img src={a.cover} alt="" loading="lazy" /></div>
            <span className="art-cat">{a.cat}</span>
            <span className="t">{a.title}</span>
            <span className="s">{a.date} · {a.minutes} {t.min}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
