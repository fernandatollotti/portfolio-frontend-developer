import { ExperienceItem } from "@/types";

/** Timeline baseada no histórico real do LinkedIn. Datas e empresas conferidas em dezembro de 2026. */
export const experience: ExperienceItem[] = [
  {
    id: "mackenzie",
    year: "2026 – atual",
    type: "education",
    title: "Análise e Desenvolvimento de Sistemas",
    org: "Universidade Presbiteriana Mackenzie",
    description:
      "Graduação em andamento: lógica de programação, desenvolvimento web e engenharia de software.",
  },
  {
    id: "webgui",
    year: "2025 – atual",
    type: "work",
    title: "Web Developer",
    org: "Webgui",
    description:
      "Desenvolvo e mantenho sites de vários clientes da empresa. No dia a dia, falo direto com clientes e equipe para entender cada pedido, corrigir o que precisa e entregar no prazo.",
  },
  {
    id: "crp-manga",
    year: "2023 – 2024",
    type: "work",
    title: "Gestão de Projetos Digitais",
    org: "CRP Mango",
    description:
      "Cuidei de vários projetos e sistemas ao mesmo tempo, fazendo a ponte entre clientes e time técnico. Aprendi a organizar prioridades e a enxergar um problema antes de ele virar atraso.",
  },
  {
    id: "wa3",
    year: "2021 – 2023",
    type: "work",
    title: "Desenvolvedora WordPress & PHP Júnior",
    org: "Agência WA3 — Marketing e Comunicação",
    description:
      "Onde aprendi o ofício: sites em WordPress e PHP para clientes da agência, da criação à manutenção.",
    tech: ["WordPress", "PHP"],
  },
  {
    id: "agicom",
    year: "2018 – 2019",
    type: "work",
    title: "Estagiária",
    org: "Agicom Metadata",
    description:
      "Primeiro contato com projetos digitais: cronogramas, levantamento de requisitos e reuniões de briefing com clientes.",
  },
  {
    id: "metodista",
    year: "2017 – 2019",
    type: "education",
    title: "Tecnólogo em Produção Multimídia",
    org: "Universidade Metodista de São Paulo",
    description:
      "Design gráfico, animação, criação de sites, vídeo e modelagem 3D.",
  },
];
