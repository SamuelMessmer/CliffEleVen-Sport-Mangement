# PLAN – Redesign CliffEleVen / CXI

Stand: 25.12.2026 · Branch `redesign/awards-level`

Status: `offen` · `läuft` · `wartet` (auf Antwort) · `fertig`

Für jede Aufgabe gilt zusätzlich die **Abnahme allgemein** am Ende dieser Datei.

## Phase 1 – Vorbereiten

| # | Aufgabe | Status | Abnahme |
|---|---|---|---|
| 1.1 | Branch anlegen, uncommittete Änderungen melden | fertig | `redesign/awards-level` von `samuel/adoring-brahmagupta-2ch1jp`; Arbeitsbaum war sauber |
| 1.2 | Lokalen Start und Screenshots prüfen | fertig | Dev-Server auf Port 3111, Screenshots bei 375/768/1440 möglich |
| 1.3 | Bestehende Website untersuchen | fertig | Bericht in BRIEF.md, 36 Vorher-Screenshots in `docs/redesign/before/` |
| 1.4 | Referenz roof.football untersuchen | fertig | Prinzipien und Messwerte in DESIGN.md |
| 1.5 | Bilder, Kader, Instagram sichten | fertig | Kaderliste und Bildauswahl in BRIEF.md |
| 1.6 | BRIEF, DESIGN, PLAN, CLAUDE.md schreiben | fertig | Vier Dateien committet |
| 1.7 | Fehler in Menü, Reveal und Hover beheben (Zwischenauftrag) | fertig | Commit `b717847`; Menü füllt den Bildschirm, kein Aufblitzen, Kader-Karten sichtbar |
| 1.8 | Offene Fragen klären | fertig | „Empfehlungen übernehmen": Transfermarkt als Kaderquelle, Bilder exportieren, Texte dieses Branches + eigene EN-Übersetzung, Detailblatt statt Einzelseiten. Markenname: Annahme „CliffEleVen" + CXI-Zeichen (noch bestätigen) |

## Phase 2 – Startseite

Baut nur der Orchestrator. Reihenfolge wie nummeriert.

| # | Aufgabe | Status | Abnahme |
|---|---|---|---|
| 2.1 | Fundament: Tokens, Schriften, Raster, Dark/Light, Tailwind und ungenutzte Pakete entfernen | fertig | Beide Themes ohne Flackern; `framer-motion`, `swiper`, `react-icons`, `zustand`, `tailwindcss`, `postcss` deinstalliert |
| 2.2 | Sprachen: Wörterbücher DE/EN, Routing, Umschalter | fertig | `/` deutsch, `/en` englisch über `app/[lang]` + `middleware.ts`; `hreflang` gesetzt; kein sichtbarer Text im JSX. Englische Fassung wartet auf Freigabe |
| 2.3 | Header, Mobilmenü, Footer | fertig | Menü mit Fokus-Schleife und Escape; Sprach- und Theme-Umschalter erreichbar |
| 2.4 | Bild-Pipeline: Freisteller, Karten-Crops, Logo als SVG | fertig (mit Einschränkung) | Logo als SVG-Pfade; kein eingebranntes Logo/Datum. Photoshop hing, PSDs nicht geöffnet: 3 Freisteller per Key (Lucoqui, Mutove, Mendes), 7 Karten als Foto im Duoton, 6 typografisch. Nur WebP-Quellen in Originalgröße (≤1080 px); `next/image` liefert AVIF/WebP |
| 2.5 | Kaderdaten `app/data/players.ts` | fertig | 16 Einträge laut Transfermarkt (24.12.2026); Nummern nur wo eindeutig |
| 2.6 | Scroll-Engine `useStage` | fertig | Ein rAF-Loop je Bühne, pausiert außerhalb, bei verstecktem Tab und im Ruhezustand |
| 2.7 | Hero-Sequenz (Moment 1) | fertig | Drei Wörter/Spieler mit Schrägschnitt, Sammeln zur Schlagzeile, CXI-Zeichen dockt im Header; statische Variante ohne JS und bei reduzierter Bewegung; H1 als ein Text im DOM |
| 2.8 | Kader-Deck (Moment 2) | fertig | 4/3/2 Spalten; Dialog mit vor/zurück, Pfeiltasten, Escape; Karten ohne Foto typografisch |
| 2.9 | Laufband, Leistungen, Ablauf, About | fertig | Texte wortgleich; je ein Reveal, sonst ruhig |
| 2.10 | Kontakt | fertig | Gleiche Felder und derselbe API-Ablauf; Meldungen in beiden Sprachen; kein echter Versand im Test |
| 2.11 | Abnahme Startseite | fertig | 2 Art-Director-Runden: 8 wichtige Mängel aus Runde 1 behoben, Runde 2 ohne wichtige offene Punkte. `npm run build`, Lint und Typen grün; frische Ladevorgänge ohne Konsolenfehler. Offen als Feinschliff: Mutove-Freisteller (Quelle zu weich), Outline-Wörter über Gesichtern, Kader-Captions mobil mehrzeilig |
| 2.12 | Vorstellen und auf Freigabe warten | fertig – freigegeben am 25.12.2026, Mutove-Freisteller nachgebessert | Screenshots bei 375/768/1440 in Dark und Light gezeigt |

