import Link from "next/link";
import { RUGS, STATS } from "@/lib/data";
import VideoBlock from "@/components/VideoBlock";

export default function Home() {
  return (
    <>
      <section className="b-hero" aria-label="Первый экран">
        <img src="/img/hero.webp" alt="Ковёр в гостиной" width={1376} height={768} fetchPriority="high" />
        <div className="shade" />
        <div className="container inner">
          <div className="text">
            <span className="kicker">Производитель из Китая · с [2008] года</span>
            <h1>
              <span className="line-mask"><span>Ковры оптом</span></span>
              <span className="line-mask"><span>напрямую</span></span>
              <span className="line-mask"><span>с фабрики</span></span>
            </h1>
            <p>Шегги, безворсовые, детские ковры и дорожки для оптовиков и селлеров маркетплейсов. Сертификаты ЕАС, доставка до склада в России.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/contacts#form" className="btn btn-red">Получить оптовый прайс</Link>
              <a href="#video" className="btn btn-outline-light">Смотреть производство</a>
            </div>
            <div className="trust">
              <span>✓ Сертификаты ЕАС</span><span>✓ Под ваш бренд</span><span>✓ От [50] шт на модель</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="container stats">
          {STATS.map((s) => (
            <div key={s.label} className="stat">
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
          <span className="eyebrow">О фабрике</span>
          <h2 className="h2">Собственное производство полного цикла</h2>
          <p className="lead">
            Фабрика [НАЗВАНИЕ] производит ковры с [2008] года: от окрашивания пряжи до упаковки. [Краткая история,
            мощности, контроль качества, опыт работы с российскими оптовиками.]
          </p>
          <div className="checks">
            <span>Сертификаты ЕАС и декларации</span>
            <span>Производство под ваш бренд (OEM)</span>
            <span>Доставка до склада в России</span>
            <span>Менеджер отвечает на русском</span>
          </div>
        </div>
        <div className="about-grid reveal" style={{ height: 460 }}>
          <img className="big" src="/img/about-1.webp" alt="Ковёр в спальне" loading="lazy" />
          <img src="/img/about-2.webp" alt="Ковёр в детской" loading="lazy" />
          <img src="/img/about-3.webp" alt="Ковёр в гостиной" loading="lazy" />
        </div>
      </section>

      <section className="bg-sand">
        <div className="container section">
          <div className="head-row reveal">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span className="eyebrow">Продукция</span>
              <h2 className="h2">Что мы производим</h2>
            </div>
            <Link href="/contacts#form" style={{ fontWeight: 600 }}>Запросить полный каталог →</Link>
          </div>
          <div className="grid-cards rug-grid">
            {RUGS.map((r) => (
              <Link key={r.slug} href="/contacts#form" className="card reveal">
                <div className="ph" style={{ aspectRatio: "350 / 483" }}>
                  <img src={`/rugs/${r.slug}.webp`} alt={`Ковёр ${r.name}`} width={350} height={483} loading="lazy" />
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
            <span className="eyebrow">Видео</span>
            <h2 className="h2">Экскурсия по производству</h2>
          </div>
        </div>
        <VideoBlock />
      </section>

      <section className="container" style={{ paddingBottom: 96 }}>
        <div className="cta-band reveal">
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
            <h2 className="h2">Получите оптовый прайс за 1 рабочий день</h2>
            <p style={{ margin: 0, fontSize: 17, color: "#c9c3ba" }}>Оставьте контакты — менеджер ответит на русском языке.</p>
          </div>
          <Link href="/contacts#form" className="btn btn-red">Запросить прайс</Link>
        </div>
      </section>
    </>
  );
}
