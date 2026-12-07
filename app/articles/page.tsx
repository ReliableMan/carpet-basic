import type { Metadata } from "next";
import ArticleList from "@/components/ArticleList";
import { getI18n } from "@/lib/lang-server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: `${t.meta.articles} — ${t.meta.brand}` };
}

export default async function Articles() {
  const { t: { articles: t }, data } = await getI18n();
  return (
    <>
      <section className="container page-head">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1 className="h1 line-mask"><span>{t.title}</span></h1>
        <p className="lead">{t.lead}</p>
      </section>
      <section className="container" style={{ paddingBottom: 96 }}>
        <ArticleList articles={data.ARTICLES} />
      </section>
    </>
  );
}
