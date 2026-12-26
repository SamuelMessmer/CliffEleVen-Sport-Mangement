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

Quelle: Transfermarkt-Profil der Agentur (`transfermarkt.de/cli11eleven-sport/beraterfirma/berater/8194`), geprüft am 24.12.2026. Dort stehen genau 16 Spieler. Die Daten liegen in `app/data/players.ts`.

| # | Spieler | Verein | Position | Nr. |
|---|---|---|---|---|
| 1 | Prince Owusu | CF Montréal | Mittelstürmer | 9 |
| 2 | Anderson Lucoqui | FC Energie Cottbus | Linker Verteidiger | 24 |
| 3 | Kevin Mutove | Borussia Dortmund II | Mittelstürmer | – |
| 4 | Djayson Mendes | SV Waldhof Mannheim | Linker Verteidiger | 35 |
| 5 | Filip Ilic | 1. FC Bocholt | Defensives Mittelfeld | 38 |
| 6 | Jason Osei-Tutu | SpVgg Greuther Fürth II | Mittelstürmer | – |
| 7 | Manchour Tebonou | RB Leipzig U17 | Offensives Mittelfeld | – |
| 8 | Daniel Zormeier | SpVgg Hankofen-Hailing | Zentrales Mittelfeld | 20 |
| 9 | Terry Asare | SSV Reutlingen 05 | Rechtes Mittelfeld | – |
| 10 | Elijah Rohr | SV Waldhof Mannheim U21 | Innenverteidiger | – |
| 11 | Khadim Diop | Charlotte 49ers | Offensives Mittelfeld | – |
| 12 | Chinedu Jibunor | Borussia Dortmund U17 | Mittelfeld | – |
| 13 | Lorik Beciraj | FC Zürich U19 | Innenverteidiger | – |
| 14 | Sidney Jose Lopes | SSV Jahn Regensburg U19 | Rechtes Mittelfeld | – |
| 15 | Görkem Aksoy | SpVgg Bayreuth U19 | Mittelfeld | – |
| 16 | Edison Möstl | FC Bayern München | Rechter Verteidiger / Rechtsaußen | – |

- Rückennummern stammen aus euren eigenen Grafiken und sind nur gesetzt, wo sie eindeutig sind. Die Karte zeigt deshalb groß das Positionskürzel, die Nummer nur im Detailblatt.
- **Entschieden am 26.12.2026 (Cliff):** Kevin Njie ist raus, Edison Möstl (FC Bayern München, Unterschrift am 13.12.2026) ist drin. Möstl steht nicht bei Transfermarkt; die Position (RB/RW) stammt aus dem Instagram-Beitrag der Agentur vom 18.11.2026, die Nationalität fehlt noch und wird weggelassen.
- **Zu klären:** Eure Grafiken nennen „Khadim Diouf, Salford City", Transfermarkt „Khadim Diop, Charlotte 49ers" – übernommen ist Transfermarkt.
- „Sabitzer" ist kein Spieler, sondern der Name eures Matchday-Templates.
- Spieler ohne Foto bekommen eine typografische Karte (Positionskürzel und Name), die bewusst gestaltet ist und nicht nach Platzhalter aussieht.

## Feedback von Cliff (26.12.2026)

- **Hero:** bleibt unverändert (Lucoqui, Mutove, Mendes). Prince Owusu kommt als Aushängeschild in Section 1 „Was dich erwartet", anstelle des Schwarz-Weiß-Bilds von Mutove.
- **About:** Zitat kürzer und in Wir-Form („Unser Ziel: …"); neuer Absatz zur familiären Arbeitsweise, Familien mit an Bord; Bild von der Unterschrift mit Familie.
- **About, dritte Runde:** Der Text stammt jetzt wörtlich vom Kunden (Familienunternehmen, Unterstützung auf und neben dem Platz, da sein, wenn es nicht läuft). Zitat: „Dein Traum ist unser Ziel." Collage: Unterschrift mit Familie und Cliff mit Prince Owusu; das Bild mit Jason Osei-Tutu ist raus.
- **Kader:** Njie raus, Möstl rein. Jede Karte zeigt ein Foto mit Hintergrund, keine Freisteller. Quelle ist `Photoshop/bearbeitete Bilder/IMAGE/`, nur wenn dort nichts liegt Instagram `cli11eleven`.
- **Footer:** große Zeile „#Dreamcatcher" statt „Catch your dreams" (Cliffs Hashtag auf Instagram), zweifarbig.
- **Zahlen und Reichweite (zweite Runde, 26.12.2026):** mehr als 10 Jahre Erfahrung statt 5; die Agentur arbeitet nicht nur in Europa (Owusu spielt in der MLS), deshalb „Europa & MLS" bzw. „Europa und Nordamerika" statt „ganz Europa"; statt „12+ Top-Athleten" die echte Kadergröße, die aus `players.ts` kommt (Platzhalter `{count}` in den Wörterbüchern).
- **Texte (zweite Runde):** „bahnbrechende Chancen" in Section 1; „Fokus: Deine Entwicklung"; neue Kader-Einleitung (Überblick über alle Spieler, kein „Alltag"); About-Text bescheidener und direkter. Der About-Text ist ein Vorschlag und wartet auf Cliffs Freigabe.
- **Kader (zweite Runde):** keine laufenden Nummern auf den Karten und kein Zähler im Detailblatt; kein Spieler soll wie höher gereiht wirken.
- **About-Bilder (zweite Runde):** drittes Bild mit Cliff und Prince Owusu (Trikotübergabe CF Montréal), vom Auftraggeber geliefert.
- **Offen:** Ein Owusu-Motiv aus dem Spiel gegen Messi liegt weder im Photoshop-Ordner noch in den öffentlich sichtbaren Instagram-Beiträgen. Die Fotos für Jibunor und Lopes hat der Auftraggeber am 26.12.2026 geliefert.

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
- „12+ Top-Athleten" und „Mehr als 12 Top-Athleten" bei 16 Spielern im Kader. (Erledigt am 26.12.2026: echte Kadergröße.)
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
