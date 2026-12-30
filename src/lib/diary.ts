import { siteUrl } from "@/lib/site";

export const diaryUrl = `${siteUrl}/diario-dev`;
export const diaryName = "Diário Dev";
export const diaryDescription =
  "Imagens pesadas, animações lentas, erros que atrapalham no Google: problemas comuns em sites, explicados de forma clara.";

/** Declared on every diary page: child `alternates` replaces the parent's. */
export const diaryFeed = {
  "application/rss+xml": [{ url: `${diaryUrl}/feed.xml`, title: diaryName }],
};

export function entryUrl(slug: string) {
  return `${diaryUrl}/${slug}`;
}

export function entryOgImage(slug: string) {
  return `/diario-dev/og/${slug}.png`;
}
