import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "../../components/LegalPage";
import { isLocale, localePath } from "../../i18n";
import { datenschutz } from "../../i18n/legal-datenschutz";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return {
    title: datenschutz[lang].metaTitle,
    alternates: {
      canonical: localePath(lang, "/datenschutz"),
      languages: { de: "/datenschutz", en: "/en/datenschutz", "x-default": "/datenschutz" },
    },
  };
}

export default async function Datenschutz({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <LegalPage doc={datenschutz[lang].doc} />;
}
