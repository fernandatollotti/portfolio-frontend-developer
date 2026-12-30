import { DiarySectionId } from "@/types";

/** Where each text shows on /diario-dev. Used in the feed and share image; only "profissoes" is a title on the page. */
export const diarySections: Record<DiarySectionId, string> = {
  problemas: "Como os sites funcionam",
  termos: "Termos sem complicação",
  ia: "Estudo de IA",
  profissoes: "Profissões que estão surgindo",
};

/** Kept in the project but out of the site: no page, card, feed or sitemap. Empty the list to show them again. */
export const hiddenSections: DiarySectionId[] = ["termos", "ia", "profissoes"];
