import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "../../components/LegalPage";
import { isLocale, localePath } from "../../i18n";
import { impressum } from "../../i18n/legal-impressum";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return {
    title: impressum[lang].metaTitle,
    alternates: {
      canonical: localePath(lang, "/impressum"),
      languages: { de: "/impressum", en: "/en/impressum", "x-default": "/impressum" },
    },
  };
}

export default async function ImpressumPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <LegalPage doc={impressum[lang].doc} />;
}
