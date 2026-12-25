import {
  Body,
  Column,
  Container,
  Head,
  Html,
  Preview,
  Row,
  Text,
} from "@react-email/components";
import * as React from "react";

/** Languages the contact form can send along (see app/api/emails/schema.ts). */
export type MailLang = "de" | "en";

/**
 * Mail version of the site tokens (docs/redesign/DESIGN.md). Mail clients do
 * not know CSS variables, so the values are repeated here as plain hex colors.
 */
export const color = {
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

/** System fonts only: web fonts are not loaded by most mail clients. */
export const font = {
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  display:
    'Impact, "Avenir Next Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", "Courier New", monospace',
};

export const styles = {
  heading: {
    margin: "0 0 20px",
    fontFamily: font.display,
    fontSize: "32px",
    lineHeight: "36px",
    fontWeight: 700,
    letterSpacing: "0.01em",
    textTransform: "uppercase",
    color: color.text,
    wordBreak: "break-word",
  },
  text: {
    margin: "0 0 16px",
    fontFamily: font.sans,
    fontSize: "16px",
    lineHeight: "26px",
    color: color.text,
  },
  label: {
    margin: "0 0 6px",
    fontFamily: font.mono,
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 600,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: color.accentText,
  },
  small: {
    margin: "0 0 8px",
    fontFamily: font.sans,
    fontSize: "12px",
    lineHeight: "19px",
    color: color.mute,
  },
} satisfies Record<string, React.CSSProperties>;

const pad = "24px";

type LayoutProps = {
  lang: MailLang;
  /** Short text mail clients show next to the subject. */
  preview: string;
  /** Mono label on the right side of the dark header. */
  label: string;
  children: React.ReactNode;
  footer: React.ReactNode;
};

/** Shared frame of both mails: dark header, light content, hairline footer. */
export function Layout({ lang, preview, label, children, footer }: LayoutProps) {
  return (
    <Html lang={lang}>
      <Head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
      </Head>
      <Preview>{preview}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Row style={{ backgroundColor: color.stage }}>
            <Column style={headerBrand}>
              <Text style={brand}>
                <span style={brandMark}>CXI</span>
                <span style={brandSlash}>&nbsp;/&nbsp;</span>
                <span style={brandName}>CliffEleVen</span>
              </Text>
            </Column>
            <Column align="right" style={headerLabel}>
              <Text style={headerLabelText}>{label}</Text>
            </Column>
          </Row>
          <Row>
            <Column style={accentLine}>&nbsp;</Column>
          </Row>
          <Row>
            <Column style={content}>{children}</Column>
          </Row>
          <Row>
            <Column style={footerCell}>{footer}</Column>
          </Row>
        </Container>
      </Body>
    </Html>
  );
}

const body: React.CSSProperties = {
  margin: 0,
  padding: "24px 12px",
  backgroundColor: color.page,
  fontFamily: font.sans,
  color: color.text,
  WebkitTextSizeAdjust: "100%",
};

const container: React.CSSProperties = {
  width: "100%",
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: color.surface,
  border: `1px solid ${color.line}`,
};

const headerBrand: React.CSSProperties = {
  padding: `22px 0 20px ${pad}`,
  backgroundColor: color.stage,
  verticalAlign: "middle",
};

const headerLabel: React.CSSProperties = {
  padding: `22px ${pad} 20px 12px`,
  backgroundColor: color.stage,
  verticalAlign: "middle",
  textAlign: "right",
};

const brand: React.CSSProperties = {
  margin: 0,
  fontFamily: font.sans,
  lineHeight: "30px",
  whiteSpace: "nowrap",
  color: color.onStage,
};

const brandMark: React.CSSProperties = {
  fontSize: "26px",
  fontWeight: 900,
  fontStyle: "italic",
  letterSpacing: "-0.02em",
  color: "#ffffff",
};

const brandSlash: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 400,
  color: color.accent,
};

const brandName: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: 600,
  letterSpacing: "0.02em",
  color: color.onStage,
};

const headerLabelText: React.CSSProperties = {
  margin: 0,
  fontFamily: font.mono,
  fontSize: "11px",
  lineHeight: "30px",
  fontWeight: 500,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  whiteSpace: "nowrap",
  color: color.muteOnStage,
};

const accentLine: React.CSSProperties = {
  height: "3px",
  fontSize: "1px",
  lineHeight: "3px",
  backgroundColor: color.accent,
};

const content: React.CSSProperties = {
  padding: `36px ${pad} 12px`,
  backgroundColor: color.surface,
};

const footerCell: React.CSSProperties = {
  padding: `18px ${pad} 16px`,
  borderTop: `1px solid ${color.line}`,
  backgroundColor: color.surface,
};
