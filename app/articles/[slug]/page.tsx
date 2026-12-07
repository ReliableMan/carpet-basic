import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getData } from "@/lib/data";
import { getI18n } from "@/lib/lang-server";

export function generateStaticParams() {
  return getData("ru").ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { t, data } = await getI18n();
  const a = data.ARTICLES.find((x) => x.slug === slug);
  return { title: a ? `${a.title} — ${t.meta.brand}` : t.meta.article };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { t: { articles: t }, data } = await getI18n();
  const a = data.ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  const more = data.ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <article className="container article">
        <Link href="/articles" className="art-back">{t.back}</Link>
        <span className="art-cat">{a.cat}</span>
        <h1 className="h1 line-mask"><span>{a.title}</span></h1>
        <span className="art-meta">{a.date} · {a.minutes} {t.minRead}</span>
        <div className="art-cover big reveal"><img src={a.cover} alt="" /></div>
        <p className="lead">{a.excerpt}</p>
        {a.body.map((b, i) => (
          <div key={i} className="reveal">
            {b.h && <h2>{b.h}</h2>}
            <p>{b.p}</p>
          </div>
        ))}
        <div className="cta-band reveal" style={{ marginTop: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <b style={{ fontFamily: "var(--font-head)", fontSize: 22 }}>{t.ctaTitle}</b>
            <span style={{ color: "#c9c3ba" }}>{t.ctaText}</span>
          </div>
          <Link href="/contacts#form" className="btn btn-red">{t.ctaBtn}</Link>
        </div>
      </article>

      <section className="bg-sand">
        <div className="container section">
          <h2 className="h2" style={{ marginBottom: 28 }}>{t.more}</h2>
          <div className="grid-cards">
            {more.map((m) => (
              <Link key={m.slug} href={`/articles/${m.slug}`} className="card reveal">
                <div className="ph art-cover" style={{ aspectRatio: "16 / 10" }}><img src={m.cover} alt="" loading="lazy" /></div>
                <span className="art-cat">{m.cat}</span>
                <span className="t">{m.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
