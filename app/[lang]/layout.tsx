import "../globals.css";
import type { Metadata, Viewport } from "next";
import { Anton, Archivo, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import { getDict, isLocale, locales, localePath } from "../i18n";
import { siteUrl } from "../lib/site";

// next/font downloads the fonts at build time and serves them from this
// domain, so no visitor data is sent to Google.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({ weight: "500", subsets: ["latin"], variable: "--font-plex-mono", display: "swap" });

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDict(lang).meta;
  return {
    title: t.title,
    description: t.description,
    metadataBase: new URL(siteUrl),
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.png", type: "image/png", sizes: "48x48" },
        { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
    },
    alternates: {
      canonical: localePath(lang, "/"),
      languages: { de: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: t.ogTitle,
      description: t.ogDescription,
      url: localePath(lang, "/"),
      siteName: "CliffEleVen",
      locale: lang === "de" ? "de_DE" : "en_GB",
      type: "website",
      images: [{ url: "/og/og.jpg", width: 1200, height: 630, alt: t.ogTitle, type: "image/jpeg" }],
    },
    twitter: { card: "summary_large_image", title: t.ogTitle, description: t.ogDescription, images: ["/og/og.jpg"] },
  };
}

export const viewport: Viewport = {
  themeColor: "#050608",
  viewportFit: "cover",
};

// Runs before first paint so the stored theme never flashes. Dark is the
// default, independent of the system setting. It also flags that scripted
// motion is allowed, so the hero starts in its first scene without a flash;
// without JavaScript or with reduced motion the hero is a static composition.
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.motion="on"`;

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <html
      lang={lang}
      data-theme="dark"
      className={`${anton.variable} ${archivo.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">{dict.nav.skip}</a>
        <Header lang={lang} t={dict.nav} />
        {children}
        <Footer lang={lang} t={dict.footer} home={dict.nav.home} />
        <Reveal />
      </body>
    </html>
  );
}
