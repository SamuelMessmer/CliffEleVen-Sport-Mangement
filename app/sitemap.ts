import type { MetadataRoute } from "next";
import { locales, localePath } from "./i18n";
import { siteUrl } from "./lib/site";

// Every page exists in German (root URLs) and English (/en/…). Each entry
// lists both language versions so search engines can pair them.
const pages = ["/", "/impressum", "/datenschutz"] as const;

const absolute = (path: string) => `${siteUrl}${path}`;

// Written once at build time; the site is a static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) => {
    const languages = Object.fromEntries(locales.map((l) => [l, absolute(localePath(l, page))]));
    return locales.map((locale) => ({
      url: absolute(localePath(locale, page)),
      changeFrequency: page === "/" ? ("monthly" as const) : ("yearly" as const),
      priority: page === "/" ? 1 : 0.3,
      alternates: { languages },
    }));
  });
}
