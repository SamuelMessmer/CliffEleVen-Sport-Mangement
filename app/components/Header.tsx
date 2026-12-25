"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CxiMark from "./CxiMark";
import { localePath, type Dict, type Locale } from "../i18n";

const ITEMS = [
  ["services", "/#leistungen"],
  ["squad", "/#kader"],
  ["process", "/#ablauf"],
  ["about", "/#about"],
] as const;

// `inert` is missing from the React 18 type definitions.
const inertProps = (on: boolean) => ({ inert: on } as object);

export default function Header({ lang, t }: { lang: Locale; t: Dict["nav"] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname() || "/";

  // The same page in the other language.
  const other: Locale = lang === "de" ? "en" : "de";
  const bare = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const otherHref = localePath(other, bare);

  // Tells the stylesheet what lies under the header: a dark stage (hero,
  // stats, squad) or the page, and whether the hero is still pinned.
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 12);
      const line = 36;
      let stage = false;
      document.querySelectorAll<HTMLElement>("main .stage").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) stage = true;
      });
      root.dataset.header = stage ? "stage" : "page";
      const hero = document.querySelector<HTMLElement>(".hero");
      root.toggleAttribute("data-hero-pinned", !!hero && hero.getBoundingClientRect().bottom >= window.innerHeight - 1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      delete root.dataset.header;
      root.removeAttribute("data-hero-pinned");
    };
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("no-scroll", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      // Keep focus inside toggle + menu while the overlay is open.
      const nodes = [toggleRef.current, ...(menuRef.current?.querySelectorAll<HTMLElement>("a, button") ?? [])].filter(
        Boolean
      ) as HTMLElement[];
      const first = nodes[0];
      const lastNode = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastNode.focus();
      } else if (!e.shiftKey && document.activeElement === lastNode) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  useEffect(() => () => document.documentElement.classList.remove("no-scroll"), []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice just does not persist */
    }
  };

  const themeButton = (
    <button className="pill" type="button" onClick={toggleTheme} aria-label={`${t.toLight} / ${t.toDark}`}>
      <svg className="pill__sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="pill__moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );

  // A plain link on purpose: the other language is a different root layout,
  // and a client-side switch would rebuild <html> without the theme and
  // motion flags that the inline script sets before paint.
  const langLink = (
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a className="pill label" href={otherHref} hrefLang={other} aria-label={t.switchTo}>
      {other.toUpperCase()}
    </a>
  );

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " menu-open" : ""}`}>
        <div className="site-header__bar">
          <Link className="logo" href={localePath(lang, "/")} aria-label={t.home} onClick={() => setOpen(false)}>
            <CxiMark />
          </Link>

          <nav className="nav label" aria-label={t.main}>
            {ITEMS.map(([key, href]) => (
              <Link key={key} href={localePath(lang, href)}>
                {t[key]}
              </Link>
            ))}
          </nav>

          <div className="tools">
            <div className="tools__extra">
              {langLink}
              {themeButton}
            </div>
            <Link className="btn btn--small" href={localePath(lang, "/#kontakt")} onClick={() => setOpen(false)}>
              {t.contact}
            </Link>
            <button
              ref={toggleRef}
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.menuClose : t.menuOpen}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div ref={menuRef} id="site-menu" className={`menu stage${open ? " is-open" : ""}`} {...inertProps(!open)}>
        <nav aria-label={t.main}>
          <ul className="menu__list">
            {ITEMS.map(([key, href], i) => (
              <li key={key}>
                <Link href={localePath(lang, href)} onClick={() => setOpen(false)}>
                  <span className="label">0{i + 1}</span>
                  {t[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__foot">
          <Link className="btn" href={localePath(lang, "/#kontakt")} onClick={() => setOpen(false)}>
            {t.contact}
          </Link>
          {langLink}
          {themeButton}
        </div>
      </div>
    </>
  );
}
