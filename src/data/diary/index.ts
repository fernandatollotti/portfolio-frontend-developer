import { DiaryEntry, DiaryGap, DiaryResult } from "@/types";
import { hiddenSections } from "./sections";
import { reviewingAiCodeEntry } from "./como-revisar-codigo-gerado-por-ia";
import { animationEntry } from "./animacao-deixa-site-lento";
import { canonicalEntry } from "./o-que-e-url-canonica";
import { slowImagesEntry } from "./imagens-deixam-site-lento";
import { forwardDeployedEntry } from "./forward-deployed-engineer-o-que-e";
import { backEndEntry } from "./front-end-e-back-end";
import { responsiveEntry } from "./o-que-e-site-responsivo";
import { domainEntry } from "./dominio-e-hospedagem-diferenca";
import { apiEntry } from "./o-que-e-api";
import { cacheEntry } from "./o-que-e-cache";

const allEntries: DiaryEntry[] = [
  reviewingAiCodeEntry,
  animationEntry,
  canonicalEntry,
  slowImagesEntry,
  forwardDeployedEntry,
  backEndEntry,
  responsiveEntry,
  domainEntry,
  apiEntry,
  cacheEntry,
];

/** Drafts show in development and in test builds made with INCLUDE_DRAFTS=1. */
const showDrafts = process.env.NODE_ENV !== "production" || process.env.INCLUDE_DRAFTS === "1";

function isHidden(entry: DiaryEntry) {
  return hiddenSections.includes(entry.section);
}

/** Newest first. */
export const diaryEntries = allEntries
  .filter((entry) => !isHidden(entry) && (showDrafts || !entry.draft))
  .sort((a, b) => b.number - a.number);

export function isGap(value: DiaryResult | DiaryGap): value is DiaryGap {
  return "gap" in value;
}

function hasGaps(entry: DiaryEntry) {
  return (
    isGap(entry.before) ||
    isGap(entry.now) ||
    entry.sections.some((section) => section.blocks.some((block) => block.type === "gap"))
  );
}

// Stop the build rather than publish an unfinished text or an empty page.
for (const entry of allEntries) {
  if (!entry.draft && hasGaps(entry)) {
    throw new Error(`Diário Dev: "${entry.slug}" está com draft: false, mas ainda tem lacunas (gap).`);
  }

  // A published text can't link to a draft or hidden one: the page wouldn't exist on the site.
  const draftLink = allEntries.find(
    (other) => (other.draft || isHidden(other)) && JSON.stringify(entry.sections).includes(`(/diario-dev/${other.slug})`)
  );
  if (!entry.draft && !isHidden(entry) && draftLink) {
    throw new Error(`Diário Dev: "${entry.slug}" tem um link para "${draftLink.slug}", que é rascunho ou está oculto.`);
  }
}
if (diaryEntries.length === 0) {
  throw new Error(
    "Diário Dev: nenhuma entrada publicada. Complete as lacunas de uma entrada e use draft: false. Para testar com rascunhos, use INCLUDE_DRAFTS=1."
  );
}

export function getEntry(slug: string) {
  return diaryEntries.find((entry) => entry.slug === slug);
}

export function entryUpdatedAt(entry: DiaryEntry) {
  return entry.updatedAt ?? entry.publishedAt;
}

/** "2026-12-28" → full date with the Brasília offset, as search engines recommend. */
export function isoDateTime(date: string) {
  return `${date}T09:00:00-03:00`;
}

/** Rough reading time at 200 words per minute, never below one minute. */
export function entryReadingMinutes(entry: DiaryEntry) {
  const text = [
    entry.summary,
    ...[entry.before, entry.now].map((value) => (isGap(value) ? "" : value.text)),
    ...entry.sections.flatMap((section) => [
      section.heading,
      ...section.blocks.flatMap((block) => {
        if (block.type === "list") return block.items;
        if (block.type === "paragraph" || block.type === "quote") return [block.text];
        return [];
      }),
    ]),
  ]
    .join(" ")
    .replace(/\]\([^)]*\)/g, "");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
