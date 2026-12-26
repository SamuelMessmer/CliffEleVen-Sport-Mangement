import Image from "next/image";
import type { Dict } from "../../i18n";
import "./sections.css";

const d = (n: number) => ({ ["--d" as string]: n });

function Head({ num, eyebrow, title, em, lede, id }: { num: string; eyebrow: string; title: string; em: string; lede?: string; id: string }) {
  return (
    <header className="head">
      <p className="head__top label" data-reveal="">
        <span><b>{num}</b>{eyebrow}</span>
      </p>
      <div className="head__row">
        <h2 className="display h2" id={id} data-reveal="">
          {title} <em>{em}</em>
        </h2>
        {lede && <p className="lede" data-reveal="" style={d(1)}>{lede}</p>}
      </div>
    </header>
  );
}

export function Stats({ t }: { t: Dict["hero"]["stats"] }) {
  return (
    <div className="stats stage">
      <div className="wrap">
        <ul className="stats__list">
          {t.map((s) => (
            <li className="stats__item" key={s.num}>
              <span className="stats__num">
                {s.num}
                {s.sup && <sup>{s.sup}</sup>}
              </span>
              <span className="stats__label">
                {s.label[0]}
                <br />
                {s.label[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const group = (
    <ul className="marquee__group">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  );
}

export function Services({ t }: { t: Dict["services"] }) {
  return (
    <section className="section" id="leistungen" aria-labelledby="leistungen-title">
      <div className="wrap">
        <Head num="01" eyebrow={t.eyebrow} title={t.title} em={t.titleEm} lede={t.lede} id="leistungen-title" />
        <div className="offer">
          <figure className="offer__media">
            <div className="offer__frame" data-reveal="slash">
              <Image src="/images/moments/moment-owusu.webp" alt={t.imageAlt} width={1080} height={1350} sizes="(max-width: 1023px) 100vw, 40vw" />
            </div>
            <figcaption className="label">
              <b>{t.badgeLabel}</b>
              {t.badge}
            </figcaption>
          </figure>
          <ol className="offer__list">
            {t.items.map((item, i) => (
              <li className="offer__item" key={item.title} data-reveal="" style={d(i % 2)}>
                <span className="label" aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3 className="h3">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Steps({ t }: { t: Dict["steps"] }) {
  return (
    <section className="section" id="ablauf" aria-labelledby="ablauf-title">
      <div className="wrap">
        <Head num="03" eyebrow={t.eyebrow} title={t.title} em={t.titleEm} lede={t.lede} id="ablauf-title" />
        <div className="steps">
          <span className="steps__line" data-reveal="line" aria-hidden="true" />
          <ol className="steps__list">
            {t.items.map((item, i) => (
              <li className="step" key={item.title} data-reveal="" style={d(i * 2)}>
                <span className="step__num" aria-hidden="true">{i + 1}</span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function About({ t, signings }: { t: Dict["about"]; signings: { src: string; width: number; height: number }[] }) {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <p className="head__top label" data-reveal="">
          <span><b>04</b>{t.eyebrow}</span>
        </p>
        <div className="about__grid">
          <div className="about__copy">
            <h2 className="display h2" id="about-title" data-reveal="">
              {t.title} <em>{t.titleEm}</em>
            </h2>
            <p className="about__lead" data-reveal="">{t.lead}</p>
            <p data-reveal="">{t.p1}</p>
            <p data-reveal="">{t.p2}</p>
            <p data-reveal="">{t.p3}</p>
            <p className="label about__sign" data-reveal="">{t.sign}</p>
          </div>
          <div className="about__media">
            {signings.slice(0, 2).map((img, i) => (
              <div className={`about__frame about__frame--${i + 1}`} data-reveal="slash" key={img.src}>
                <Image src={img.src} alt={i === 0 ? t.signingAlt : ""} width={img.width} height={img.height} sizes="(max-width: 1023px) 60vw, 28vw" />
              </div>
            ))}
          </div>
        </div>
        <blockquote className="about__quote display" data-reveal="">{t.quote}</blockquote>
      </div>
    </section>
  );
}
