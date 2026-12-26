// Writes the responsive image sizes into public/img (not in git). Runs before
// every build; app/lib/imageLoader.ts builds the matching URLs.
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [256, 384, 640, 828, 1080]; // Keep in sync with next.config.ts.
const SRC = "public/images";
const OUT = "public/img";

await rm(OUT, { recursive: true, force: true });
const all = await readdir(SRC, { recursive: true });
const files = all.filter((f) => f.endsWith(".webp"));
// Other formats would get no sizes and end up as broken images on the site.
const wrong = all.filter((f) => /\.(jpe?g|png|avif|gif)$/i.test(f));
if (wrong.length) throw new Error(`Bitte als .webp speichern: ${wrong.join(", ")}`);

await Promise.all(
  files.map(async (file) => {
    const base = path.join(OUT, file.replace(/\.webp$/, ""));
    await mkdir(path.dirname(base), { recursive: true });
    for (const width of WIDTHS)
      await sharp(path.join(SRC, file)).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${base}-${width}.webp`);
  })
);
console.log(`images: ${files.length} × ${WIDTHS.length} sizes → ${OUT}`);
