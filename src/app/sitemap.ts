import type { MetadataRoute } from "next";
import { siteUrl, contentUpdatedAt } from "@/lib/site";
import { servicePages } from "@/data/servicePages";
import { diaryEntries, entryUpdatedAt } from "@/data/diary";
import { diaryUrl, entryUrl } from "@/lib/diary";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: contentUpdatedAt,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...servicePages.map((page) => ({
      url: `${siteUrl}/servicos/${page.slug}`,
      lastModified: contentUpdatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: diaryUrl,
      lastModified: diaryEntries.map(entryUpdatedAt).sort().at(-1),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...diaryEntries.map((entry) => ({
      url: entryUrl(entry.slug),
      lastModified: entryUpdatedAt(entry),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    {
      url: `${siteUrl}/politica-de-privacidade`,
      lastModified: contentUpdatedAt,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
