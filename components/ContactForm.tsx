"use client";

import { useState } from "react";
import { useI18n } from "./LangProvider";

type ErrKey = "errName" | "errPhone" | "errConsent";

// Демо: форма проверяет поля, но никуда не отправляет. В рабочей версии — отправка в Telegram/почту/CRM.
export default function ContactForm() {
  const { t: { form: t } } = useI18n();
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<"name" | "phone" | "consent", ErrKey>>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const err: typeof errors = {};
    if (!String(f.get("name") || "").trim()) err.name = "errName";
    const phone = String(f.get("phone") || "").replace(/\D/g, "");
    if (phone.length < 10) err.phone = "errPhone";
    if (!f.get("consent")) err.consent = "errConsent";
    setErrors(err);
    if (Object.keys(err).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="ok-box" role="status">
        <b>{t.okTitle}</b>
        <span>{t.okText}</span>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>{t.name}</span>
        <input name="name" autoComplete="name" placeholder={t.namePh} />
        {errors.name && <em className="err">{t[errors.name]}</em>}
      </label>
      <label className="field">
        <span>{t.phone}</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder={t.phonePh} />
        {errors.phone && <em className="err">{t[errors.phone]}</em>}
      </label>
      <label className="field">
        <span>{t.company}</span>
        <input name="company" autoComplete="organization" placeholder={t.companyPh} />
      </label>
      <label className="field">
        <span>{t.city}</span>
        <input name="city" placeholder={t.cityPh} />
      </label>
      <label className="field full">
        <span>{t.msg}</span>
        <textarea name="msg" rows={4} placeholder={t.msgPh} />
      </label>
      <label className="consent full">
        <input type="checkbox" name="consent" />
        <span>{t.consent}</span>
      </label>
      {errors.consent && <em className="err full">{t[errors.consent]}</em>}
      <div className="full">
        <button type="submit" className="btn btn-red">{t.submit}</button>
      </div>
    </form>
  );
}
