// Runs after `next build`: turns the two exported 404 pages into the 404.html
// files Cloudflare looks for (the nearest one up the folder tree is served).
import { rename, rm } from "node:fs/promises";

for (const [from, to] of [
  ["out/seite-nicht-gefunden", "out/404"],
  ["out/en/page-not-found", "out/en/404"],
]) {
  await rename(`${from}.html`, `${to}.html`);
  await rm(`${from}.txt`, { force: true });
}

for (const name of ["NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_TURNSTILE_SITE_KEY"])
  if (!process.env[name]) console.warn(`⚠ ${name} fehlt – siehe README, Abschnitt „Online stellen".`);
