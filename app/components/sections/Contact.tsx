"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { localePath, type Dict, type Locale } from "../../i18n";

type Status = { state: "idle" | "pending" | "ok" | "error"; text: string };

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export default function Contact({ lang, t }: { lang: Locale; t: Dict["contact"] }) {
  const [status, setStatus] = useState<Status>({ state: "idle", text: "" });
  const pending = status.state === "pending";

  // Same flow as before: the notification to the team has to succeed, the
  // confirmation to the sender is best effort. Fields are unchanged; the page language is sent along.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) || "").trim();
    const payload = {
      firstname: value("firstname"),
      lastname: value("lastname"),
      email: value("email"),
      telephoneNumber: value("telephoneNumber"),
      message: value("message"),
      // Tells the mail routes which language to answer in.
      lang,
    };
    const post = (url: string) =>
      fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });

    setStatus({ state: "pending", text: "" });
    try {
      const adminRes = await post("/api/emails/toadmin");
      if (!adminRes.ok) throw new Error("admin mail failed");
      post("/api/emails").catch(() => {});
      form.reset();
      setStatus({ state: "ok", text: t.ok.replace("{name}", payload.firstname) });
    } catch {
      setStatus({ state: "error", text: t.error });
    }
  };

  return (
    <section className="section contact" id="kontakt" aria-labelledby="kontakt-title">
      <div className="wrap">
        <p className="head__top label" data-reveal="">
          <span><b>05</b>{t.eyebrow}</span>
        </p>
        <div className="contact__grid">
          <div className="contact__intro">
            <h2 className="display h2" id="kontakt-title" data-reveal="">
              {t.title} <em>{t.titleEm}</em>
            </h2>
            <p className="lede" data-reveal="">{t.lede}</p>
            <ul className="contact__points" data-reveal="">
              {t.points.map((point) => (
                <li key={point}>
                  <Check />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <form className="form" onSubmit={onSubmit} data-reveal="">
            <div className="form__row">
              <div className="field">
                <label className="label" htmlFor="firstname">{t.firstname}</label>
                <input id="firstname" name="firstname" type="text" autoComplete="given-name" placeholder={t.firstnamePh} required minLength={2} maxLength={40} />
              </div>
              <div className="field">
                <label className="label" htmlFor="lastname">{t.lastname}</label>
                <input id="lastname" name="lastname" type="text" autoComplete="family-name" placeholder={t.lastnamePh} required minLength={2} maxLength={40} />
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label className="label" htmlFor="email">{t.email}</label>
                <input id="email" name="email" type="email" autoComplete="email" placeholder={t.emailPh} required maxLength={120} />
              </div>
              <div className="field">
                <label className="label" htmlFor="telephoneNumber">
                  {t.phone} <small>{t.optional}</small>
                </label>
                <input id="telephoneNumber" name="telephoneNumber" type="tel" autoComplete="tel" placeholder={t.phonePh} maxLength={20} />
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="message">{t.message}</label>
              <textarea id="message" name="message" placeholder={t.messagePh} maxLength={1000} rows={4} />
            </div>
            <button className="btn" type="submit" disabled={pending}>
              {pending ? t.sending : t.submit}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <p className="form__status" role="status" aria-live="polite" data-state={status.state}>
              {status.text}
            </p>
            <p className="form__legal">
              {t.legal} <Link href={localePath(lang, "/datenschutz")}>{t.legalLink}</Link>.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
