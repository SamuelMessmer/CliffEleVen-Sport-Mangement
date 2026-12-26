import "./not-found.css";
import Link from "next/link";
import { localePath, type Locale } from "../i18n";
import { notFoundCode, notFoundDict } from "../i18n/not-found";

/**
 * The 404 page: a quiet stage with the status code cut by the logo's slash.
 * Exported as a normal page per language; scripts/finish-export.mjs renames
 * the files to 404.html, which Cloudflare serves for unknown addresses.
 */
export default function NotFound({ lang }: { lang: Locale }) {
  const t = notFoundDict[lang];

  return (
    <main id="main">
      <section className="nf stage">
        <div className="nf__glow" aria-hidden="true" />

        <div className="nf__code" aria-hidden="true">
          <span className="nf__digits nf__digits--line">{notFoundCode}</span>
          <span className="nf__digits nf__digits--fill">{notFoundCode}</span>
          <span className="nf__slash" />
        </div>

        <div className="nf__floor" aria-hidden="true" />

        <div className="wrap nf__wrap">
          <div className="nf__copy">
            <p className="label">
              <b>{notFoundCode}</b>
              {t.label}
            </p>
            <h1 className="display nf__title">
              <span>{t.title[0]}</span> <em>{t.title[1]}</em>
            </h1>
            <p className="lede nf__text">{t.text}</p>
            <div className="nf__actions">
              <Link className="btn" href={localePath(lang, "/")}>
                {t.home}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link className="btn btn--ghost" href={localePath(lang, "/#kader")}>
                {t.squad}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
