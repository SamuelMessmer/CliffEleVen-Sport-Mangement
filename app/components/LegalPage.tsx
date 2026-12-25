import "./legal.css";
import type { ReactNode } from "react";

/**
 * Shared layout for the legal pages (imprint, privacy). The pages only supply
 * content as data, so both look the same in every language.
 *
 * A block is a paragraph (string), a bullet list or a list of label/value
 * rows. Plain URLs inside a string become links.
 */
export type LegalBlock = string | { list: string[] } | { rows: [label: string, value: string][] };
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };
export type LegalDoc = {
  /** Mono label above the headline, e.g. "Rechtliches". */
  label: string;
  title: string;
  intro?: string;
  /** Accessible name and visible label of the table of contents. */
  tocLabel: string;
  sections: LegalSection[];
};

const URL = /(https?:\/\/[^\s)]+[^\s).,;:])/g;

function withLinks(text: string): ReactNode[] {
  return text.split(URL).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={part} rel="noopener noreferrer" target="_blank">
        {part.replace(/^https?:\/\//, "").replace(/\/$/, "")}
      </a>
    ) : (
      part
    ),
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{withLinks(block)}</p>;
  if ("list" in block)
    return (
      <ul className="legal-page__list">
        {block.list.map((item) => (
          <li key={item}>{withLinks(item)}</li>
        ))}
      </ul>
    );
  return (
    <dl className="legal-page__rows">
      {block.rows.map(([label, value]) => (
        <div key={label}>
          <dt className="label">{label}</dt>
          <dd>{withLinks(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main id="main" className="legal-page">
      <div className="wrap">
        <header className="legal-page__head">
          <p className="label">
            <b>§</b>
            {doc.label}
          </p>
          <h1 className="display">{doc.title}</h1>
          {doc.intro ? <p className="lede">{doc.intro}</p> : null}
        </header>

        <div className="legal-page__grid">
          <nav className="legal-page__toc" aria-label={doc.tocLabel}>
            <p className="label">{doc.tocLabel}</p>
            <ol>
              {doc.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span className="label">{pad(i + 1)}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legal-page__body">
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                <p className="label legal-page__num" aria-hidden="true">
                  {pad(i + 1)}
                </p>
                <div>
                  <h2 id={`${s.id}-title`}>{s.title}</h2>
                  {s.blocks.map((block, j) => (
                    <Block key={j} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