## Phase 3 – Rest

Verteilt an Subagents. Jeder liest BRIEF.md und DESIGN.md. Nie zwei gleichzeitig an denselben Dateien.

**Nur der Orchestrator ändert:** `app/globals.css`, `app/[lang]/layout.tsx`, `app/[lang]/page.tsx`, `middleware.ts`, `app/components/**`, `app/i18n/de.ts`, `app/i18n/en.ts`, `app/data/**`, `app/lib/**`, `package.json`, DESIGN.md, PLAN.md. Braucht ein Subagent dort etwas, meldet er es.

| # | Aufgabe | Dateien (exklusiv) | Status | Abnahme |
|---|---|---|---|---|
| 3.1 | Impressum im neuen Stil, DE und EN | `app/[lang]/impressum/**`, `app/i18n/legal-impressum.*` | fertig – 8 Abschnitte über `LegalPage`, EN übersetzt; Platzhalter und veraltete Verweise (TMG/RStV, EU-OS-Plattform) unverändert | Gliederung mit Zwischenüberschriften; Text inhaltlich unverändert; URL `/impressum` bleibt |
| 3.2 | Datenschutz im neuen Stil, DE und EN | `app/[lang]/datenschutz/**`, `app/i18n/legal-datenschutz.*` | fertig – 7 Abschnitte, H1 bricht nur an der Wortfuge; Text nennt Cookies, aber weder Resend noch Hoster (inhaltlich offen) | Wie 3.1; Überschrift bricht nicht mitten im Wort |
| 3.3 | 404-Seite | `app/[lang]/not-found.tsx`, `app/[lang]/[...rest]/**`, `app/i18n/not-found.*` | fertig – Catch-all + `not-found.tsx`, Status 404 in Dev und Produktion, beide Sprachen | Im Stil der Seite, Link zur Startseite, beide Sprachen |
| 3.4 | SEO-Grundlagen | `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.*`, `public/icons/**` | fertig – Sitemap, robots, OG-Bild, Icons, Manifest; Domain fehlt (`NEXT_PUBLIC_SITE_URL`) | Sitemap mit DE und EN; OG-Bild 1200×630; Favicon und Touch-Icon |
| 3.5 | Mail-Templates zweisprachig | `emails/**`, `app/api/emails/**` | fertig – Bestätigung folgt der Formularsprache, Team-Mail deutsch mit Sprachhinweis; nur lokal gerendert, kein Versand | Sprache folgt dem Formular; Schema und Ablauf unverändert; kein echter Versand im Test |
| 3.6 | Gesamtabnahme | – | fertig – Art-Director-Prüfung der Unterseiten: 1 wichtiger Mangel (Datenschutz-H1) behoben; Build, Lint, Typen grün | Alle Seiten durch die Art-Director-Prüfung; Build grün; Lint und Typen sauber |

