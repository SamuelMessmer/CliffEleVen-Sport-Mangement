# DESIGN – „Flutlicht"

Stand: 24.12.2026 · gilt für alle Seiten · Änderungen nur durch den Orchestrator

## Konzept

Eine schwarze Bühne, auf der die Spieler im blauen Flutlicht stehen. Weiß ist die Kreide: Schrift, Linien, Nummern. Farbe kommt sonst nur aus den Fotos.

Die Formensprache kommt aus dem CXI-Logo: nach rechts geneigt, mit einem langen diagonalen Schnitt durch das X. Dieser **Schrägschnitt** ist das wiederkehrende Motiv – als Bildkante, als Übergang zwischen Szenen, als Kartenecke.

Zwei starke Momente, der Rest ist bewusst ruhig:

1. **Hero-Sequenz „Catch · Your · Dreams."** – drei Worte, drei Spieler, dann setzt sich das CXI-Zeichen zusammen.
2. **Kader-Deck** – 16 Sammelkarten, die beim Einscrollen ausgeteilt werden.

Was wir von der Referenz übernehmen (Prinzipien): ein einziger großer Scroll-Moment, freigestellte Spieler vor getrenntem Hintergrund, natives Scrollen mit geglättetem Fortschritt, Farbdisziplin, redaktionelle Details (Nummern, Haarlinien, kleine Captions), Scrub-Reveals statt Einblend-Animationen, abgespeckte Mobile-Variante.

Was wir nicht übernehmen: Eck-Buchstaben-Komposition, Schrift, Versalien im Fließtext, 11-px-Text auf dem Handy, deaktivierte Textauswahl.

## Farben

Alle Farben nur über Tokens. Kein Hex-Wert in Komponenten.

| Token | Dark (Standard) | Light | Verwendung |
|---|---|---|---|
| `--bg` | `#050608` | `#F4F5F7` | Seitenhintergrund |
| `--surface` | `#0D0F14` | `#FFFFFF` | Karten, Panels, Formular |
| `--surface-2` | `#151821` | `#E9EBF0` | Abgesetzte Flächen, Inputs |
| `--text` | `#F4F5F7` | `#0A0C12` | Fließtext, Headlines |
| `--text-mute` | `#9AA0B4` | `#555C70` | Zweitrangiger Text, Captions |
| `--line` | `rgba(255,255,255,.12)` | `rgba(10,12,18,.14)` | Haarlinien |
| `--accent` | `#2B63FF` | `#123686` | Buttons, aktive Zustände, Linienakzente |
| `--accent-text` | `#7FA2FF` | `#123686` | Akzent in kleiner Schrift |
| `--on-accent` | `#FFFFFF` | `#FFFFFF` | Text auf Akzentfläche |
| `--brand` | `#123686` | `#123686` | Logo-Blau, große Farbflächen, Lichtverläufe |
| `--ok` / `--err` | `#3DDC97` / `#FF6B6B` | `#0E7A4E` / `#C62828` | Formularstatus |

- **Bühnen bleiben dunkel:** Hero und Kader-Bühne nutzen in beiden Modi die Dark-Tokens (Klasse `.stage`). Der Übergang zu hellen Sektionen läuft über eine Schrägkante.
- **Logo:** auf Dunkel die weiße Variante, auf Hell die blaue.
- **Standard ist Dark.** Der Umschalter merkt sich die Wahl; ohne gespeicherte Wahl startet die Seite dunkel, unabhängig vom System.
- **Kontrast:** Fließtext mindestens 7:1, kleine Captions mindestens 4,5:1 in beiden Modi.

## Schrift

Drei Familien, alle über `next/font` selbst gehostet.

| Rolle | Schrift | Einsatz |
|---|---|---|
| Display | **Anton** 400, Versalien | Headlines, Spielernamen. Entspricht den eigenen Postern (MUTOVE, OWUSU) |
| Text und Akzent | **Archivo** variabel (Breite 62–125, Gewicht 100–900, kursiv) | Fließtext in Normalbreite; Rückennummern und Akzente breit, fett, kursiv – das greift die Neigung des Logos auf |
| Label | **IBM Plex Mono** 500, Versalien, Laufweite 0,14em | Nummern, Captions, Eyebrows |

| Stufe | Größe | Zeilenhöhe |
|---|---|---|
| Hero-Wort | `clamp(5rem, 22vw, 20rem)` | 0,82 |
| H2 | `clamp(2.75rem, 7vw, 6.5rem)` | 0,9 |
| H3 | `clamp(1.5rem, 2.4vw, 2.25rem)` | 1,05 |
| Lede | `clamp(1.125rem, 1.4vw, 1.375rem)` | 1,5 |
| Fließtext | `1rem` bis `1.0625rem`, nie unter 16 px | 1,6 |
| Label | `0.75rem` | 1,3 |

