"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dict, Locale } from "../../i18n";
import type { Player } from "../../data/players";
import "./squad.css";

type Props = {
  lang: Locale;
  t: Dict["squad"];
  positions: Dict["positions"];
  players: Player[];
};

const pad = (n: number) => String(n).padStart(2, "0");

// Three looks: cut-out player, full photo, or typographic (no photo yet).
const kind = (p: Player) => (!p.image ? "card--type" : p.image.cutout ? "card--cutout" : "card--photo");

function CardFace({ player, index, positions, sheet }: { player: Player; index: number; positions: Dict["positions"]; sheet?: boolean }) {
  const pos = player.position ? positions[player.position] : null;
  return (
    <>
      {pos ? <span className="card__glyph" aria-hidden="true">{pos.short}</span> : null}
      {player.image ? (
        <Image
          className={`card__img${player.image.cutout ? "" : " card__img--photo"}`}
          src={player.image.src}
          alt=""
          width={player.image.width}
          height={player.image.height}
          sizes={sheet ? "(max-width: 767px) 62vw, 380px" : "(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 300px"}
          loading={sheet ? "eager" : "lazy"}
          style={player.image.focus ? { objectPosition: player.image.focus } : undefined}
        />
      ) : null}
      <span className="card__duo" aria-hidden="true" />
      <span className="card__tint" aria-hidden="true" />
      <span className="card__idx label" aria-hidden="true">{pad(index + 1)}</span>
      <span className="card__info">
        <span className="card__first label">{player.first}</span>
        <span className="card__last">{player.last}</span>
      </span>
    </>
  );
}

export default function Squad({ lang, t, positions, players }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const count = players.length;

  const step = useCallback((dir: number) => setActive((i) => (i === null ? i : (i + dir + count) % count)), [count]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    document.documentElement.classList.toggle("no-scroll", active !== null);
    return () => document.documentElement.classList.remove("no-scroll");
  }, [active]);

  const close = () => dialogRef.current?.close();
  const onClosed = () => {
    setActive(null);
    openerRef.current?.focus();
  };

  // Tilt towards the pointer: only with a mouse and when motion is welcome.
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || document.documentElement.dataset.motion !== "on") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const onLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  const player = active === null ? null : players[active];
  const club = (p: Player) => p.club ?? t.retired;

  return (
    <section className="squad stage" id="kader" aria-labelledby="kader-title">
      <div className="wrap">
        <header className="head">
          <p className="head__top label" data-reveal="">
            <span><b>02</b>{t.eyebrow}</span>
          </p>
          <div className="head__row">
            <h2 className="display h2" id="kader-title" data-reveal="">
              {t.title} <em>{t.titleEm}</em>
            </h2>
            <p className="lede" data-reveal="" style={{ ["--d" as string]: 1 }}>{t.lede}</p>
          </div>
        </header>

        <ul className="deck" aria-label={t.listLabel}>
          {players.map((p, i) => (
            <li key={p.slug} data-reveal="deal" style={{ ["--rot" as string]: `${i % 2 ? -3 : 3}deg` }}>
              <button
                type="button"
                className={`card ${kind(p)}`}
                aria-label={`${t.open} ${p.first} ${p.last}`}
                onClick={(e) => {
                  openerRef.current = e.currentTarget;
                  setActive(i);
                }}
                onPointerMove={onMove}
                onPointerLeave={onLeave}
              >
                <CardFace player={p} index={i} positions={positions} />
              </button>
              <p className="deck__meta label">
                {club(p)}
                {p.position ? <span>{positions[p.position].long}</span> : null}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="sheet stage"
        aria-labelledby="sheet-name"
        lang={lang}
        onClose={onClosed}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {player && active !== null && (
          <div className="sheet__inner">
            <button type="button" className="pill sheet__close" onClick={close} aria-label={t.close}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <div className={`card card--static ${kind(player)}`} key={player.slug}>
              <CardFace player={player} index={active} positions={positions} sheet />
            </div>
            <div className="sheet__body">
              <p className="label">
                <b>{pad(active + 1)}</b>
                {t.of} {pad(count)}
              </p>
              <h3 className="display sheet__name" id="sheet-name">
                <span>{player.first}</span> {player.last}
              </h3>
              <dl className="sheet__facts">
                <div>
                  <dt className="label">{t.club}</dt>
                  <dd>{club(player)}</dd>
                </div>
                {player.position && (
                  <div>
                    <dt className="label">{t.position}</dt>
                    <dd>{positions[player.position].long}</dd>
                  </div>
                )}
                {player.number !== undefined && (
                  <div>
                    <dt className="label">{t.number}</dt>
                    <dd>{player.number}</dd>
                  </div>
                )}
                {player.nation && (
                  <div>
                    <dt className="label">{t.nation}</dt>
                    <dd>{player.nation[lang]}</dd>
                  </div>
                )}
              </dl>
              <div className="sheet__nav">
                <button type="button" className="pill" onClick={() => step(-1)} aria-label={t.prev}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                </button>
                <button type="button" className="pill" onClick={() => step(1)} aria-label={t.next}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
