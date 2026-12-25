import "./not-found.css";
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { localePath, locales } from "../i18n";
import { notFoundCode, notFoundDict, notFoundMetadata } from "../i18n/not-found";

// Next resolves the metadata of a not-found file with the params of its
// segment, so the title can follow the language. The component itself gets
// no props at all (see below).
export async function generateMetadata({ params }: { params?: Promise<{ lang?: string }> }): Promise<Metadata> {
  return notFoundMetadata((await params)?.lang);
}

// Next answers a notFound() with an empty HTML shell and builds the document
// in the browser. Inline scripts are not executed that way, so the layout's
// theme script never runs here: a stored light theme would be ignored and the
// motion flag would be missing after a click through to the home page. This
// repeats its two steps; next/script does run it.
const restoreTheme = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.motion="on"`;

/**
 * The 404 page: a quiet stage with the status code cut by the logo's slash.
 *
 * A not-found file receives neither params nor the URL. The copy is therefore
 * rendered once per language and not-found.css shows the block that matches
 * <html lang>, which the layout sets. That keeps the page a server component
 * (no client JavaScript of its own, no flash of the wrong language).
 */
export default function NotFound() {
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
          {locales.map((locale) => {
            const t = notFoundDict[locale];
            return (
              <div key={locale} className="nf__copy" data-lang={locale} lang={locale}>
                <p className="label">
                  <b>{notFoundCode}</b>
                  {t.label}
                </p>
                <h1 className="display nf__title">
                  <span>{t.title[0]}</span> <em>{t.title[1]}</em>
                </h1>
                <p className="lede nf__text">{t.text}</p>
                <div className="nf__actions">
                  <Link className="btn" href={localePath(locale, "/")}>
                    {t.home}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  <Link className="btn btn--ghost" href={localePath(locale, "/#kader")}>
                    {t.squad}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <Script id="not-found-theme">{restoreTheme}</Script>
    </main>
  );
}
