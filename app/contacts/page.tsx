import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { getI18n } from "@/lib/lang-server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: `${t.meta.contacts} — ${t.meta.brand}` };
}

export default async function Contacts() {
  const { t: { contacts: t }, data } = await getI18n();
  return (
    <>
      <section className="container page-head">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1 className="h1 line-mask"><span>{t.title}</span></h1>
        <p className="lead">{t.lead}</p>
      </section>

      <section className="container contact-cards">
        <div className="ccard reveal">
          <span className="eyebrow">{t.factory}</span>
          <b>{t.factoryAddr}</b>
          <span>{t.china}</span>
        </div>
        <div className="ccard reveal">
          <span className="eyebrow">{t.rep}</span>
          <b>[+7 000 000-00-00]</b>
          <span>[sales@factory.ru]</span>
        </div>
        <div className="ccard reveal">
          <span className="eyebrow">{t.messengers}</span>
          <div className="pills">
            <a className="pill" href="#">Telegram</a>
            <a className="pill" href="#">WhatsApp</a>
            <a className="pill" href="#">WeChat</a>
          </div>
        </div>
        <div className="ccard reveal">
          <span className="eyebrow">{t.schedule}</span>
          <b>{t.days}</b>
          <span>{t.hours}</span>
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 48 }}>
        <div className="map reveal">
          <iframe
            src="https://yandex.ru/map-widget/v1/?ll=37.6176%2C55.7558&z=10"
            title={t.mapTitle}
            loading="lazy"
            allowFullScreen
          />
        </div>
        <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 10 }}>
          {t.mapNote}
        </p>
      </section>

      <section className="bg-sand">
        <div className="container section">
          <div className="head-row reveal">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span className="eyebrow">{t.docsEyebrow}</span>
              <h2 className="h2">{t.docsTitle}</h2>
            </div>
            <p style={{ margin: 0, color: "var(--muted)", maxWidth: 380 }}>{t.docsNote}</p>
          </div>
          <div className="docs">
            {data.DOCS.map((d, i) => (
              <a key={i} href="#" className="doc reveal" aria-label={`${d.name} (${t.sample})`}>
                <div className="sheet" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                <b>{d.name}</b>
                <span>{d.meta}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="form" className="container section" style={{ scrollMarginTop: 90 }}>
        <div className="two-col" style={{ alignItems: "start" }}>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="eyebrow">{t.formEyebrow}</span>
            <h2 className="h2">{t.formTitle}</h2>
            <p className="lead">{t.formLead}</p>
          </div>
          <div className="reveal">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
