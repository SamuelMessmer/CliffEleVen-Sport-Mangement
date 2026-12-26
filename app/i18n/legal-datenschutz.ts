import type { LegalDoc } from "../components/LegalPage";
import type { Locale } from "./index";
import { provider } from "./provider";

/**
 * Privacy policy as data for <LegalPage />.
 *
 * The German text is the original wording, only split into sections, lists
 * and rows, plus the service providers in use. The operator details live in
 * provider.ts. The English text is a translation of the same structure;
 * section ids are identical in both languages.
 *
 * \u00ad is a soft hyphen: it tells the browser where a long word may break.
 */
type LegalEntry = { metaTitle: string; doc: LegalDoc };

const de: LegalEntry = {
  metaTitle: "Datenschutz – CliffEleVen",
  doc: {
    label: "Rechtliches",
    title: "Datenschutz\u00aderklärung",
    tocLabel: "Inhalt",
    sections: [
      {
        id: "allgemeine-hinweise",
        title: "Allgemeine Hinweise",
        blocks: [
          "Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
          "Wenn Sie diese Website nutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Diese Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.",
        ],
      },
      {
        id: "verantwortlicher",
        title: "Verantwortlicher für die Datenverarbeitung",
        blocks: [
          "Verantwortlich gemäß Art. 4 Abs. 7 DSGVO",
          {
            rows: [
              ["Name", provider.name],
              ["Unternehmen", provider.business],
              ["Anschrift", provider.address],
              ["Telefon", provider.phone],
              ["E-Mail", provider.email],
            ],
          },
        ],
      },
      {
        id: "erhebung",
        title: "Erhebung und Speicherung personenbezogener Daten",
        blocks: [
          "a. Beim Besuch der Website",
          "Beim Aufrufen unserer Website werden automatisch Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert. Folgende Daten können hierbei erhoben werden:",
          {
            list: [
              "IP-Adresse des anfragenden Geräts,",
              "Datum und Uhrzeit des Zugriffs,",
              "Name und URL der abgerufenen Datei,",
              "Website, von der aus der Zugriff erfolgt (Referrer-URL),",
              "Verwendeter Browser und ggf. das Betriebssystem Ihres Geräts sowie der Name Ihres Access-Providers.",
            ],
          },
          "Die genannten Daten werden zu folgenden Zwecken verarbeitet:",
          {
            list: [
              "Sicherstellung eines reibungslosen Verbindungsaufbaus der Website,",
              "Sicherstellung einer komfortablen Nutzung unserer Website,",
              // \u2060 (word joiner) keeps the line from breaking right after the hyphen.
              "Auswertung der Systemsicherheit und -\u2060stabilität sowie",
              "zu weiteren administrativen Zwecken.",
            ],
          },
          "Die Rechtsgrundlage für die Datenverarbeitung ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse folgt aus den oben aufgelisteten Zwecken.",
          "b. Bei Nutzung unseres Kontaktformulars",
          "Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Formular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Außer an die unten genannten Dienstleister geben wir diese Daten nicht ohne Ihre Einwilligung weiter.",
          "Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt somit ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können diese Einwilligung jederzeit widerrufen.",
        ],
      },
      {
        id: "weitergabe",
        title: "Weitergabe von Daten",
        blocks: [
          "Eine Übermittlung Ihrer persönlichen Daten an Dritte zu anderen als den im Folgenden aufgeführten Zwecken findet nicht statt: Wir geben Ihre persönlichen Daten nur an Dritte weiter, wenn:",
          {
            list: [
              "Sie Ihre ausdrückliche Einwilligung dazu erteilt haben (Art. 6 Abs. 1 lit. a DSGVO),",
              "die Weitergabe zur Erfüllung eines Vertrags mit Ihnen erforderlich ist (Art. 6 Abs. 1 lit. b DSGVO),",
              "eine gesetzliche Verpflichtung besteht (Art. 6 Abs. 1 lit. c DSGVO),",
              "die Weitergabe zur Wahrung berechtigter Interessen erforderlich ist (Art. 6 Abs. 1 lit. f DSGVO) und kein Grund zu der Annahme besteht, dass Sie ein überwiegendes schutzwürdiges Interesse an der Nichtweitergabe Ihrer Daten haben.",
            ],
          },
        ],
      },
      {
        id: "dienstleister",
        title: "Eingesetzte Dienstleister",
        blocks: [
          "Für Betrieb und Kontaktformular setzen wir Dienstleister ein, die Daten in unserem Auftrag verarbeiten (Art. 28 DSGVO). Dabei können Daten in die USA übermittelt werden. Beide Anbieter berufen sich auf das EU-U.S. Data Privacy Framework und die Standardvertragsklauseln der EU-Kommission.",
          "a. Cloudflare",
          "Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA, liefert diese Website aus, nimmt die Daten des Kontaktformulars entgegen und leitet E-Mails an unsere Adresse weiter. Dabei werden die oben genannten Zugriffsdaten und der Inhalt Ihrer Nachricht verarbeitet. Rechtsgrundlage für die Auslieferung ist Art. 6 Abs. 1 lit. f DSGVO. Weitere Informationen: https://www.cloudflare.com/privacypolicy/.",
          "b. Cloudflare Turnstile",
          "Zum Schutz vor Spam prüft Cloudflare Turnstile, ob das Kontaktformular von einem Menschen ausgefüllt wird. Turnstile wird erst geladen, wenn Sie das Formular benutzen. Verarbeitet werden unter anderem Ihre IP-Adresse sowie technische Merkmale Ihres Browsers und der Verbindung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist der Schutz vor Missbrauch. Zur Verbesserung der Bot-Erkennung verarbeitet Cloudflare diese Daten auch in eigener Verantwortung. Weitere Informationen: https://www.cloudflare.com/turnstile-privacy-policy/.",
          "c. Resend",
          "Plus Five Five, Inc. (Resend), 2261 Market Street #5039, San Francisco, CA 94114, USA, versendet Ihre Anfrage per E-Mail an uns und die Bestätigung an Sie. Dabei werden Ihre Angaben aus dem Formular verarbeitet. Weitere Informationen: https://resend.com/legal/privacy-policy.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies und lokaler Speicher",
        blocks: [
          "Wir selbst setzen auf dieser Website keine Cookies und verwenden keine Analyse- oder Werbedienste.",
          "Wenn Sie zwischen hellem und dunklem Design wechseln, speichert Ihr Browser diese Auswahl im lokalen Speicher (Local Storage) Ihres Geräts. Sie wird nicht an uns übertragen und bleibt gespeichert, bis Sie die Websitedaten in Ihrem Browser löschen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG.",
        ],
      },
      {
        id: "ihre-rechte",
        title: "Ihre Rechte",
        blocks: [
          "Sie haben das Recht:",
          {
            list: [
              "gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen,",
              "gemäß Art. 16 DSGVO die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen,",
              "gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen,",
              "gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen,",
              "gemäß Art. 20 DSGVO Ihre personenbezogenen Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten,",
              "gemäß Art. 7 Abs. 3 DSGVO Ihre einmal erteilte Einwilligung jederzeit zu widerrufen und",
              "gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu beschweren.",
            ],
          },
        ],
      },
      {
        id: "aktualitaet",
        title: "Aktualität und Änderung dieser Datenschutzerklärung",
        blocks: [
          "Diese Datenschutzerklärung ist aktuell gültig und hat den Stand 26. Dezember 2026.",
          "Durch die Weiterentwicklung unserer Website oder aufgrund geänderter gesetzlicher beziehungsweise behördlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern.",
        ],
      },
    ],
  },
};

const en: LegalEntry = {
  metaTitle: "Privacy policy – CliffEleVen",
  doc: {
    label: "Legal",
    title: "Privacy policy",
    intro:
      "This English version is a translation provided for your convenience; the German version is the authoritative one.",
    tocLabel: "Contents",
    sections: [
      {
        id: "allgemeine-hinweise",
        title: "General information",
        blocks: [
          "Protecting your personal data is particularly important to us. We treat your personal data confidentially and in accordance with the statutory data protection regulations and this privacy policy.",
          "When you use this website, various personal data are collected. Personal data are data with which you can be personally identified. This privacy policy explains which data we collect and what we use them for. It also explains how and for what purpose this is done.",
        ],
      },
      {
        id: "verantwortlicher",
        title: "Controller responsible for data processing",
        blocks: [
          "Controller within the meaning of Art. 4(7) GDPR",
          {
            rows: [
              ["Name", provider.name],
              ["Business", provider.business],
              ["Address", provider.address],
              ["Phone", provider.phone],
              ["Email", provider.email],
            ],
          },
        ],
      },
      {
        id: "erhebung",
        title: "Collection and storage of personal data",
        blocks: [
          "a. When you visit the website",
          "When you access our website, information is automatically sent to the server of our website. This information is temporarily stored in a so-called log file. The following data may be collected in the process:",
          {
            list: [
              "IP address of the requesting device,",
              "date and time of access,",
              "name and URL of the retrieved file,",
              "website from which access is made (referrer URL),",
              "browser used and, where applicable, the operating system of your device and the name of your access provider.",
            ],
          },
          "The data mentioned are processed for the following purposes:",
          {
            list: [
              "ensuring that the connection to the website is established smoothly,",
              "ensuring convenient use of our website,",
              "evaluating system security and stability, and",
              "for further administrative purposes.",
            ],
          },
          "The legal basis for the data processing is Art. 6(1)(f) GDPR. Our legitimate interest follows from the purposes listed above.",
          "b. When you use our contact form",
          "If you send us enquiries via the contact form, the details you provide in the form, including the contact details you enter there, are stored by us for the purpose of processing the enquiry and in case of follow-up questions. Apart from the service providers named below, we do not pass on these data without your consent.",
          "The data entered in the contact form are therefore processed exclusively on the basis of your consent (Art. 6(1)(a) GDPR). You can withdraw this consent at any time.",
        ],
      },
      {
        id: "weitergabe",
        title: "Disclosure of data",
        blocks: [
          "Your personal data are not transferred to third parties for purposes other than those listed below: we only pass on your personal data to third parties if:",
          {
            list: [
              "you have given your express consent to this (Art. 6(1)(a) GDPR),",
              "the disclosure is necessary for the performance of a contract with you (Art. 6(1)(b) GDPR),",
              "there is a legal obligation (Art. 6(1)(c) GDPR),",
              "the disclosure is necessary to safeguard legitimate interests (Art. 6(1)(f) GDPR) and there is no reason to assume that you have an overriding legitimate interest in your data not being disclosed.",
            ],
          },
        ],
      },
      {
        id: "dienstleister",
        title: "Service providers",
        blocks: [
          "To run the website and the contact form we use service providers who process data on our behalf (Art. 28 GDPR). In the process, data may be transferred to the USA. Both providers rely on the EU-U.S. Data Privacy Framework and the standard contractual clauses of the European Commission.",
          "a. Cloudflare",
          "Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA, delivers this website, receives the data from the contact form and forwards emails to our address. The access data listed above and the content of your message are processed in the process. The legal basis for delivering the website is Art. 6(1)(f) GDPR. Further information: https://www.cloudflare.com/privacypolicy/.",
          "b. Cloudflare Turnstile",
          "To protect against spam, Cloudflare Turnstile checks whether the contact form is being filled in by a human. Turnstile is only loaded once you use the form. The data processed include your IP address and technical characteristics of your browser and connection. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is protection against misuse. Cloudflare also processes these data as a controller in its own right to improve its bot detection. Further information: https://www.cloudflare.com/turnstile-privacy-policy/.",
          "c. Resend",
          "Plus Five Five, Inc. (Resend), 2261 Market Street #5039, San Francisco, CA 94114, USA, sends your enquiry to us and the confirmation to you by email. The details you enter in the form are processed for this purpose. Further information: https://resend.com/legal/privacy-policy.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies and local storage",
        blocks: [
          "We ourselves do not set any cookies on this website and do not use any analytics or advertising services.",
          "If you switch between the light and dark design, your browser saves this choice in the local storage of your device. It is not transmitted to us and remains stored until you delete the website data in your browser. The legal basis is § 25 Abs. 2 Nr. 2 TDDDG.",
        ],
      },
      {
        id: "ihre-rechte",
        title: "Your rights",
        blocks: [
          "You have the right:",
          {
            list: [
              "under Art. 15 GDPR, to request information about your personal data processed by us,",
              "under Art. 16 GDPR, to request the correction of inaccurate personal data or the completion of your personal data stored by us,",
              "under Art. 17 GDPR, to request the erasure of your personal data stored by us,",
              "under Art. 18 GDPR, to request the restriction of the processing of your personal data,",
              "under Art. 20 GDPR, to receive your personal data in a structured, commonly used and machine-readable format,",
              "under Art. 7(3) GDPR, to withdraw your consent at any time once it has been given, and",
              "under Art. 77 GDPR, to lodge a complaint with a supervisory authority.",
            ],
          },
        ],
      },
      {
        id: "aktualitaet",
        title: "Validity of and changes to this privacy policy",
        blocks: [
          "This privacy policy is currently valid and is dated 26 December 2026.",
          "As our website develops further or as a result of changed legal or regulatory requirements, it may become necessary to amend this privacy policy.",
        ],
      },
    ],
  },
};

export const datenschutz: Record<Locale, LegalEntry> = { de, en };
