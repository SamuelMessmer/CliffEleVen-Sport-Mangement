# CliffEleVen – Website

Next.js, exportiert als fertige Dateien. Im Betrieb läuft kein Next.js-Server: Cloudflare liefert den Ordner `out/` aus. Der einzige Code, der bei Aufrufen läuft, ist `worker/index.ts` für das Kontaktformular, ohne Fremdpakete.

## Arbeiten

| Befehl | Zweck |
|---|---|
| `npm install` | einmalig nach dem Klonen |
| `npm run dev` | Entwicklung auf http://localhost:3000 (ohne Formular) |
| `npm test` | prüft die Formular-Funktion, verschickt nichts |
| `npm run build` | baut die Seite nach `out/` |
| `npm run preview` | zeigt den Build wie bei Cloudflare, mit Formular (vorher `.dev.vars.example` nach `.dev.vars` kopieren) |

Der echte Turnstile-Sitekey gilt nur auf der Live-Domain. Um das Formular in der Vorschau zu testen, vorher mit dem Test-Key bauen: `NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000BB npm run build`.

Bilder als `.webp` nach `public/images/` legen; die kleineren Größen entstehen beim Build.

## Online stellen

Domain, Cloudflare und Resend laufen auf den Betreiber der Seite, das GitHub-Repository auf den Entwickler (siehe „Zuständigkeiten").

1. **Cloudflare:** Konto des Betreibers anlegen und die Domain dort unter Domain Registration registrieren. Damit sind Nameserver und DNS schon richtig eingestellt. (Liegt die Domain woanders: in Cloudflare hinzufügen, DNS-Einträge samt E-Mail prüfen, dann die Nameserver umstellen.)
2. **Turnstile** (Spam-Schutz): im Cloudflare-Dashboard ein Widget für die Domain anlegen. Sitekey in `.env.production` eintragen, dort auch die Live-Adresse.
3. **Resend** (Mailversand): Domain bestätigen und einen neuen API-Key nur mit Senderechten anlegen. In `wrangler.jsonc` `MAIL_FROM` auf eine Adresse dieser Domain setzen und `MAIL_TO` auf das Postfach, das die Anfragen bekommt.
4. **Verbinden:** Cloudflare → Workers & Pages → Repository importieren. Der Entwickler meldet sich dafür einmal bei GitHub an und gibt nur dieses eine Repository frei. Name `cliffeleven`, Branch `main`, Build `npm run build`, Deploy `npx wrangler deploy`. Ab dann geht jeder Push auf `main` live.
5. **Geheime Werte:** im Worker unter Settings → Variables and Secrets als *Secret* eintragen: `RESEND_API_KEY` und `TURNSTILE_SECRET_KEY`. Niemals ins Git.
6. **Domain:** im Worker unter Settings → Domains & Routes die Domain als *Custom Domain* hinzufügen. Das SSL-Zertifikat stellt Cloudflare aus.
7. Formular einmal echt testen und in GitHub das alte Secret `SSH_PRIVATE_KEY` löschen.

## Pflegen

Die ausgelieferten Dateien brauchen keine Updates. Vor inhaltlichen Änderungen `npm update` und `npm audit` ausführen, danach `npm test` und `npm run build`.

Angreifbar sind vor allem die Konten: 2FA bei GitHub, Cloudflare, Resend und dem Domain-Anbieter einschalten.

## Zuständigkeiten

| | Inhaber |
|---|---|
| Domain, Cloudflare, Resend, Postfach für Anfragen | Betreiber |
| GitHub-Repository | Entwickler |

Die Seite läuft auch dann weiter, wenn die Verbindung zum Repository getrennt wird; nur neue Änderungen gehen dann nicht mehr online. Damit der Betreiber nicht vom Entwickler abhängt, bekommt er eine Kopie des Codes (ZIP oder Lesezugriff).

Wenn der Entwickler aussteigt: seinen Zugang in Cloudflare und Resend entfernen, dann den API-Key bei Resend und das Secret bei Turnstile neu erzeugen und im Worker austauschen.
