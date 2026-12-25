import { Column, Heading, Link, Row, Text } from "@react-email/components";
import * as React from "react";
import { Layout, color, styles, type MailLang } from "./_components/Layout";

type InfoProps = {
  firstname: string;
  lastname: string;
  email: string;
  telephoneNumber: string;
  message: string;
  /** Language of the page the request was sent from. */
  lang?: MailLang;
};

// The team mail is always German: the recipient is the team, not the visitor.
const copy = {
  preview: "Neue Anfrage von {name} über das Kontaktformular.",
  label: "Neue Anfrage",
  heading: "Neue Anfrage über deine Website",
  intro:
    "Du hast eine neue Anfrage über das Kontaktformular bekommen. Das hat die Person übermittelt:",
  langLabel: "Sprache der Anfrage",
  lang: {
    de: { name: "Deutsch", hint: "Die Anfrage kam über die deutsche Seite – bitte auf Deutsch antworten." },
    en: { name: "Englisch", hint: "Die Anfrage kam über die englische Seite – bitte auf Englisch antworten." },
  } satisfies Record<MailLang, { name: string; hint: string }>,
  firstname: "Vorname",
  lastname: "Nachname",
  email: "E-Mail",
  phone: "Telefonnummer",
  noPhone: "Keine Telefonnummer angegeben",
  message: "Nachricht",
  noMessage: "Keine Nachricht angegeben",
  footer:
    "Automatisch gesendet vom Kontaktformular der CliffEleVen-Website. Antworte bitte an die oben genannte E-Mail-Adresse – eine Antwort auf diese Mail erreicht die Person nicht.",
  address: "© CliffEleVen – Sportmanagement, Stuttgart, Wiesenstraße 132",
};

/** One labelled value with a hairline above it. */
const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <Row>
    <Column style={field}>
      <Text style={{ ...styles.label, color: color.mute }}>{label}</Text>
      {children}
    </Column>
  </Row>
);

/** Notification to the team about a new request from the contact form. */
export const Info = ({
  firstname,
  lastname,
  email,
  telephoneNumber,
  message,
  lang = "de",
}: InfoProps) => {
  const language = copy.lang[lang];
  const phone = telephoneNumber.trim();
  // Line breaks become <br> so they also survive in clients without
  // `white-space: pre-wrap`. React escapes the text itself.
  const lines = message.trim() === "" ? [] : message.split(/\r\n|\r|\n/);

  return (
    <Layout
      lang="de"
      preview={copy.preview.replace("{name}", () => `${firstname} ${lastname}`)}
      label={copy.label}
      footer={
        <>
          <Text style={styles.small}>{copy.footer}</Text>
          <Text style={styles.small}>{copy.address}</Text>
        </>
      }
    >
      <Heading as="h1" style={styles.heading}>
        {copy.heading}
      </Heading>
      <Text style={styles.text}>{copy.intro}</Text>

      <Row style={{ margin: "24px 0 28px" }}>
        <Column style={languageBox}>
          <Text style={styles.label}>{copy.langLabel}</Text>
          <Text style={{ ...styles.text, margin: 0 }}>
            <strong>{language.name}</strong>
          </Text>
          <Text style={{ ...styles.text, margin: 0, fontSize: "14px", lineHeight: "22px", color: color.mute }}>
            {language.hint}
          </Text>
        </Column>
      </Row>

      <Field label={copy.firstname}>
        <Text style={value}>{firstname}</Text>
      </Field>
      <Field label={copy.lastname}>
        <Text style={value}>{lastname}</Text>
      </Field>
      <Field label={copy.email}>
        <Text style={value}>
          <Link href={`mailto:${email}`} style={link}>
            {email}
          </Link>
        </Text>
      </Field>
      <Field label={copy.phone}>
        <Text style={phone === "" ? empty : value}>{phone === "" ? copy.noPhone : phone}</Text>
      </Field>
      <Field label={copy.message}>
        {lines.length === 0 ? (
          <Text style={empty}>{copy.noMessage}</Text>
        ) : (
          <Text style={{ ...value, whiteSpace: "pre-wrap" }}>
            {lines.map((line, index) => (
              <React.Fragment key={index}>
                {index > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </Text>
        )}
      </Field>
    </Layout>
  );
};

// Sample data for the local preview (`npm run email`).
Info.PreviewProps = {
  firstname: "Jonas",
  lastname: "Beispiel",
  email: "jonas@example.com",
  telephoneNumber: "+49 123 456789",
  message: "Hallo,\n\nich spiele in der U19 und suche einen Berater.\n\nViele Grüße\nJonas",
  lang: "en",
} satisfies InfoProps;

export default Info;

const languageBox: React.CSSProperties = {
  padding: "14px 16px",
  border: `1px solid ${color.accent}`,
};

const field: React.CSSProperties = {
  padding: "14px 0 16px",
  borderTop: `1px solid ${color.line}`,
};

const value: React.CSSProperties = {
  ...styles.text,
  margin: 0,
  wordBreak: "break-word",
  overflowWrap: "anywhere",
};

const empty: React.CSSProperties = {
  ...value,
  color: color.mute,
};

const link: React.CSSProperties = {
  color: color.accentText,
  textDecoration: "underline",
};
