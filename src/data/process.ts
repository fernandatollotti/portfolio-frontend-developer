import { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    id: "conversa",
    number: "01",
    title: "Conversa",
    description:
      "Você me conta pelo WhatsApp o que faz e para quem. Eu digo com sinceridade se um site faz sentido agora.",
  },
  {
    id: "proposta",
    number: "02",
    title: "Proposta",
    description: "Escopo, prazo e valor por escrito, antes de qualquer trabalho começar.",
  },
  {
    id: "conteudo",
    number: "03",
    title: "Conteúdo",
    description:
      "Você me manda fotos e informações. Se ainda não tiver texto, a gente organiza junto o que cada página precisa dizer.",
  },
  {
    id: "primeira-versao",
    number: "04",
    title: "Primeira versão",
    description:
      "Você vê o site funcionando num link de teste, abre no seu celular e pede os ajustes. O site atual, se existir, continua no ar.",
  },
  {
    id: "publicacao",
    number: "05",
    title: "Publicação",
    description:
      "Coloco no ar, cadastro no Google Search Console e te mostro como acompanhar as visitas.",
  },
];
