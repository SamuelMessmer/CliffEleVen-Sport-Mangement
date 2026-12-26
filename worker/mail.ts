// The two mails of the contact form as plain HTML strings. Mail clients know
// neither CSS variables nor web fonts, so the site tokens (docs/redesign/
// DESIGN.md) are repeated here as hex colors and system fonts.

export type MailLang = "de" | "en";
export type Mail = { subject: string; html: string };
export type ContactRequest = {
  firstname: string;
  lastname: string;
  email: string;
  telephoneNumber: string;
  message: string;
  /** Language of the page the request was sent from. */
  lang: MailLang;
};

const color = {
  stage: "#050608",
  page: "#f4f5f7",
  surface: "#ffffff",
  text: "#0a0c12",
  mute: "#555c70",
  muteOnStage: "#9aa0b4",
  onStage: "#f4f5f7",
  line: "#dcdde0",
  accent: "#2b63ff",
  // The light accent blue is too weak for small text on white; labels and
  // links use the logo blue instead.
  accentText: "#123686",
};

// Single quotes, because the styles sit inside double-quoted attributes.
const sans = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";
const display = "Impact,'Avenir Next Condensed','Arial Narrow','Helvetica Neue',Arial,sans-serif";
const mono = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono','Courier New',monospace";

const css = {
  heading: `margin:0 0 20px;font-family:${display};font-size:32px;line-height:36px;font-weight:700;letter-spacing:0.01em;text-transform:uppercase;color:${color.text};word-break:break-word`,
  text: `margin:0 0 16px;font-family:${sans};font-size:16px;line-height:26px;color:${color.text}`,
  flat: `margin:0;font-family:${sans};font-size:16px;line-height:26px;color:${color.text}`,
  label: `margin:0 0 6px;font-family:${mono};font-size:12px;line-height:16px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${color.accentText}`,
  small: `margin:0 0 8px;font-family:${sans};font-size:12px;line-height:19px;color:${color.mute}`,
};

/** Everything that comes from the form goes through this. */
export const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const p = (style: string, html: string) => `<p style="${style}">${html}</p>`;
const row = (cells: string, style = "") =>
  `<table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="${style}"><tbody><tr>${cells}</tr></tbody></table>`;
const cell = (style: string, html: string, attributes = "") => `<td ${attributes} style="${style}">${html}</td>`;

// Invisible filler, so that mail clients do not append the body text to the
// preview line next to the subject.
const filler = " \u200C\u200B\u200D\u200E\u200F\uFEFF".repeat(90);

type Frame = { lang: MailLang; title: string; preview: string; label: string; content: string; footer: string[] };

/** Shared frame of both mails: dark header, light content, hairline footer. */
const frame = ({ lang, title, preview, label, content, footer }: Frame) => `<!DOCTYPE html>
<html dir="ltr" lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="x-apple-disable-message-reformatting"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${title}</title></head>
<body style="margin:0;padding:24px 12px;background-color:${color.page};font-family:${sans};color:${color.text};-webkit-text-size-adjust:100%">
<div style="display:none;overflow:hidden;line-height:1px;opacity:0;max-height:0;max-width:0">${preview}${filler}</div>
${row(
  cell(
    "",
    row(
      cell(
        `padding:22px 0 20px 24px;background-color:${color.stage};vertical-align:middle`,
        p(
          `margin:0;font-family:${sans};font-size:14px;line-height:30px;white-space:nowrap;color:${color.onStage}`,
          `<span style="font-size:26px;font-weight:900;font-style:italic;letter-spacing:-0.02em;color:#ffffff">CXI</span><span style="font-size:20px;font-weight:400;color:${color.accent}">&nbsp;/&nbsp;</span><span style="font-size:15px;font-weight:600;letter-spacing:0.02em;color:${color.onStage}">CliffEleVen</span>`
        )
      ) +
        cell(
          `padding:22px 24px 20px 12px;background-color:${color.stage};vertical-align:middle;text-align:right`,
          p(
            `margin:0;font-family:${mono};font-size:11px;line-height:30px;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;white-space:nowrap;color:${color.muteOnStage}`,
            label
          ),
          'align="right"'
        ),
      `background-color:${color.stage}`
    ) +
      row(cell(`height:3px;font-size:1px;line-height:3px;background-color:${color.accent}`, "&nbsp;")) +
      row(cell(`padding:36px 24px 12px;background-color:${color.surface}`, content)) +
      row(
        cell(
          `padding:18px 24px 16px;border-top:1px solid ${color.line};background-color:${color.surface}`,
          footer.map((line) => p(css.small, line)).join("")
        )
      )
  ),
  `max-width:600px;width:100%;margin:0 auto;background-color:${color.surface};border:1px solid ${color.line}`
)}
</body></html>`;