- Fließtext nie in Versalien. Maximale Zeilenlänge 62 Zeichen.
- Outline-Schrift (`-webkit-text-stroke`) nur für Display-Größen ab 4rem.
- Die H1 bleibt als ein zusammenhängender Text im DOM („Catch Your Dreams."); die animierten Einzelworte sind Dekoration mit `aria-hidden`.

## Abstände und Raster

- **Basis:** 4 px. Skala `4 8 12 16 24 32 48 64 96 128 200`.
- **Seitenrand:** `clamp(16px, 5vw, 72px)`.
- **Inhaltsbreite:** maximal 1320 px; Bühnen laufen randlos.
- **Raster:** 12 Spalten ab 1024 px, 8 Spalten ab 768 px, 4 Spalten darunter; Spaltenabstand 24 px, mobil 12 px.
- **Sektionsabstand:** `clamp(96px, 14vw, 200px)` oben und unten.
- **Breakpoints:** 768 und 1024 (zusätzlich 1440 als Prüfbreite). Die bisherigen 900/820/640/520 entfallen.
- **Ecken:** keine Rundungen. Stattdessen Schrägschnitt per `clip-path`, Winkel `--slant: 12deg`.
- **Haarlinien:** 1 px in `--line`, über die volle Inhaltsbreite, als Trenner zwischen Zeilen und Sektionen.
- **Sektionskopf:** Nummer und Label in Mono („02 — Kader"), darunter H2, Lede in einer schmalen Spalte (maximal 420 px).
- Maße in `svh`/`lvh` statt `vh`; Safe-Area-Insets beachten.

## Bildbehandlung

- **Hero:** freigestellte Spieler (PNG/WebP mit Transparenz), etwa 120 % der Viewporthöhe, unten angeschnitten. Dahinter ein eigener Hintergrund aus Blau-Schwarz-Verlauf und weichem Lichtkegel.
- **Karten:** einheitlich 3:4, Kopf im oberen Drittel, Spieler auf Schwarz mit blauem Kantenlicht.
- **Grundzustand entsättigt** (Schwarz-Blau-Duotone); die Originalfarbe kommt bei Hover oder im aktiven Zustand. Damit verschwinden die Konflikte der Trikotfarben.
- **Rückennummer** als große Outline-Ziffer hinter dem Spieler.
- **About:** Fotos von Cliff bei Vertragsunterschriften, entsättigt, mit Schrägschnitt.
- **Formate:** AVIF mit WebP-Fallback, zwei Größen je Motiv (mobil und Desktop), feste `width`/`height`. Das erste Hero-Bild mit `fetchpriority="high"`, alles andere lazy.
- **Korn:** leichtes SVG-Rauschen als Overlay, nur ab 1024 px.
- Nie ein Bild mit eingebranntem Datum, Gegnerwappen oder CXI-Logo verwenden.

## Motion

### Grundsätze

- **Natives Scrollen.** Kein Scroll-Hijacking, keine Smooth-Scroll-Bibliothek. Geglättet wird nur der Animationsfortschritt (Lerp 0,18 pro 60-fps-Frame, framerate-unabhängig).
- **Nur `transform`, `opacity` und `clip-path`.** Keine Animation von Layout-Eigenschaften, kein `filter: blur` in Bewegung.
- **Ein rAF-Loop**, der nur läuft, solange eine Bühne im Bild ist und gescrollt wird; er pausiert bei verstecktem Tab.
- **Scrub statt Einblenden:** Reveals hängen an der Scrollposition und laufen rückwärts.
- **Kein `backdrop-filter`, `filter` oder `transform` auf Vorfahren von `position: fixed`-Elementen** (das hat das alte Mobilmenü zerlegt).
- Hover-Effekte nur unter `@media (hover: hover)`; Touch bekommt `:active`.

### Werte

| Zweck | Dauer | Easing |
|---|---|---|
| Mikro (Hover, Fokus, Umschalter) | 150–250 ms | `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| Reveal (zeitbasiert, Fallback) | 700–900 ms, Staffelung 60–80 ms | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Menü-Overlay | 500 ms | `cubic-bezier(0.65, 0, 0.35, 1)` |
| Scrub-Übergänge | 5 % der Spur | Smoothstep |

### Moment 1 – Hero-Sequenz

Spur 420svh (mobil 340svh) mit Sticky-Bühne von 100lvh. Fortschritt `p` von 0 bis 1:

| p | Was passiert |
|---|---|
| 0,00–0,22 | „CATCH" riesig hinter Spieler 1; Caption mit Name, Verein, Nummer |
| 0,22–0,44 | Schrägschnitt wischt durch; „YOUR" als Outline, Spieler 2 |
| 0,44–0,66 | Schrägschnitt; „DREAMS.", Spieler 3 |
| 0,66–0,85 | Die drei Worte sammeln sich links zur Headline; Copy und beide Buttons erscheinen; Spieler dunkelt ab |
| 0,85–1,00 | Das CXI-Zeichen setzt sich mittig zusammen, verkleinert sich und dockt im Header an |

- Über alle Szenen läuft eine durchgehende, minimale Kamerafahrt: Hintergrund Skalierung 1,03 → 1,0, Spieler 1,0 → 1,03 und leicht nach oben.
- Rechts eine schmale Fortschrittsskala (01–03), unten ein Scroll-Hinweis, der bei p = 0,6 verschwindet.
- Der Kontakt-Button im Header ist von Anfang an sichtbar; nur das Logo wartet auf das Andocken.
- **Desktop zusätzlich:** Maus-Parallax (Hintergrund ±18 px gegenläufig, Spieler ±8 px), Korn.
- **Mobil:** gleiche Sequenz, kleinere Bilder (maximal 900 px hoch), Spieler 105lvh, kein Parallax, kein Korn.
- **Reduzierte Bewegung:** keine Spur, kein Pinning. Statische Komposition in 100svh mit fertiger Headline, einem Spieler und dem Logo im Header.

### Moment 2 – Kader-Deck

- **Raster:** 4 Spalten ab 1024 px (4×4, alle 16 ohne Interaktion sichtbar), 3 Spalten ab 768 px, 2 Spalten darunter.
- **Karte:** Laufnummer 01–16 oben links, Outline-Rückennummer hinter dem Spieler, unten Nachname in Anton, darunter Verein und Position in Mono, eine Ecke schräg geschnitten.
- **Austeilen:** Beim Einscrollen kommen die Karten zeilenweise aus einem Stapel: von unten, leicht gedreht (±3°), gestaffelt, an den Scroll gekoppelt. Mobil zeitbasiert pro Zeile.
- **Hover (Maus):** Farbe kehrt zurück, Neigung bis 6° zum Zeiger, blaues Kantenlicht folgt dem Zeiger, Nummer füllt sich.
- **Antippen/Klick:** Die Karte öffnet sich zu einem Detailblatt (Dialog): großes Bild, Fakten, vor/zurück durch den Kader, Escape und Wischen schließen, Fokus bleibt im Dialog.
- **Ohne Foto:** typografische Karte aus Nummer und Name auf Blauverlauf.
- **Reduzierte Bewegung:** Karten stehen sofort im Raster, kein Neigen.

### Ruhige Sektionen

- **Laufband:** gerade, schmal, langsam, zwischen zwei Haarlinien. Keine Schrägstellung mehr.
- **Leistungen:** vier nummerierte Zeilen (01–04) mit Haarlinien; das Bild links öffnet sich per Schrägschnitt, während es durchs Bild läuft.
- **Ablauf:** drei Schritte nebeneinander; eine Linie zeichnet sich mit dem Scroll von 1 nach 3.
- **About:** großes Zitat, Porträt mit Schrägschnitt, schmaler Streifen mit Unterschrift-Fotos.
- **Kontakt:** gleiche Felder, größere Schrift, Inputs mit Unterlinie, klarer Fokusrahmen.
- **Footer:** „#Dreamcatcher" über die volle Breite, „#Dream" als Outline, „catcher" gefüllt in der Akzentfarbe, an die Breite angepasst (kein Abschneiden).
- **Menü mobil:** vollflächiges Overlay von rechts, nummerierte Punkte in Anton, darunter Sprach- und Theme-Umschalter.

## Technik

- **Animation:** eigener kleiner Hook `useStage` (`app/lib/useStage.ts`), der pro Bühne den geglätteten Fortschritt als CSS-Variablen setzt; die Choreografie steht im CSS. IntersectionObserver für zeitbasierte Reveals. Keine Animationsbibliothek.
- **Struktur:** Sektionen als eigene Komponenten unter `app/components/sections/`; nur was interagiert, ist Client Component.
- **Daten:** `app/data/players.ts` (typisiert): `slug`, `first`, `last`, `position`, `club`, `nation`, optional `number`, `image`.
- **Sprachen:** Wörterbücher `app/i18n/de.ts` und `app/i18n/en.ts`; kein sichtbarer Text im JSX. DE auf den bestehenden URLs, EN unter `/en/…`, `hreflang` gesetzt.
- **Theme:** `data-theme` am `<html>`, Inline-Script vor dem ersten Paint gegen Flackern, `theme-color` je Modus.
- **Styles:** Tokens und Basis in `app/globals.css`, je Sektion eine eigene CSS-Datei unter `app/components/sections/` (BEM-Klassen, keine CSS-Module). Tailwind ist entfernt.

## Leistungsbudget

| Messgröße | Ziel |
|---|---|
| LCP (Mittelklasse-Handy, 4G) | unter 2,5 s |
| CLS | unter 0,02 |
| Startseite gesamt | unter 2,0 MB Desktop, unter 1,2 MB mobil |
| Hero-Bild | unter 180 KB mobil, unter 350 KB Desktop |
| Scrollen | 60 fps, keine Layout-Arbeit im Scroll-Handler |
| Konsole | keine Fehler, keine Warnungen |

## Barrierefreiheit

- Skip-Link, sichtbarer Fokus überall, Fokus-Falle in Menü und Kartendialog.
- Alle Animationen haben eine Variante für `prefers-reduced-motion`.
- Raster und Dialog per Tastatur bedienbar; Karten sind Buttons mit sprechendem Namen.
- Pflichtfelder gekennzeichnet, Fehlermeldungen am Feld.
