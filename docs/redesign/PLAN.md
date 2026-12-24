# PLAN – Redesign CliffEleVen / CXI

Stand: 24.12.2026 · Branch `redesign/awards-level`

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
| 1.8 | Offene Fragen klären | wartet | Antworten auf die Fragen aus der Zusammenfassung liegen vor |

## Phase 2 – Startseite

Baut nur der Orchestrator. Reihenfolge wie nummeriert.

| # | Aufgabe | Status | Abnahme |
|---|---|---|---|
| 2.1 | Fundament: Tokens, Schriften, Raster, Dark/Light, Tailwind und ungenutzte Pakete entfernen | offen | Beide Themes ohne Flackern beim Laden; kein Hex-Wert außerhalb der Tokens; `framer-motion`, `swiper`, `react-icons`, `zustand`, `tailwindcss` deinstalliert |
| 2.2 | Sprachen: Wörterbücher DE/EN, Routing, Umschalter | offen | `/` deutsch, `/en` englisch; kein sichtbarer Text im JSX; `hreflang` gesetzt; alle deutschen Texte wortgleich zur Fassung in BRIEF.md |
| 2.3 | Header, Mobilmenü, Footer | offen | Menü per Tastatur bedienbar mit Fokus-Falle; Sprach- und Theme-Umschalter erreichbar; Footer-Schriftzug bei 375 px nicht abgeschnitten |
| 2.4 | Bild-Pipeline: Freisteller, Karten-Crops, Logo als SVG | offen | Kein eingebranntes Datum, Wappen oder Logo; AVIF und WebP in zwei Größen; Größen im Budget aus DESIGN.md |
| 2.5 | Kaderdaten `app/data/players.ts` | offen | 16 Einträge; jedes Feld belegt oder bewusst leer; nichts erfunden |
| 2.6 | Scroll-Engine `useScrollProgress` | offen | Ein rAF-Loop, pausiert außerhalb der Bühne und bei verstecktem Tab; keine Layout-Arbeit im Scroll |
| 2.7 | Hero-Sequenz (Moment 1) | offen | Fünf Phasen wie in DESIGN.md; vor- und rückwärts sauber; mobil flüssig; statische Variante bei reduzierter Bewegung; H1 als ein Text im DOM |
| 2.8 | Kader-Deck (Moment 2) | offen | Alle 16 auf einen Blick bei 1440; Dialog mit vor/zurück, Escape, Fokus-Falle; Karten ohne Foto sehen gewollt aus |
| 2.9 | Laufband, Leistungen, Ablauf, About | offen | Texte wortgleich; je eine Scrub-Animation, sonst ruhig |
| 2.10 | Kontakt | offen | Gleiche Felder und derselbe API-Ablauf; Status- und Fehlermeldungen in beiden Sprachen; kein echter Versand im Test |
| 2.11 | Abnahme Startseite | offen | Art-Director-Prüfung ohne offene wichtige Mängel (höchstens 4 Runden); Build grün; Leistungsbudget eingehalten |
| 2.12 | Vorstellen und auf Freigabe warten | offen | Screenshots bei 375/768/1440 in Dark und Light gezeigt |

## Phase 3 – Rest

Verteilt an Subagents. Jeder liest BRIEF.md und DESIGN.md. Nie zwei gleichzeitig an denselben Dateien.

**Nur der Orchestrator ändert:** `app/globals.css`, `app/layout.tsx`, `app/components/**`, `app/i18n/de.ts`, `app/i18n/en.ts`, `app/data/**`, `app/lib/**`, `package.json`, DESIGN.md, PLAN.md. Braucht ein Subagent dort etwas, meldet er es.

| # | Aufgabe | Dateien (exklusiv) | Status | Abnahme |
|---|---|---|---|---|
| 3.1 | Impressum im neuen Stil, DE und EN | `app/(pages)/impressum/**`, `app/en/impressum/**`, `app/i18n/legal-impressum.*` | offen | Gliederung mit Zwischenüberschriften; Text inhaltlich unverändert; URL `/impressum` bleibt |
| 3.2 | Datenschutz im neuen Stil, DE und EN | `app/(pages)/datenschutz/**`, `app/en/datenschutz/**`, `app/i18n/legal-datenschutz.*` | offen | Wie 3.1; Überschrift bricht nicht mitten im Wort |
| 3.3 | 404-Seite | `app/not-found.tsx`, `app/i18n/not-found.*` | offen | Im Stil der Seite, Link zur Startseite, beide Sprachen |
| 3.4 | SEO-Grundlagen | `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.*`, `public/icons/**` | offen | Sitemap mit DE und EN; OG-Bild 1200×630; Favicon und Touch-Icon |
| 3.5 | Mail-Templates zweisprachig | `emails/**`, `app/api/emails/**` | offen | Sprache folgt dem Formular; Schema und Ablauf unverändert; kein echter Versand im Test |
| 3.6 | Gesamtabnahme | – | offen | Alle Seiten durch die Art-Director-Prüfung; Build grün; Lint und Typen sauber |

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

Wird nur auf Zuruf erledigt: echte Inhalte für Impressum und Datenschutz, eigener Mail-Absender bei Resend, Empfängeradresse für Anfragen, Spam-Schutz für das Formular, Umbau des Deployments. Details in BRIEF.md unter „Bekannte Baustellen".
