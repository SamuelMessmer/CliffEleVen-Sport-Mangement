import type { LegalDoc } from "../components/LegalPage";
import type { Locale } from "./index";
import { provider } from "./provider";

/**
 * Imprint (Impressum) as data, one document per language.
 *
 * The German wording is the legally relevant one and is kept as it was; the
 * English document is a translation with the same structure. Paragraph
 * references (§ 5 DDG …) stay German in both.
 *
 * The operator details live in provider.ts.
 */
type Imprint = { metaTitle: string; doc: LegalDoc };

const de: Imprint = {
  metaTitle: "Impressum – CliffEleVen",
  doc: {
    label: "Rechtliches",
    title: "Impressum",
    tocLabel: "Inhalt",
    sections: [
      {
        id: "anbieter",
        title: "Angaben gemäß § 5 DDG",
        blocks: [
          {
            rows: [
              ["Name", provider.name],
              ["Unternehmen", provider.business],
              ["Tätigkeit", "Berater im Bereich Sportmanagement"],
              ["Anschrift", provider.address],
            ],
          },
        ],
      },
      {
        id: "kontaktdaten",
        title: "Kontakt",
        blocks: [
          {
            rows: [
              ["Telefon", provider.phone],
              ["E-Mail", provider.email],
              ["Website", provider.website],
            ],
          },
        ],
      },
      ...(provider.vatId
        ? [
            {
              id: "umsatzsteuer",
              title: "Umsatzsteuer-ID",
              blocks: [`Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${provider.vatId}`],
            },
          ]
        : []),
      {
        id: "verantwortlich",
        title: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        blocks: [
          {
            rows: [
              ["Name", provider.name],
              ["Anschrift", provider.address],
            ],
          },
        ],
      },
      {
        id: "haftung-inhalte",
        title: "Haftung für Inhalte",
        blocks: [
          "Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach § 7 DDG in Verbindung mit Art. 4 bis 8 der Verordnung (EU) 2022/2065 (DSA) sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.",
          "Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.",
        ],
      },
      {
        id: "haftung-links",
        title: "Haftung für Links",
        blocks: [
          "Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.",
          "Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.",
        ],
      },
      {
        id: "urheberrecht",
        title: "Urheberrecht",
        blocks: [
          "Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.",
          "Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.",
        ],
      },
    ],
  },
};

const en: Imprint = {
  metaTitle: "Legal notice – CliffEleVen",
  doc: {
    label: "Legal",
    title: "Legal notice",
    intro: "This English text is a translation for your convenience; the German version is the authoritative one.",
    tocLabel: "Contents",
    sections: [
      {
        id: "anbieter",
        title: "Information pursuant to § 5 DDG",
        blocks: [
          {
            rows: [
              ["Name", provider.name],
              ["Business", provider.business],
              ["Occupation", "Consultant in sports management"],
              ["Address", provider.address],
            ],
          },
        ],
      },
      {
        id: "kontaktdaten",
        title: "Contact",
        blocks: [
          {
            rows: [
              ["Phone", provider.phone],
              ["Email", provider.email],
              ["Website", provider.website],
            ],
          },
        ],
      },
      ...(provider.vatId
        ? [
            {
              id: "umsatzsteuer",
              title: "VAT ID",
              blocks: [`VAT identification number pursuant to § 27a Umsatzsteuergesetz (German VAT Act): ${provider.vatId}`],
            },
          ]
        : []),
      {
        id: "verantwortlich",
        title: "Responsible for the content pursuant to § 18 Abs. 2 MStV",
        blocks: [
          {
            rows: [
              ["Name", provider.name],
              ["Address", provider.address],
            ],
          },
        ],
      },
      {
        id: "haftung-inhalte",
        title: "Liability for content",
        blocks: [
          "As a service provider, we are responsible for our own content on these pages under the general laws. Pursuant to § 7 DDG in conjunction with Art. 4 to 8 of Regulation (EU) 2022/2065 (DSA), however, we are not obliged as a service provider to monitor transmitted or stored third-party information or to investigate circumstances that indicate unlawful activity.",
          "Obligations to remove or block the use of information under the general laws remain unaffected by this. Liability in this respect is, however, only possible from the point in time at which a specific infringement becomes known. If we become aware of such infringements, we will remove the content concerned without delay.",
        ],
      },
      {
        id: "haftung-links",
        title: "Liability for links",
        blocks: [
          "Our website contains links to external third-party websites over whose content we have no influence. We therefore cannot accept any liability for this third-party content. The respective provider or operator of the linked pages is always responsible for their content. The linked pages were checked for possible legal violations at the time the link was created. Unlawful content was not apparent at the time the link was created.",
          "Permanent monitoring of the content of the linked pages is, however, not reasonable without specific indications of an infringement. If we become aware of infringements, we will remove such links without delay.",
        ],
      },
      {
        id: "urheberrecht",
        title: "Copyright",
        blocks: [
          "The content and works created by the site operators on these pages are subject to German copyright law. Reproduction, adaptation, distribution and any kind of exploitation outside the limits of copyright law require the written consent of the respective author or creator. Downloads and copies of this site are permitted for private, non-commercial use only.",
          "Where the content on this site was not created by the operator, the copyrights of third parties are respected. In particular, third-party content is marked as such. Should you nevertheless become aware of a copyright infringement, please let us know. If we become aware of infringements, we will remove such content without delay.",
        ],
      },
    ],
  },
};

export const impressum: Record<Locale, Imprint> = { de, en };