// All visible text of the confirmation mail. `{name}` is the first name.
const welcome = {
  de: {
    subject: "Herzlich willkommen, {name}!",
    preview: "Deine Nachricht ist bei uns angekommen. Wir melden uns in Kürze bei dir.",
    label: "Bestätigung",
    heading: "Vielen Dank für deine Nachricht, {name}!",
    intro: "Wir melden uns in Kürze bei dir, um alles Wichtige zu besprechen.",
    tipLabel: "Zur Vorbereitung",
    tip: "Um optimal auf das Gespräch vorbereitet zu sein, empfehlen wir dir, vorab eine Liste deiner Leistungen zusammenzustellen. Konzentriere dich dabei auf Erfolge, die einen entscheidenden Einfluss auf die Auswahl der Vereine haben könnten.",
    relax: "Mach dir aber keine Sorgen, falls dir nicht so viel einfällt – dafür sind wir ja da!",
    bye: "Bis bald,",
    team: "Dein Management-Team",
    address: "© CliffEleVen – Sportmanagement, Stuttgart, Wiesenstraße 132",
    privacy:
      "Wir sichern dir zu, dass deine Daten mit größter Sorgfalt behandelt, ausschließlich gemäß den geltenden Datenschutzrichtlinien verarbeitet und weder unberechtigt gespeichert noch weitergegeben werden.",
  },
  en: {
    subject: "Welcome, {name}!",
    preview: "Your message has reached us. We will get back to you shortly.",
    label: "Confirmation",
    heading: "Thank you for your message, {name}!",
    intro: "We will get back to you shortly to talk through everything that matters.",
    tipLabel: "To prepare",
    tip: "To be well prepared for the conversation, we recommend putting together a list of your achievements beforehand. Focus on the successes that could make a real difference when it comes to choosing clubs.",
    relax: "But don't worry if not much comes to mind – that is what we are here for!",
    bye: "See you soon,",
    team: "Your management team",
    address: "© CliffEleVen – Sports Management, Stuttgart, Wiesenstraße 132",
    privacy:
      "We assure you that your data is handled with the greatest care, processed solely in accordance with the applicable data protection rules, and neither stored nor passed on without authorisation.",
  },
} satisfies Record<MailLang, Record<string, string>>;

/** Confirmation to the person who filled in the contact form. */
export function welcomeMail(firstname: string, lang: MailLang): Mail {
  const t = welcome[lang];
  const subject = t.subject.replace("{name}", () => firstname);
  return {
    subject,
    html: frame({
      lang,
      title: escape(subject),
      preview: t.preview,
      label: t.label,
      content:
        `<h1 style="${css.heading}">${t.heading.replace("{name}", () => escape(firstname))}</h1>` +
        p(css.text, t.intro) +
        row(cell(`padding:2px 0 2px 16px;border-left:2px solid ${color.accent}`, p(css.label, t.tipLabel) + p(css.flat, t.tip)), "margin:24px 0") +
        p(css.text, t.relax) +
        row(
          cell(
            `padding:20px 0 24px;border-top:1px solid ${color.line}`,
            p(`${css.flat};color:${color.mute}`, t.bye) + p(`${css.flat};font-weight:700`, t.team)
          ),
          "margin:28px 0 0"
        ),
      footer: [t.address, t.privacy],
    }),
  };
}

// The team mail is always German: the recipient is the team, not the visitor.
const languages = {
  de: { name: "Deutsch", hint: "Die Anfrage kam über die deutsche Seite – bitte auf Deutsch antworten." },
  en: { name: "Englisch", hint: "Die Anfrage kam über die englische Seite – bitte auf Englisch antworten." },
} satisfies Record<MailLang, { name: string; hint: string }>;

/** Notification to the team about a new request from the contact form. */
export function infoMail(data: ContactRequest): Mail {
  const value = `${css.flat};word-break:break-word;overflow-wrap:anywhere`;
  const empty = `${value};color:${color.mute}`;
  const field = (label: string, content: string) =>
    row(cell(`padding:14px 0 16px;border-top:1px solid ${color.line}`, p(`${css.label};color:${color.mute}`, label) + content));
  const email = escape(data.email);
  const language = languages[data.lang];

  return {
    subject: "Neue Kunden Anfrage auf deiner Website!",
    html: frame({
      lang: "de",
      title: "Neue Anfrage",
      preview: `Neue Anfrage von ${escape(`${data.firstname} ${data.lastname}`)} über das Kontaktformular.`,
      label: "Neue Anfrage",
      content:
        `<h1 style="${css.heading}">Neue Anfrage über deine Website</h1>` +
        p(css.text, "Du hast eine neue Anfrage über das Kontaktformular bekommen. Das hat die Person übermittelt:") +
        row(
          cell(
            `padding:14px 16px;border:1px solid ${color.accent}`,
            p(css.label, "Sprache der Anfrage") +
              p(css.flat, `<strong>${language.name}</strong>`) +
              p(`${css.flat};font-size:14px;line-height:22px;color:${color.mute}`, language.hint)
          ),
          "margin:24px 0 28px"
        ) +
        field("Vorname", p(value, escape(data.firstname))) +
        field("Nachname", p(value, escape(data.lastname))) +
        field("E-Mail", p(value, `<a href="mailto:${email}" style="color:${color.accentText};text-decoration:underline">${email}</a>`)) +
        field("Telefonnummer", data.telephoneNumber ? p(value, escape(data.telephoneNumber)) : p(empty, "Keine Telefonnummer angegeben")) +
        field(
          "Nachricht",
          data.message ? p(value, escape(data.message).replace(/\r\n|\r|\n/g, "<br>")) : p(empty, "Keine Nachricht angegeben")
        ),
      footer: [
        "Automatisch gesendet vom Kontaktformular der CliffEleVen-Website. Antworte bitte an die oben genannte E-Mail-Adresse – eine Antwort auf diese Mail erreicht die Person nicht.",
        "© CliffEleVen – Sportmanagement, Stuttgart, Wiesenstraße 132",
      ],
    }),
  };
}
