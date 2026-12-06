import type { Metadata } from "next";
import ArticleList from "@/components/ArticleList";

export const metadata: Metadata = { title: "Статьи — [НАЗВАНИЕ]" };

export default function Articles() {
  return (
    <>
      <section className="container page-head">
        <span className="eyebrow">Статьи</span>
        <h1 className="h1 line-mask"><span>Полезное для оптовиков</span></h1>
        <p className="lead">Доставка, документы, ассортимент — коротко и по делу.</p>
      </section>
      <section className="container" style={{ paddingBottom: 96 }}>
        <ArticleList />
      </section>
    </>
  );
}
