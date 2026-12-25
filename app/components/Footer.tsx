import Link from "next/link";
import CxiMark from "./CxiMark";
import { localePath, type Dict, type Locale } from "../i18n";

export default function Footer({ lang, t, home }: { lang: Locale; t: Dict["footer"]; home: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="site-footer__big" aria-hidden="true">
          {t.big[0]} <span>{t.big[1]}</span>
        </p>
        <div className="site-footer__row label">
          <Link className="logo" href={localePath(lang, "/")} aria-label={home}>
            <CxiMark />
          </Link>
          <nav aria-label={t.legalNav}>
            <Link href={localePath(lang, "/#kontakt")}>{t.contact}</Link>
            <Link href={localePath(lang, "/impressum")}>{t.imprint}</Link>
            <Link href={localePath(lang, "/datenschutz")}>{t.privacy}</Link>
          </nav>
          <p>
            © {new Date().getFullYear()} {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
