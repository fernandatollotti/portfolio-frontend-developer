export interface DiaryCareer {
  name: string;
  does: string;
  fits: string;
  /** Entry about this career. The link only shows when that entry is on the site. */
  entrySlug?: string;
  source?: { label: string; href: string };
}

export const diaryCareers: DiaryCareer[] = [
  {
    name: "Forward Deployed Engineer",
    does: "Programa junto do cliente: entende o problema, constrói a solução e acompanha o uso.",
    fits: "quem gosta de código e de conversa.",
    entrySlug: "forward-deployed-engineer-o-que-e",
  },
  {
    name: "Engenheiro de IA",
    does: "Leva a inteligência artificial para dentro de um produto e cuida para que ela continue funcionando.",
    fits: "quem já desenvolve sistemas e quer trabalhar com dados e modelos.",
    source: {
      label: "A que mais cresce em 2026",
      href: "https://convergenciadigital.com.br/mercado/engenheiro-de-inteligencia-artificial-a-profissao-mais-buscada-pelo-mercado-nacional-em-2026/",
    },
  },
  {
    name: "Especialista em governança de IA",
    does: "Define regras para o uso de IA na empresa, avalia riscos e protege dados sensíveis.",
    fits: "quem vem de direito, compliance ou tecnologia.",
    source: {
      label: "Por que as empresas procuram",
      href: "https://sbtnews.sbt.com.br/noticia/economia/6-carreiras-que-surgiram-com-o-avanco-da-ia-e-pagam-bem",
    },
  },
];
