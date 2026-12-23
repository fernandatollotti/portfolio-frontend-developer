import { TechnologyGroup } from "@/types";

/** Freely add/remove items — this list renders as simple tags, no proficiency bars. */
export const technologyGroups: TechnologyGroup[] = [
  {
    id: "front-end",
    title: "Front-end",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  { id: "back-end", title: "Back-end", items: ["Node.js", "PHP", "Supabase", "PostgreSQL"] },
  { id: "ferramentas", title: "Ferramentas", items: ["Git", "GitHub", "Figma"] },
];
