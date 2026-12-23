import { profile } from "@/data/profile";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fernandatollotti.com.br";

// Same GA4 property as the previous site, so visit history carries over.
export const gaId = process.env.NEXT_PUBLIC_GA_ID ?? "G-HME1HCRWZX";

/**
 * Date the site's content last changed, used as <lastmod> in the sitemap.
 * Update it whenever page text changes — a build-time date would tell Google every
 * page changed on every deploy, which makes lastmod meaningless.
 */
export const contentUpdatedAt = new Date("2026-12-22");

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: profile.seoTitle,
};
