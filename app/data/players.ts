// Squad data. Names, positions, clubs and nationalities follow the agency's
// Transfermarkt profile (checked 24.12.2026); shirt numbers come from the
// agency's own match graphics and are only set where they are unambiguous.
// Edison Möstl is not on Transfermarkt yet: name, club and position (RB/RW)
// come from the agency's Instagram post of 18.11.2026; nationality is open.
// Never add a value that is not backed by a source.
// Every card shows a photo with its background (no cut-outs), taken from the
// agency's own graphics or, where none exist, from its Instagram account.
// The photos of Jibunor and Lopes were supplied by the client on 26.12.2026.

export type PositionKey = "ST" | "LB" | "RB" | "CB" | "DM" | "CM" | "AM" | "RM" | "MF";

export type Player = {
  slug: string;
  first: string;
  last: string;
  /** Optional: left out until a source confirms it. */
  position?: PositionKey;
  /** null = career ended, shown via the dictionary. */
  club: string | null;
  nation?: { de: string; en: string };
  number?: number;
  /** cutout = transparent background (no longer used for cards); focus = object-position. */
  image?: { src: string; width: number; height: number; cutout: boolean; focus?: string };
};

export const players: Player[] = [
  {
    slug: "prince-owusu",
    first: "Prince",
    last: "Owusu",
    position: "ST",
    club: "CF Montréal",
    nation: { de: "Ghana / Deutschland", en: "Ghana / Germany" },
    number: 9,
    image: { src: "/images/players/prince-owusu.webp", width: 686, height: 915, cutout: false },
  },
  {
    slug: "anderson-lucoqui",
    first: "Anderson",
    last: "Lucoqui",
    position: "LB",
    club: "FC Energie Cottbus",
    nation: { de: "Angola / Deutschland", en: "Angola / Germany" },
    number: 24,
    image: { src: "/images/players/anderson-lucoqui.webp", width: 735, height: 980, cutout: false },
  },
  {
    slug: "kevin-mutove",
    first: "Kevin",
    last: "Mutove",
    position: "ST",
    club: "Borussia Dortmund II",
    nation: { de: "Deutschland", en: "Germany" },
    image: { src: "/images/players/kevin-mutove.webp", width: 675, height: 900, cutout: false },
  },
  {
    slug: "khadim-diop",
    first: "Khadim",
    last: "Diop",
    position: "AM",
    club: "Charlotte 49ers",
    nation: { de: "Spanien", en: "Spain" },
    image: { src: "/images/players/khadim-diop.webp", width: 570, height: 760, cutout: false },
  },
  {
    slug: "djayson-mendes",
    first: "Djayson",
    last: "Mendes",
    position: "LB",
    club: "SV Waldhof Mannheim",
    nation: { de: "Portugal / Angola", en: "Portugal / Angola" },
    number: 35,
    image: { src: "/images/players/djayson-mendes.webp", width: 825, height: 1100, cutout: false },
  },
  {
    slug: "filip-ilic",
    first: "Filip",
    last: "Ilic",
    position: "DM",
    club: "1. FC Bocholt",
    nation: { de: "Bosnien-Herzegowina / Deutschland", en: "Bosnia and Herzegovina / Germany" },
    number: 38,
    image: { src: "/images/players/filip-ilic.webp", width: 660, height: 880, cutout: false },
  },
  {
    slug: "chinedu-jibunor",
    first: "Chinedu",
    last: "Jibunor",
    position: "MF",
    club: "Borussia Dortmund U17",
    nation: { de: "Nigeria", en: "Nigeria" },
    image: { src: "/images/players/chinedu-jibunor.webp", width: 720, height: 960, cutout: false },
  },
  {
    slug: "jason-osei-tutu",
    first: "Jason",
    last: "Osei-Tutu",
    position: "ST",
    club: "SpVgg Greuther Fürth II",
    nation: { de: "Deutschland", en: "Germany" },
    image: { src: "/images/players/jason-osei-tutu.webp", width: 900, height: 1200, cutout: false },
  },
  {
    slug: "manchour-tebonou",
    first: "Manchour",
    last: "Tebonou",
    position: "AM",
    club: "RB Leipzig U17",
    nation: { de: "Deutschland", en: "Germany" },
    image: { src: "/images/players/manchour-tebonou.webp", width: 660, height: 880, cutout: false },
  },
  {
    slug: "lorik-beciraj",
    first: "Lorik",
    last: "Beciraj",
    position: "CB",
    club: "FC Zürich U19",
    nation: { de: "Schweiz", en: "Switzerland" },
    image: { src: "/images/players/lorik-beciraj.webp", width: 502, height: 669, cutout: false },
  },
  {
    slug: "daniel-zormeier",
    first: "Daniel",
    last: "Zormeier",
    position: "CM",
    club: "SpVgg Hankofen-Hailing",
    nation: { de: "Deutschland", en: "Germany" },
    number: 20,
    image: { src: "/images/players/daniel-zormeier.webp", width: 570, height: 760, cutout: false },
  },
  {
    slug: "elijah-rohr",
    first: "Elijah",
    last: "Rohr",
    position: "CB",
    club: "SV Waldhof Mannheim U21",
    nation: { de: "Deutschland", en: "Germany" },
    image: { src: "/images/players/elijah-rohr.webp", width: 660, height: 880, cutout: false },
  },
  {
    slug: "sidney-jose-lopes",
    first: "Sidney Jose",
    last: "Lopes",
    position: "RM",
    club: "SSV Jahn Regensburg U19",
    nation: { de: "Deutschland / Angola", en: "Germany / Angola" },
    image: { src: "/images/players/sidney-jose-lopes.webp", width: 525, height: 700, cutout: false },
  },
  {
    slug: "terry-asare",
    first: "Terry",
    last: "Asare",
    position: "RM",
    club: "SSV Reutlingen 05",
    nation: { de: "Ghana", en: "Ghana" },
    image: { src: "/images/terry.webp", width: 690, height: 933, cutout: false, focus: "22% 30%" },
  },
  {
    slug: "goerkem-aksoy",
    first: "Görkem",
    last: "Aksoy",
    position: "MF",
    club: "SpVgg Bayreuth U19",
    nation: { de: "Deutschland / Türkei", en: "Germany / Türkiye" },
    image: { src: "/images/players/goerkem-aksoy.webp", width: 600, height: 800, cutout: false },
  },
  {
    slug: "edison-moestl",
    first: "Edison",
    last: "Möstl",
    position: "RB",
    club: "FC Bayern München",
    image: { src: "/images/players/edison-moestl.webp", width: 570, height: 760, cutout: false },
  },
];

/** The three scenes of the hero sequence. Filled from the image manifest. */
export type HeroScene = {
  src: string;
  width: number;
  height: number;
  /** Height on the stage, relative to the stage height. */
  scale: number;
  name: string;
  club: string;
};

/** The three players of the hero sequence, all cut out for the dark stage. */
export const heroScenes: HeroScene[] = [
  { src: "/images/hero/scene-1.webp", width: 833, height: 845, scale: 0.9, name: "Anderson Lucoqui", club: "FC Energie Cottbus" },
  { src: "/images/hero/scene-2.webp", width: 1080, height: 1264, scale: 0.9, name: "Kevin Mutove", club: "Borussia Dortmund II" },
  { src: "/images/hero/scene-3.webp", width: 1118, height: 1494, scale: 0.92, name: "Djayson Mendes", club: "SV Waldhof Mannheim" },
];

/** Cliff at contract signings, for the About section. */
export const signings = [
  { src: "/images/about/signing-family.webp", width: 1044, height: 1305 },
  { src: "/images/about/signing-3.webp", width: 880, height: 1100 },
  { src: "/images/about/signing-owusu.webp", width: 840, height: 1050 },
];
