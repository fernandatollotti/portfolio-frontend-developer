import { profile } from "@/data/profile";
import { diaryEntries, isoDateTime } from "@/data/diary";
import { diarySections } from "@/data/diary/sections";
import { diaryDescription, diaryName, diaryUrl, entryUrl } from "@/lib/diary";

export const dynamic = "force-static";

function escapeXml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function GET() {
  const items = diaryEntries
    .map(
      (entry) => `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${entryUrl(entry.slug)}</link>
      <guid isPermaLink="true">${entryUrl(entry.slug)}</guid>
      <description>${escapeXml(entry.description)}</description>
      <category>${escapeXml(diarySections[entry.section])}</category>
      <pubDate>${new Date(isoDateTime(entry.publishedAt)).toUTCString()}</pubDate>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${diaryName} | ${profile.name}`)}</title>
    <link>${diaryUrl}</link>
    <description>${escapeXml(diaryDescription)}</description>
    <language>pt-BR</language>
    <atom:link href="${diaryUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
