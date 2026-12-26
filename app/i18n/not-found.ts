// Copy and head of the 404 page, per language. Kept apart from de.ts / en.ts
// because only the 404 page needs it.

import type { Metadata } from "next";
import type { Locale } from "./index";

export type NotFoundDict = {
  /** Browser tab title. */
  metaTitle: string;
  /** Mono label above the headline. */
  label: string;
  /** Headline in two lines; the second one carries the accent. */
  title: [string, string];
  text: string;
  home: string;
  squad: string;
};

/** The status code, shown as the giant figure on the stage and in the label. */
export const notFoundCode = "404";

export const notFoundDict: Record<Locale, NotFoundDict> = {
  de: {
    metaTitle: "Seite nicht gefunden – CliffEleVen",
    label: "Seite nicht gefunden",
    title: ["Dieser Pass", "kam nicht an."],
    text: "Die Seite, die du suchst, gibt es nicht oder sie ist umgezogen. Von der Startseite aus bist du schnell wieder im Spiel.",
    home: "Zur Startseite",
    squad: "Zum Kader",
  },
  en: {
    metaTitle: "Page not found – CliffEleVen",
    label: "Page not found",
    title: ["This pass", "found no one."],
    text: "The page you are looking for does not exist or has moved. From the home page you are quickly back in the game.",
    home: "Back to home",
    squad: "See the squad",
  },
};

/** Head of the 404 page. */
export function notFoundMetadata(lang: Locale): Metadata {
  return {
    title: notFoundDict[lang].metaTitle,
    robots: { index: false },
    // The layout's canonical and hreflang links point to the home page.
    alternates: {},
  };
}
