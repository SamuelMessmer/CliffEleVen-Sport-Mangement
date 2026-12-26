/**
 * Points next/image to the sizes that scripts/images.mjs writes before the
 * build: /images/players/x.webp at 384 px → /img/players/x-384.webp.
 * The dev server uses the originals (the query only keeps the URLs distinct).
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return src.replace(/^\/images\//, "/img/").replace(/\.webp$/, `-${width}.webp`);
}
