# BRIEF – Redesign CliffEleVen / CXI

Stand: 24.12.2026 · Branch `redesign/awards-level` · Status: wartet auf Freigabe (Phase 1 abgeschlossen)

## Ziel

Die Website soll auf den ersten Blick zeigen, dass hier viel Zeit und Geld investiert wurde: ein Scroll-Erlebnis auf dem Niveau von roof.football, eine künstlerische, „Awards"-artige Anmutung und der komplette Kader als Sammelkarten. Auf dem Handy muss sie genauso flüssig laufen wie am Rechner.

Referenz: https://www.roof.football/ – Prinzipien übernehmen, nichts kopieren (kein Code, keine Schrift, keine Bilder, keine Texte, nicht die Eck-Buchstaben-Komposition).

## Was bleibt

- **URLs:** `/`, `/impressum`, `/datenschutz` und die Anker `#leistungen`, `#kader`, `#ablauf`, `#about`, `#kontakt`.
- **Funktionen:** Kontaktformular mit den Feldern `firstname`, `lastname`, `email`, `telephoneNumber`, `message`; Ablauf erst `POST /api/emails/toadmin`, bei Erfolg `POST /api/emails`; zod-Schema in `app/api/emails/schema.ts`; Mail-Templates in `emails/`.
- **Inhalte:** alle Texte der Startseite in der Fassung dieses Branches (du-Form), siehe „Texte" unten. Reihenfolge der Sektionen: Hero, Laufband, Leistungen, Kader, Ablauf, About, Kontakt, Footer.
- **Technik:** Next.js 15 (App Router), React 18, TypeScript, Deployment per GitHub Action bei Push auf `main`.

## Was sich ändern darf

- Layout, Typografie, Farben, Bilder, sämtliche Animationen, CSS-Struktur, Komponentenaufbau.
- Neue Inhalte: Kaderdaten (16 Spieler), englische Fassung unter `/en/…`, Light-Mode, Sprach- und Theme-Umschalter.
- Abhängigkeiten: `framer-motion`, `swiper`, `react-icons`, `zustand` sind ungenutzt und fliegen raus.

## Deine Ideen, sortiert

### Muss

