import type { Metadata } from "next";
import { DOCS } from "@/lib/data";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Контакты — [НАЗВАНИЕ]" };

export default function Contacts() {
  return (
    <>
      <section className="container page-head">
        <span className="eyebrow">Контакты</span>
        <h1 className="h1 line-mask"><span>Свяжитесь с нами</span></h1>
        <p className="lead">Менеджер отвечает на русском языке в рабочее время по Москве.</p>
      </section>

      <section className="container contact-cards">
        <div className="ccard reveal">
          <span className="eyebrow">Фабрика</span>
          <b>[Провинция Хэбэй, г. …, ул. …]</b>
          <span>Китай</span>
        </div>
        <div className="ccard reveal">
          <span className="eyebrow">Представитель в России</span>
          <b>[+7 000 000-00-00]</b>
          <span>[sales@factory.ru]</span>
        </div>
        <div className="ccard reveal">
          <span className="eyebrow">Мессенджеры</span>
          <div className="pills">
            <a className="pill" href="#">Telegram</a>
            <a className="pill" href="#">WhatsApp</a>
            <a className="pill" href="#">WeChat</a>
          </div>
        </div>
        <div className="ccard reveal">
          <span className="eyebrow">График</span>
          <b>Пн–Пт</b>
          <span>04:00–13:00 МСК</span>
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 48 }}>
        <div className="map reveal">
          <iframe
            src="https://yandex.ru/map-widget/v1/?ll=37.6176%2C55.7558&z=10"
            title="Карта: склад и шоурум"
            loading="lazy"
            allowFullScreen
          />
        </div>
        <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 10 }}>
          На карте — [склад / шоурум в Москве]. Координаты в демо условные.
        </p>
      </section>

      <section className="bg-sand">
        <div className="container section">
          <div className="head-row reveal">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span className="eyebrow">Документы</span>
              <h2 className="h2">Образцы документов</h2>
            </div>
            <p style={{ margin: 0, color: "var(--muted)", maxWidth: 380 }}>Полные копии передаём после запроса — по моделям из вашего заказа.</p>
          </div>
          <div className="docs">
            {DOCS.map((d) => (
              <a key={d.name} href="#" className="doc reveal" aria-label={`${d.name} (образец)`}>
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
            <span className="eyebrow">Заявка</span>
            <h2 className="h2">Получить оптовый прайс</h2>
            <p className="lead">Пришлём прайс и каталог коллекций в течение рабочего дня. Можно сразу указать модели и объём.</p>
          </div>
          <div className="reveal">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
