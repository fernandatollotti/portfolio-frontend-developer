import { DiaryEntry } from "@/types";
import { coverDesk } from "./photos";

export const backEndEntry: DiaryEntry = {
  number: 6,
  slug: "front-end-e-back-end",
  section: "termos",
  draft: true,
  title: "Front-end e back-end: qual é a diferença?",
  seoTitle: "Front-end e back-end: a diferença",
  description: "Front-end é o que aparece na tela. Back-end é o que acontece por trás. Veja a diferença com um exemplo simples e saiba relatar um erro.",
  publishedAt: "2026-12-29",
  cover: coverDesk,
  phrase: "O erro é no back-end.",
  summary: "Front-end é a parte do site que você vê e usa. Back-end é a parte que trabalha escondida: guarda dados, aplica regras e envia mensagens. Um formulário de contato precisa das duas.",
  before: {
    text: "“O erro é no back-end.”"
  },
  now: {
    text: "A tela está funcionando. O que falhou foi a parte que ninguém vê."
  },
  sections: [
    {
      heading: "Um formulário explica tudo",
      blocks: [
        {
          type: "paragraph",
          text: "Pense no formulário de contato de um site:"
        },
        {
          type: "list",
          items: [
            "**Front-end:** os campos, o botão, as cores e o aviso de que falta preencher o e-mail.",
            "**Back-end:** receber a mensagem, conferir os dados, guardar e enviar para a caixa de entrada da empresa."
          ]
        },
        {
          type: "paragraph",
          text: "Se o botão não aparece no celular, o problema costuma estar no front-end. Se a tela diz \"enviado\", mas nada chega, o caminho costuma ser o back-end."
        }
      ]
    },
    {
      heading: "Por que isso importa para você",
      blocks: [
        {
          type: "paragraph",
          text: "Saber de que lado está o erro ajuda a entender o prazo. Mudar a cor de um botão é diferente de mudar como os pedidos são guardados, mesmo que as duas coisas pareçam pequenas na tela."
        },
        {
          type: "quote",
          text: "O que parece pequeno na tela pode ser grande por trás dela."
        }
      ]
    },
    {
      heading: "E full stack?",
      blocks: [
        {
          type: "paragraph",
          text: "É quem trabalha nos dois lados. Não quer dizer saber tudo, e sim conseguir acompanhar um problema da tela até os dados."
        }
      ]
    },
    {
      heading: "Como relatar um erro",
      blocks: [
        {
          type: "paragraph",
          text: "Você não precisa descobrir de que lado ele está. Estas informações já ajudam muito:"
        },
        {
          type: "list",
          items: [
            "**O que você fez:** \"preenchi o formulário e apertei enviar\".",
            "**O que esperava:** \"receber a mensagem no e-mail\".",
            "**O que aconteceu:** \"apareceu enviado, mas não chegou\".",
            "**Onde foi:** celular ou computador, e o horário aproximado."
          ]
        },
        {
          type: "paragraph",
          text: "Muitas vezes, a ligação entre os dois lados é feita por [uma API](/diario-dev/o-que-e-api)."
        }
      ]
    }
  ]
};
