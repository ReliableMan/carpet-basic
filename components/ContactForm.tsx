"use client";

import { useState } from "react";

// Демо: форма проверяет поля, но никуда не отправляет. В рабочей версии — отправка в Telegram/почту/CRM.
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const err: Record<string, string> = {};
    if (!String(f.get("name") || "").trim()) err.name = "Укажите имя";
    const phone = String(f.get("phone") || "").replace(/\D/g, "");
    if (phone.length < 10) err.phone = "Укажите телефон или мессенджер";
    if (!f.get("consent")) err.consent = "Нужно согласие на обработку данных";
    setErrors(err);
    if (Object.keys(err).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="ok-box" role="status">
        <b>Заявка принята</b>
        <span>Менеджер свяжется с вами в течение рабочего дня. (Демо: заявка никуда не отправлена.)</span>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>Имя *</span>
        <input name="name" autoComplete="name" placeholder="Иван" />
        {errors.name && <em className="err">{errors.name}</em>}
      </label>
      <label className="field">
        <span>Телефон / Telegram / WhatsApp *</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="+7 900 000-00-00" />
        {errors.phone && <em className="err">{errors.phone}</em>}
      </label>
      <label className="field">
        <span>Компания</span>
        <input name="company" autoComplete="organization" placeholder="ООО «…»" />
      </label>
      <label className="field">
        <span>Город доставки</span>
        <input name="city" placeholder="Москва" />
      </label>
      <label className="field full">
        <span>Что вас интересует</span>
        <textarea name="msg" rows={4} placeholder="Модели, объём партии, сроки" />
      </label>
      <label className="consent full">
        <input type="checkbox" name="consent" />
        <span>Согласен на обработку персональных данных в соответствии с [политикой конфиденциальности]</span>
      </label>
      {errors.consent && <em className="err full">{errors.consent}</em>}
      <div className="full">
        <button type="submit" className="btn btn-red">Получить оптовый прайс</button>
      </div>
    </form>
  );
}
