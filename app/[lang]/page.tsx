import { notFound } from "next/navigation";
import Hero from "../components/sections/Hero";
import Squad from "../components/sections/Squad";
import Contact from "../components/sections/Contact";
import { About, Marquee, Services, Stats, Steps } from "../components/sections/Sections";
import { getDict, isLocale } from "../i18n";
import { heroScenes, players, signings } from "../data/players";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);

  return (
    <main id="main">
      <Hero lang={lang} t={t.hero} scenes={heroScenes} />
      <Stats t={t.hero.stats} />
      <Marquee items={t.marquee} />
      <Services t={t.services} />
      <Squad lang={lang} t={t.squad} positions={t.positions} players={players} />
      <Steps t={t.steps} />
      <About t={t.about} signings={signings} />
      <Contact lang={lang} t={t.contact} />
    </main>
  );
}