## Phase 4 – Feedback von Cliff (26.12.2026)

| # | Aufgabe | Status | Abnahme |
|---|---|---|---|
| 4.1 | Section 1 „Was dich erwartet": Bild von Mutove gegen Prince Owusu tauschen | fertig – Spielszene aus `26.02.2026_Osei_1080x1920.jpg`, oberhalb des Wappenfelds beschnitten (1080×1350); Hero unverändert | Owusu steht in Section 1, Hero unverändert |
| 4.2 | Kader: Njie raus, Möstl rein | fertig – Karte mit Foto von der Unterschrift; Position und Nationalität offen, deshalb ausgeblendet | 16 Karten, keine erfundenen Angaben |
| 4.3 | About: kürzeres Zitat in Wir-Form, Absatz zur familiären Arbeitsweise, Bild der Unterschrift mit Familie | fertig – DE und EN; EN wartet auf Freigabe | Zitat deutlich kürzer; Text nennt Familien |
| 4.4 | Kader: jede Karte als Foto mit Hintergrund, keine Freisteller | fertig – Lucoqui, Mutove, Mendes und Diop aus `Photoshop/bearbeitete Bilder/IMAGE/`; Möstl, Aksoy und Beciraj von Instagram `cli11eleven` (Beiträge vom 01.12., 01.12. und 29.10.2026). Jibunor und Lopes aus Fotos, die der Auftraggeber am 26.12.2026 geliefert hat. Möstls Position (RB/RW) stammt aus dem Beitrag vom 18.11.2026 | 16 Karten, alle mit Foto |
| 4.6 | Fehlende Bilder: Owusu gegen Messi | offen – Datei fehlt (Jibunor, Lopes und Cliff mit Owusu sind geliefert und eingebaut) | Bild liegt vor |
| 4.8 | Hero: Lucoqui-Freisteller neu ausschneiden | fertig – der per Farb-Key erzeugte Freisteller hatte stufige, dunkle Ränder vor dem weißen „CATCH"; neu mit Photoshop „Hintergrund entfernen" aus `12.03.2026_Lucoqui_1080x1350.jpg`, gleicher Ausschnitt und Verlauf wie vorher | Keine dunklen Säume vor heller Schrift |
| 4.9 | Footer: „#Dreamcatcher" statt „Catch your dreams", zweifarbig | fertig – DE und EN, Schriftgröße an die neue Länge angepasst | Zeile füllt die Breite bei 375, 768, 1440 ohne Überlauf |
| 4.10 | Abnahme 4.4 (Jibunor, Lopes), 4.8 und 4.9 | fertig – 2 Art-Director-Runden: 1 wichtiger Mangel behoben (Lopes-Karte: Zuschauergesicht über dem Kopf, fremde Hand, Kopf am Rand – jetzt enger geschnitten, Hintergrund weich und dunkler); Build, Lint, Typen grün. Feinschliff offen: Lopes' Gesicht bleibt im Duoton dunkel (Profil im Quellfoto), Hero-Szene 1 hat nur 833×845 px | Nichts Wichtiges offen |
| 4.11 | Zahlen und Reichweite: 10+ Jahre, Europa und Nordamerika, echte Kadergröße statt „12+" | fertig – Kennzahlen, Hero-Zeile, Section-1-Überschrift, Meta-Texte und Kontaktpunkt in DE und EN; Kadergröße kommt aus `players.ts` | Keine Aussage „12", „fünf Jahre" oder „ganz Europa" mehr auf der Seite |
| 4.12 | Texte: „bahnbrechende Chancen", „Fokus: Deine Entwicklung", Kader-Einleitung, About-Text | fertig – DE und EN; About-Text wartet auf Cliffs Freigabe | Texte wie besprochen |
| 4.13 | Kader: laufende Nummern auf den Karten und Zähler im Detailblatt entfernen | fertig | Keine Reihung der Spieler sichtbar |
| 4.14 | About: drittes Bild mit Cliff und Prince Owusu | fertig – Collage aus drei Bildern | Owusu ist im About zu sehen |
| 4.15 | Abnahme 4.11 bis 4.14 | fertig – 2 Art-Director-Runden: 2 wichtige Mängel behoben (Kennzahlen-Leiste lief bei 768 px über, jetzt Zahl über Label bis 1099 px; „ganz Europa" im About-Text ersetzt), dazu Collage neu angeordnet, Überschrift in Section 1 mit eigenem Zeilenumbruch, Leerzeichen nach „Fokus:"; Build, Lint, Typen grün. Feinschliff offen: Section-1-Überschrift bricht bei 375 px in vier Zeilen, Collage bei 768 px sehr hoch | Nichts Wichtiges offen |
| 4.7 | Abnahme 4.1 und 4.4 | fertig – 1 Art-Director-Runde: 2 wichtige Mängel behoben (Lopes-Grafik wieder entfernt, Diop aufgehellt und enger geschnitten), dazu Möstl und Aksoy enger geschnitten und größere Bildvariante im Detailblatt | Nichts Wichtiges offen |
| 4.5 | Abnahme 4.2 und 4.3 | fertig – 1 Art-Director-Runde: 1 wichtiger Mangel (Umlautpunkte im Zitat berührten die Zeile darüber) behoben, dazu Abstand Vorname/Nachname auf den Karten und englischer Zitat-Umbruch; Build, Lint, Typen grün | Nichts Wichtiges offen |

## Abnahme allgemein

Nach jeder Aufgabe:

1. Ein frischer Subagent, der nicht mitgebaut hat, prüft Screenshots bei 375, 768 und 1440 px als strenger Art Director. Mängel beheben, bis nichts Wichtiges offen ist, höchstens 4 Runden.
2. `npm run build` läuft durch (Dev-Server vorher stoppen), `npm run lint` und `npx tsc --noEmit` sind sauber.
3. Keine Konsolenfehler auf allen betroffenen Seiten.
4. Auf dem Handy flüssig: nur `transform`/`opacity`/`clip-path` in Bewegung, Budget aus DESIGN.md eingehalten.
5. `prefers-reduced-motion` wird respektiert.
6. Beide Themes und beide Sprachen geprüft.
7. PLAN.md aktualisiert und committet, ohne Co-Author-Zeile.

## Nicht im Umfang

Wird nur auf Zuruf erledigt: echte Inhalte für Impressum und Datenschutz, eigener Mail-Absender bei Resend, Empfängeradresse für Anfragen. Details in BRIEF.md unter „Bekannte Baustellen".

## Phase 5 – Hosting (26.12.2026)

| # | Aufgabe | Status | Abnahme |
|---|---|---|---|
| 5.1 | Statischer Export für Cloudflare Workers, Next.js 15.5.31, altes VPS-Deployment entfernt | fertig – Branch `deploy/cloudflare-static`; URLs unverändert, `npm audit` ohne Befund | Alle Seiten 200, unbekannte Adressen 404 in der richtigen Sprache |
| 5.2 | Kontaktformular als Worker ohne Fremdpakete, Turnstile, Rate-Limit | fertig – `npm test` grün, lokal ohne Versand geprüft | Mailtexte wortgleich; kein Versand ohne bestandene Prüfung |
| 5.3 | Konten anlegen, Domain umziehen, live schalten | offen – Schritte in README.md, Konten auf den Betreiber | Echte Testanfrage kommt an |
