import { Column, Heading, Row, Text } from "@react-email/components";
import * as React from "react";
import { Layout, color, styles, type MailLang } from "./_components/Layout";

type WelcomeProps = {
  firstname: string;
  lang?: MailLang;
};

// All visible text of the confirmation mail, per language. `{name}` is
// replaced by the first name of the sender.
const copy = {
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

const withName = (text: string, name: string) => text.replace("{name}", () => name);

/** Subject line of the confirmation mail in the language of the request. */
export const welcomeSubject = (firstname: string, lang: MailLang = "de") =>
  withName(copy[lang].subject, firstname);

/** Confirmation to the person who filled in the contact form. */
export const Welcome = ({ firstname, lang = "de" }: WelcomeProps) => {
  const t = copy[lang];

  return (
    <Layout
      lang={lang}
      preview={t.preview}
      label={t.label}
      footer={
        <>
          <Text style={styles.small}>{t.address}</Text>
          <Text style={styles.small}>{t.privacy}</Text>
        </>
      }
    >
      <Heading as="h1" style={styles.heading}>
        {withName(t.heading, firstname)}
      </Heading>
      <Text style={styles.text}>{t.intro}</Text>

      <Row style={{ margin: "24px 0" }}>
        <Column style={tip}>
          <Text style={styles.label}>{t.tipLabel}</Text>
          <Text style={{ ...styles.text, margin: 0 }}>{t.tip}</Text>
        </Column>
      </Row>

      <Text style={styles.text}>{t.relax}</Text>

      <Row style={{ margin: "28px 0 0" }}>
        <Column style={signature}>
          <Text style={{ ...styles.text, margin: 0, color: color.mute }}>{t.bye}</Text>
          <Text style={{ ...styles.text, margin: 0, fontWeight: 700 }}>{t.team}</Text>
        </Column>
      </Row>
    </Layout>
  );
};

// Sample data for the local preview (`npm run email`).
Welcome.PreviewProps = { firstname: "Jonas", lang: "de" } satisfies WelcomeProps;

export default Welcome;

const tip: React.CSSProperties = {
  padding: "2px 0 2px 16px",
  borderLeft: `2px solid ${color.accent}`,
};

const signature: React.CSSProperties = {
  padding: "20px 0 24px",
  borderTop: `1px solid ${color.line}`,
};
