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
  // The squad size appears in the copy; take it from the data so it never drifts.
  const fill = (s: string) => s.replaceAll("{count}", String(players.length));
  const stats = t.hero.stats.map((s) => ({ ...s, num: fill(s.num) }));
  const services = { ...t.services, title: fill(t.services.title) };
  const squad = { ...t.squad, lede: fill(t.squad.lede) };

  return (
    <main id="main">
      <Hero lang={lang} t={t.hero} scenes={heroScenes} />
      <Stats t={stats} />
      <Marquee items={t.marquee} />
      <Services t={services} />
      <Squad lang={lang} t={squad} positions={t.positions} players={players} />
      <Steps t={t.steps} />
      <About t={t.about} signings={signings} />
      <Contact lang={lang} t={t.contact} />
    </main>
  );
}
