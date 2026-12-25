"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import CxiMark from "../CxiMark";
import { smoothstep, useStage } from "../../lib/useStage";
import { localePath, type Dict, type Locale } from "../../i18n";
import type { HeroScene } from "../../data/players";
import "./hero.css";

const set = (el: HTMLElement, name: string, value: number) => el.style.setProperty(name, value.toFixed(4));

// How far the track has been scrolled: 0 at the top, 1 when the stage unpins.
const trackProgress = (rect: DOMRect, vh: number) => -rect.top / Math.max(1, rect.height - vh);

/**
 * The choreography (see DESIGN.md, "Moment 1"):
 * three words and three players, wiped by the logo's slash, then the words
 * gather into the headline and the CXI mark assembles and docks in the header.
 */
function frame(p: number, el: HTMLElement) {
  set(el, "--cam", p);
  set(el, "--o1", 1 - smoothstep(0.19, 0.24, p));
  set(el, "--o2", smoothstep(0.2, 0.26, p) * (1 - smoothstep(0.41, 0.46, p)));
  set(el, "--o3", smoothstep(0.42, 0.48, p) * (1 - smoothstep(0.63, 0.7, p)));
  set(el, "--w2", smoothstep(0.18, 0.27, p));
  set(el, "--w3", smoothstep(0.4, 0.49, p));
  set(el, "--out", smoothstep(0.63, 0.8, p));
  const mark = smoothstep(0.79, 0.87, p);
  set(el, "--mark", mark);
  const dock = smoothstep(0.87, 0.95, p);
  set(el, "--mark-o", mark * (1 - smoothstep(0.945, 0.955, p)));
  // The stage dims for the logo moment and clears again while the mark docks.
  set(el, "--dim", mark * (1 - dock));
  set(el, "--dock", dock);
  set(el, "--hint", 1 - smoothstep(0.5, 0.6, p));
  el.dataset.scene = p < 0.225 ? "1" : p < 0.445 ? "2" : p < 0.66 ? "3" : "4";
}

export default function Hero({ lang, t, scenes }: { lang: Locale; t: Dict["hero"]; scenes: HeroScene[] }) {
  const ref = useRef<HTMLElement>(null);

  useStage(ref, { progress: trackProgress, onFrame: frame });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;

    // Where the big mark has to fly to: the logo in the header.
    const measure = () => {
      const logo = document.querySelector<HTMLElement>(".site-header .logo");
      const mark = el.querySelector<HTMLElement>(".hero__mark");
      if (!logo || !mark) return;
      const l = logo.getBoundingClientRect();
      // The mark is centred on its own left/top offset (translate -50%).
      el.style.setProperty("--dx", `${(l.left + l.width / 2 - mark.offsetLeft).toFixed(1)}px`);
      el.style.setProperty("--dy", `${(l.top + l.height / 2 - mark.offsetTop).toFixed(1)}px`);
      el.style.setProperty("--ds", (l.width / mark.offsetWidth).toFixed(4));
    };

    // Mouse parallax, only where there is a mouse and motion is welcome.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const motion = root.dataset.motion === "on";
    const onPointer = (e: PointerEvent) => {
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };

    measure();
    window.addEventListener("resize", measure);
    if (fine && motion) el.addEventListener("pointermove", onPointer);
    return () => {
      window.removeEventListener("resize", measure);
      el.removeEventListener("pointermove", onPointer);
    };
  }, []);

  // Keyboard users reach the buttons before the sequence has shown them:
  // jump to the end of the track so the focused control is visible.
  const revealCopy = () => {
    const el = ref.current;
    if (!el || document.documentElement.dataset.motion !== "on") return;
    const end = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.97;
    if (window.scrollY < end - 4) window.scrollTo({ top: end });
  };

  return (
    <section ref={ref} className="hero stage" aria-labelledby="hero-title" data-scene="1">
      <div className="hero__sticky">
        <div className="hero__glow" aria-hidden="true" />

        <div className="hero__words" aria-hidden="true">
          {t.words.map((word, i) => (
            <span key={word} className={`hero__word hero__word--${i + 1}`}>
              {word}
            </span>
          ))}
        </div>

        <div className="hero__players" aria-hidden="true">
          <div className="hero__parallax">
            {scenes.map((scene, i) => (
              <div key={scene.src} className={`hero__player hero__player--${i + 1}`} style={{ ["--ps" as string]: scene.scale }}>
                <Image
                  src={scene.src}
                  alt=""
                  width={scene.width}
                  height={scene.height}
                  sizes="(max-width: 767px) 110vw, 60vw"
                  priority={i === 0}
                  fetchPriority={i === 0 ? "high" : "low"}
                  loading={i === 0 ? undefined : "eager"}
                />
              </div>
            ))}
          </div>
          <span className="hero__slash hero__slash--2" />
          <span className="hero__slash hero__slash--3" />
        </div>

        {/* The same words again as outlines in front of the players, so they stay readable. */}
        <div className="hero__words hero__words--front" aria-hidden="true">
          {t.words.map((word, i) => (
            <span key={word} className={`hero__word hero__word--${i + 1}`}>
              {word}
            </span>
          ))}
        </div>

        <div className="hero__floor" aria-hidden="true" />
        <div className="hero__shade" aria-hidden="true" />

        <ol className="hero__captions label" aria-hidden="true">
          {scenes.map((scene, i) => (
            <li key={scene.src} className={`hero__caption hero__caption--${i + 1}`}>
              <b>0{i + 1}</b>
              {scene.name}
              <span>{scene.club}</span>
            </li>
          ))}
        </ol>

        <div className="hero__copy" onFocus={revealCopy}>
          <p className="label">{t.eyebrow}</p>
          <h1 className="display hero__title" id="hero-title">
            <span>{t.words[0]}</span> <span>{t.words[1]}</span> <span>{t.words[2]}</span>
          </h1>
          <p className="hero__text">
            <strong>{t.lead}</strong> {t.copy}
          </p>
          <div className="hero__actions">
            <Link className="btn" href={localePath(lang, "/#kontakt")}>
              {t.ctaContact}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn btn--ghost" href={localePath(lang, "/#kader")}>
              {t.ctaSquad}
            </Link>
          </div>
        </div>

        <div className="hero__dim" aria-hidden="true" />
        <div className="hero__mark" aria-hidden="true">
          <CxiMark />
        </div>

        <ol className="hero__scale label" aria-hidden="true">
          <li>01</li>
          <li>02</li>
          <li>03</li>
        </ol>
        <p className="hero__hint label" aria-hidden="true">
          {t.scroll}
          <i />
        </p>
      </div>
    </section>
  );
}
