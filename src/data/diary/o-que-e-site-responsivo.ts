import { DiaryEntry } from "@/types";
import { coverWriting } from "./photos";

export const responsiveEntry: DiaryEntry = {
  number: 7,
  slug: "o-que-e-site-responsivo",
  section: "termos",
  draft: true,
  title: "Site responsivo: o que é e como testar o seu",
  seoTitle: "O que é site responsivo e como testar",
  description: "Site responsivo se ajusta a qualquer tela. Veja como testar o seu em poucos minutos, sem instalar nada, e o que olhar primeiro.",
  publishedAt: "2026-12-29",
  cover: coverWriting,
  phrase: "O site não é responsivo.",
  summary: "Um site responsivo se ajusta ao tamanho da tela. No celular, o texto continua legível, os botões cabem no dedo e nada sai para o lado.",
  before: {
    text: "“O site não é responsivo.”"
  },
  now: {
    text: "No celular, a página não se ajusta e fica difícil de ler ou de usar."
  },
  sections: [
    {
      heading: "Abrir no celular não basta",
      blocks: [
        {
          type: "paragraph",
          text: "Quase todo site abre no celular. A questão é como. Se a pessoa precisa dar zoom para ler ou arrastar a tela para o lado, o site só foi encolhido."
        },
        {
          type: "paragraph",
          text: "Um site responsivo muda de organização. Três colunas viram uma, o menu se recolhe e a foto acompanha a largura da tela."
        }
      ]
    },
    {
      heading: "O Google também olha o celular",
      blocks: [
        {
          type: "paragraph",
          text: "O Google usa a versão para celular de um site para decidir como ele aparece na busca, [segundo a própria documentação](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=pt-br). Se um conteúdo importante só existe no computador, ele pode ficar de fora."
        },
        {
          type: "quote",
          text: "A versão do celular não é a versão menor. Para o Google, é a principal."
        }
      ]
    },
    {
      heading: "Teste no seu celular",
      blocks: [
        {
          type: "list",
          items: [
            "**Leia sem dar zoom:** o texto está confortável?",
            "**Tente arrastar para o lado:** a página não deveria se mexer.",
            "**Use só o polegar:** dá para apertar cada botão sem acertar o vizinho?",
            "**Preencha o formulário:** o teclado cobre o campo ou o botão de enviar?",
            "**Vire o aparelho:** a página se ajusta na horizontal?"
          ]
        }
      ]
    },
    {
      heading: "Teste no computador",
      blocks: [
        {
          type: "paragraph",
          text: "Abra o site e diminua a largura da janela aos poucos. Preste atenção no momento em que algo quebra. Muitos problemas aparecem no meio do caminho, em tamanhos de tablet, e não no celular."
        }
      ]
    }
  ],
  sources: [
    {
      label: "Google: indexação que prioriza dispositivos móveis",
      href: "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=pt-br"
    }
  ]
};
