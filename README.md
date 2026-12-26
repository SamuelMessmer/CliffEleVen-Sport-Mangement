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

Bilder als `.webp` nach `public/images/` legen; die kleineren Größen entstehen beim Build.

## Online stellen

Alle Konten gehören dem Betreiber der Seite, nicht dem Entwickler (siehe „Übergeben").

1. **Cloudflare:** Konto anlegen, Domain hinzufügen und beim Domain-Anbieter die Nameserver auf Cloudflare umstellen. Vorher prüfen, dass alle DNS-Einträge übernommen sind, vor allem die für E-Mail (MX, SPF, DKIM).
2. **Turnstile** (Spam-Schutz): im Cloudflare-Dashboard ein Widget für die Domain anlegen. Sitekey in `.env.production` eintragen, dort auch die Live-Adresse.
3. **Resend** (Mailversand): Domain bestätigen und einen neuen API-Key nur mit Senderechten anlegen. In `wrangler.jsonc` `MAIL_FROM` auf eine Adresse dieser Domain setzen und `MAIL_TO` auf das Postfach, das die Anfragen bekommt.
4. **Verbinden:** Cloudflare → Workers & Pages → Repository importieren. Name `cliffeleven`, Branch `main`, Build `npm run build`, Deploy `npx wrangler deploy`. Ab dann geht jeder Push auf `main` live.
5. **Geheime Werte:** im Worker unter Settings → Variables and Secrets als *Secret* eintragen: `RESEND_API_KEY` und `TURNSTILE_SECRET_KEY`. Niemals ins Git.
6. **Domain:** im Worker unter Settings → Domains & Routes die Domain als *Custom Domain* hinzufügen. Das SSL-Zertifikat stellt Cloudflare aus.
7. Formular einmal echt testen, danach den alten Server abschalten und in GitHub das Secret `SSH_PRIVATE_KEY` löschen.

## Pflegen

Die ausgelieferten Dateien brauchen keine Updates. Vor inhaltlichen Änderungen `npm update` und `npm audit` ausführen, danach `npm test` und `npm run build`.

Angreifbar sind vor allem die Konten: 2FA bei GitHub, Cloudflare, Resend und dem Domain-Anbieter einschalten.

## Übergeben

Der Betreiber ist Inhaber von Domain, Cloudflare, Resend und GitHub-Repository und zahlt sie selbst. Wer die Seite pflegt, wird nur als Mitglied eingeladen. Zum Ausstieg:

1. GitHub-Repository an den Betreiber übertragen, in Cloudflare die Verbindung zum Repository prüfen.
2. `MAIL_TO` in `wrangler.jsonc` auf das Postfach des Betreibers stellen.
3. API-Key bei Resend und Secret bei Turnstile neu erzeugen und im Worker austauschen.
4. Den eigenen Zugang in Cloudflare, Resend und GitHub entfernen.
