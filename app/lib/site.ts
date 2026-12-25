/**
 * Public address of the site, without a trailing slash. The live domain is
 * not stored in the code: set NEXT_PUBLIC_SITE_URL in the deployment.
 * Without it, absolute URLs (sitemap, Open Graph) point to localhost.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
