# CliffEleVen / CXI – Website

Next.js 15 (App Router), React 18, TypeScript. Deutsch auf den Stamm-URLs, Englisch unter `/en/…`.

## Redesign

- Vor jeder UI-Arbeit lesen: `docs/redesign/BRIEF.md` und `docs/redesign/DESIGN.md`. Aufgaben und Status stehen in `docs/redesign/PLAN.md`.
- Inhalte, URLs und Funktionen bleiben, außer der Auftraggeber sagt etwas anderes.
- Lieber 1–2 starke Momente als viele kleine Effekte.

## Git

- Nicht pushen, mergen oder deployen ohne ausdrückliches OK. Ein Push auf `main` geht sofort live (Cloudflare, siehe README).
- Commits ohne Co-Author-Zeile.

## Code-Regeln

- Farben, Abstände und Schriften nur über die Tokens in `app/globals.css`; jede Änderung in Dark und Light prüfen.
- Kein sichtbarer Text im JSX: alles über `app/i18n/de.ts` und `app/i18n/en.ts`.
- Bewegung nur mit `transform`, `opacity`, `clip-path`; jede Animation braucht eine Variante für `prefers-reduced-motion`.
- Kein `backdrop-filter`, `filter` oder `transform` auf Vorfahren von `position: fixed`-Elementen (zerlegt Overlays).
- Hover nur unter `@media (hover: hover)`.
- Kaderdaten nur aus `app/data/players.ts`; nichts erfinden.

## Hosting

- Statischer Export auf Cloudflare: kein Server-Code in `app/` (keine Route-Handler, Middleware, Server Actions). Server-Logik nur in `worker/`, ohne npm-Pakete.
- Deutsch und Englisch haben eigene Root-Layouts: neue Seiten in `app/(de)/…` und `app/(en)/en/…` anlegen, Inhalt in `app/views/` oder `app/components/`.
- Bilder nur als `.webp` in `public/images/`; Größen erzeugt `scripts/images.mjs`.
- Geheime Werte nur als Secret in Cloudflare; `.env.production` und `wrangler.jsonc` sind öffentlich.

## Arbeiten und Prüfen

- Dev-Server: `npm run dev -- -p 3111`. `npm run build` nicht parallel dazu starten (gleicher `.next`-Ordner).
- `npm test` prüft die Formular-Funktion (ohne Versand), `npm run preview` zeigt den Build wie bei Cloudflare.
- Prüfbreiten: 375, 768, 1440 px.
- Das Kontaktformular im Test nie wirklich absenden – es verschickt echte Mails.
- Der Projektordner liegt in iCloud Drive. Dateien können ausgelagert sein („Operation timed out"): einmal lesen lädt sie nach; `node_modules` bei Problemen mit `npm ci` neu installieren.
