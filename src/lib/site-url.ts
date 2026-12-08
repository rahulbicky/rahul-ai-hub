/**
 * Canonical production base URL used for SEO metadata, sitemap.xml, and robots.txt.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://rahul-ai-hub.vercel.app";
