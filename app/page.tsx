import Link from "next/link";
import VideoBlock from "@/components/VideoBlock";
import { getI18n } from "@/lib/lang-server";

export default async function Home() {
  const { t: { home: t }, data } = await getI18n();
  return (
    <>
      <section className="b-hero" aria-label={t.heroLabel}>
        <img src="/img/hero.webp" alt={t.heroAlt} width={1376} height={768} fetchPriority="high" />
        <div className="shade" />
        <div className="container inner">
          <div className="text">
            <span className="kicker">{t.kicker}</span>
            <h1>
              {t.h1.map((line, i) => (
                <span key={i} className="line-mask"><span>{line}</span></span>
              ))}
            </h1>
            <p>{t.heroText}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/contacts#form" className="btn btn-red">{t.getPrice}</Link>
              <a href="#video" className="btn btn-outline-light">{t.watch}</a>
            </div>
            <div className="trust">
              {t.trust.map((s, i) => <span key={i}>{s}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="container stats">
          {data.STATS.map((s, i) => (
            <div key={i} className="stat">
              <b>
                {s.prefix}
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container section two-col" style={{ alignItems: "center" }}>
        <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span className="eyebrow">{t.aboutEyebrow}</span>
          <h2 className="h2">{t.aboutTitle}</h2>
          <p className="lead">{t.aboutText}</p>
          <div className="checks">
            {t.checks.map((c, i) => <span key={i}>{c}</span>)}
          </div>
        </div>
        <div className="about-grid reveal" style={{ height: 460 }}>
          <img className="big" src="/img/about-1.webp" alt={t.aboutAlts[0]} loading="lazy" />
          <img src="/img/about-2.webp" alt={t.aboutAlts[1]} loading="lazy" />
          <img src="/img/about-3.webp" alt={t.aboutAlts[2]} loading="lazy" />
        </div>
      </section>

      <section className="bg-sand">
        <div className="container section">
          <div className="head-row reveal">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span className="eyebrow">{t.productsEyebrow}</span>
              <h2 className="h2">{t.productsTitle}</h2>
            </div>
            <Link href="/contacts#form" style={{ fontWeight: 600 }}>{t.catalog}</Link>
          </div>
          <div className="grid-cards rug-grid">
            {data.RUGS.map((r) => (
              <Link key={r.slug} href="/contacts#form" className="card reveal">
                <div className="ph" style={{ aspectRatio: "350 / 483" }}>
                  <img src={`/rugs/${r.slug}.webp`} alt={`${t.rugAlt} ${r.name}`} width={350} height={483} loading="lazy" />
                </div>
                <span className="t">{r.name}</span>
                <span className="s">{r.type} · {r.note}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="video" className="container section">
        <div className="head-row reveal">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="eyebrow">{t.videoEyebrow}</span>
            <h2 className="h2">{t.videoTitle}</h2>
          </div>
        </div>
        <VideoBlock />
      </section>

      <section className="container" style={{ paddingBottom: 96 }}>
        <div className="cta-band reveal">
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
            <h2 className="h2">{t.ctaTitle}</h2>
            <p style={{ margin: 0, fontSize: 17, color: "#c9c3ba" }}>{t.ctaText}</p>
          </div>
          <Link href="/contacts#form" className="btn btn-red">{t.ctaBtn}</Link>
        </div>
      </section>
    </>
  );
}