| Idee | Umsetzung |
|---|---|
| Hochwertiges Scroll-Erlebnis wie bei Roof | Ein großer Scroll-Moment im Hero, gekoppelt an die Scrollposition, sonst ruhige Seite |
| Künstlerisch, wie Awards-Seiten | Strenge Farbdisziplin, große Typo, Haarlinien, nummerierte Labels, Schrägschnitt aus dem CXI-Logo |
| Gesamter Kader, übersichtlich | Alle 16 Spieler auf einen Blick als Raster, ohne Klicken oder Wischen |
| Schwarz, Blau als Akzent, Weiß als Zweitakzent | Farbsystem in DESIGN.md; Logo-Blau `#123686` plus helleres Akzentblau für Schwarz |
| Light-Mode | Zweiter Token-Satz mit Umschalter; Hero und Kader-Bühne bleiben in beiden Modi dunkel |
| Deutsch und Englisch | DE auf den bestehenden URLs, EN unter `/en/…`, Umschalter im Header |
| Desktop und Mobile gleich gut, flüssig | Eigene kleinere Bilder fürs Handy, nur `transform`/`opacity`, gleiche Sequenz in vereinfachter Form |
| Hochwertige Spielerbilder aus dem Ordner | Auswahl steht (siehe „Bildmaterial"); einheitliche Behandlung statt Social-Grafiken 1:1 |
| Texte behalten | Texte dieses Branches wörtlich übernehmen |

### Cool

| Idee | Einschätzung |
|---|---|
| Player Cards wie Sammelkarten | Wird der zweite starke Moment. Eure Poster vom 03.04.2026 (großes Gesicht, Riesen-Nachname, Verein gesperrt) sind dafür die Stilvorlage |
| Bilder von Cliff aus Instagram | Für About sehr passend (Vertragsunterschriften mit Mutove, Tebonou, Osei Tutu, Mendes). Instagram liefert aber nur komprimierte 1080er; besser die Originaldateien von Cliff |
| Logo-Moment im Hero | Das CXI-Zeichen setzt sich am Ende der Hero-Sequenz zusammen und dockt im Header an |
| Saison-Zahlen auf den Karten (Tore, Assists) | Nur wenn jemand sie pflegt; sonst veralten sie sichtbar |

### Passt nicht

| Idee | Grund |
|---|---|
| Roof 1:1 nachbauen | Wäre eine Kopie und erkennbar. Wir bauen einen eigenen Moment aus dem CXI-Logo |
| Vollbild-Hero mit einem Querformat-Foto | Es gibt kein Querformat und kein Bild über 1482 px Breite. Lösung: freigestellte Hochformat-Spieler auf dunkler Bühne |
| Social-Grafiken unverändert einsetzen | Jede trägt eingebranntes Logo, oft Datum und Vereinswappen; die Hintergründe (Gelb, Rot, Gold) beißen sich mit Schwarz/Blau |
| Sammelkarten mit Spielstärke-Werten wie im Videospiel | Es gibt keine Daten dafür; erfundene Werte wirken bei einer Beratung unseriös. Karten zeigen nur belegte Fakten |
| Viele kleine Effekte überall, WebGL, Scroll-Hijacking | Kostet Leistung auf dem Handy und verwässert die 1–2 starken Momente |
| Hero und Kader im Light-Mode hell | Die Fotos sind dunkel gegradet; auf Weiß verlieren sie ihre Wirkung |

## Kader – Stand der Daten

Belegt sind 14 von 16 Spielern. Fett = fehlt oder unsicher.

| # | Spieler | Verein | Nr. | Position | Card-Foto |
|---|---|---|---|---|---|
| 1 | Prince Owusu | CF Montréal | 9 | **fehlt** | ja |
| 2 | Kevin Mutove | Borussia Dortmund II | **23 oder 29** | **fehlt** | ja (ideal) |
| 3 | Djayson Mendes | SV Waldhof Mannheim | 35 | **fehlt** | ja (ideal) |
| 4 | Anderson Lucoqui | FC Energie Cottbus | 24 | **fehlt** | ja (Rückenmotiv) |
| 5 | Manchour Tebonou | RB Leipzig | **10 oder 14** | **fehlt** | ja |
| 6 | Khadim Diouf | Salford City **(noch aktuell?)** | 10 | **fehlt** | **nein** |
| 7 | Filip Ilic | 1. FC Bocholt **(vermutet)** | 38 | **fehlt** | ja |
| 8 | Daniel Zormeier **(Vorname vermutet)** | SpVgg Hankofen | 20 | **fehlt** | ja (kein Porträt) |
| 9 | Jason Osei Tutu | SpVgg Greuther Fürth **(I oder II?)** | **fehlt** | **fehlt** | ja |
| 10 | Elijah **(Nachname fehlt)** | Waldhof Mannheim U21 | **fehlt** | **fehlt** | ja (kein Porträt) |
| 11 | Edison Möstl | FC Bayern München (Nachwuchs) | 7 | RB/RW | **nein** (nur Unterschrift-Fotos) |
| 12 | Sidney J. Lopes | SSV Jahn Regensburg | **fehlt** | Mittelfeld | **nein** |
| 13 | Lorik Beciraj | FC Zürich | **fehlt** | **fehlt** | **nein** |
| 14 | Görkem Aksoy | **fehlt** | **fehlt** | **fehlt** | **nein** |
| 15 | **unbekannt** | | | | |
| 16 | **unbekannt** | | | | |

- Quelle 1–10: Dateinamen und Grafiken im Ordner `Photoshop/bearbeitete Bilder/IMAGE`. Quelle 11–14: nur Instagram `@cli11eleven`.
- „Sabitzer" ist kein Spieler, sondern der Name eures Matchday-Templates.
- Die verbindliche Quelle wäre `transfermarkt.de/cli11eleven-sport/beraterfirma/berater/8194` (in beiden Instagram-Bios verlinkt). Sie wurde nicht geöffnet, weil das eine ausdrückliche Freigabe braucht.
- Spieler ohne Foto bekommen eine typografische Karte (Nummer und Name), die bewusst gestaltet ist und nicht nach Platzhalter aussieht.

## Bildmaterial

- 139 JPGs gesichtet, fast alle 1080×1350, leicht weich, alle mit eingebranntem CXI-Logo, etwa die Hälfte mit Datum-und-Wappen-Feld.
- **Beste Hero-Kandidaten:** `12.03.2026_Lucoqui_1080x1350.jpg` (Blau auf Schwarz), `20.03.2026_Mendes.jpg`, `20.03.2026_Osei_1080x1350.jpg`, `14.08.2026_Weekend.jpg` (Tebonou), `04.08.2026_Mutove.jpg`.
- **Beste Card-Quellen:** `04.08.2026_Mutove.jpg`, `04.08.2026_Mendes.jpg`, `04.08.2026_spieler.jpg` (Osei Tutu), `14.08.2026_Logo_filip.jpg`, `12.07.2026_Elijah_New3.jpg`.
- **Saubere Quelle wären die PSDs** (8–147 MB je Motiv, liegen in iCloud): daraus lassen sich Versionen ohne Logo und Datumsfeld exportieren, teils größer. Sie wurden noch nicht geöffnet.
- **Logo:** `Photoshop/PRESETS/CXI_Logo_blue.png` und `CXI_Logo_white.png`, 1329×732 mit Transparenz. Kein SVG vorhanden; wird nachgezeichnet oder aus `LOGOS.psd` exportiert.
- **Bestehende Website-Bilder** (`public/images/`): alle unter 900 px, uneinheitlich, zwei mit Instagram-Punkten im Bild. Werden ersetzt.
- **Rechte:** Viele Motive sind erkennbar Vereins- oder Pressefotos, einzelne Spieler sind minderjährig. Nutzungsrechte und Einwilligungen müssen vor dem Launch geklärt sein.

## Texte

Maßgeblich ist die Fassung dieses Branches (vollständig in `app/page.tsx`, `app/components/Header.tsx`, `app/components/Footer.tsx`, `app/lib/site.js`). Sie unterscheidet sich deutlich von der Live-Seite auf `main`: dort kürzere Texte, gemischte Sie/du-Anrede, kein Ablauf, kein Laufband, Kontakt als Modal.

Offene Textstellen, die das Redesign berührt:
- „12+ Top-Athleten" und „Mehr als 12 Top-Athleten" bei 16 Spielern im Kader.
- „5 Jahre Erfahrung" gegenüber „Since 2016" auf Instagram.
- Kader-Lede „Ein paar Eindrücke aus ihrem Alltag" passt nicht mehr, wenn der ganze Kader gezeigt wird.
- Markenname uneinheitlich: CliffEleVen (Website), Cli11Eleven Sports (Ordner), Cliffeleven Sport Management (Instagram), CXI (Logo).

## Bekannte Baustellen außerhalb des Designs

Nicht Teil des Redesigns, aber vor einem Launch relevant:
- Impressum und Datenschutz bestehen aus Platzhaltern (`[Adresse …]`, `[Telefonnummer]`, `[Datum einfügen]`).
- Mail-Absender ist die Resend-Testadresse `onboarding@resend.dev`; die Bestätigungsmail an Besucher wird damit vermutlich nicht zugestellt (nicht getestet).
- Admin-Mails gehen an eine fest eingetragene Privatadresse statt an Cliff.
- `/api/emails` verschickt ohne Rate-Limit an jede Adresse (Spam-Risiko).
- Kein `metadataBase`, keine Sitemap, kein `robots.txt`; die Live-Domain steht nirgends im Code.

## Vorher-Stand

36 Screenshots bei 375, 768 und 1440 px in `docs/redesign/before/`.
