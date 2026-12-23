import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "criacao",
    number: "01",
    title: "Criação de sites",
    description:
      "Quem pesquisa a sua empresa só encontra o Instagram, ou não encontra nada? Crio o seu site do zero. Cuido do layout, da organização do conteúdo junto com você, da publicação e do cadastro no Google. Depois da entrega, você me pede as mudanças e eu faço.",
    idealFor: "Empresas e profissionais que ainda não têm site",
    icon: "layout",
  },
  {
    id: "recriacao",
    number: "02",
    title: "Recriação de sites",
    description:
      "Seu site demora para abrir, quebra no celular ou você evita mandar o link para alguém? Eu refaço com visual novo e cuido dos endereços antigos, para preservar o que ele já conquistou no Google.",
    idealFor: "Quem tem um site antigo, lento ou difícil de atualizar",
    icon: "refresh",
  },
  {
    id: "manutencao",
    number: "03",
    title: "Manutenção e evolução",
    description:
      "Para quem tem site e nenhuma pessoa técnica por perto. Corrijo o que quebrou, mantenho tudo atualizado e crio páginas novas quando precisar, inclusive em WordPress.",
    idealFor: "Quem precisa de suporte contínuo para o site",
    icon: "wrench",
  },
  {
    id: "qa",
    number: "04",
    title: "QA e testes de interface",
    description:
      "Antes de lançar, testo tudo no celular, no computador e em vários navegadores. Você recebe a lista do que precisa de ajuste, e eu confiro de novo depois de corrigido.",
    idealFor: "Projetos prestes a lançar ou times sem QA dedicado",
    icon: "check",
  },
];
