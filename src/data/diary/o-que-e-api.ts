import { DiaryEntry } from "@/types";
import { coverDesk } from "./photos";

export const apiEntry: DiaryEntry = {
  number: 9,
  slug: "o-que-e-api",
  section: "termos",
  draft: true,
  title: "O que é API, explicado para quem não programa",
  seoTitle: "O que é API? Explicação simples",
  description: "API é o caminho por onde dois sistemas conversam. Entenda com o exemplo do frete, veja o que acontece quando ela cai e o que perguntar.",
  publishedAt: "2026-12-29",
  cover: coverDesk,
  phrase: "A API caiu.",
  summary: "API é o caminho que dois sistemas usam para conversar. Um faz um pedido em um formato combinado, e o outro responde. Você usa várias por dia sem perceber.",
  before: {
    text: "“A API caiu.”"
  },
  now: {
    text: "Um sistema parou de responder ao outro. O site pode estar certo e, mesmo assim, uma parte dele não funciona."
  },
  sections: [
    {
      heading: "O exemplo do frete",
      blocks: [
        {
          type: "paragraph",
          text: "Você digita o CEP em uma loja e o valor do frete aparece. A loja não sabe esse valor. Ela pergunta para a transportadora:"
        },
        {
          type: "list",
          items: [
            "**Pedido:** \"quanto custa enviar 2 kg para este CEP?\"",
            "**Resposta:** \"R$ 25, chega em quatro dias\"."
          ]
        },
        {
          type: "paragraph",
          text: "A API define como essa pergunta deve ser feita e como a resposta volta. A loja não precisa conhecer o sistema da transportadora por dentro."
        }
      ]
    },
    {
      heading: "Onde mais ela aparece",
      blocks: [
        {
          type: "list",
          items: [
            "**Pagamento:** a loja pergunta se o cartão foi aprovado.",
            "**Mapa:** o site mostra a localização da empresa.",
            "**Login:** o botão de entrar com uma conta que você já tem.",
            "**Agenda:** o horário marcado no site aparece no calendário."
          ]
        }
      ]
    },
    {
      heading: "Quando ela cai",
      blocks: [
        {
          type: "paragraph",
          text: "O resto do site pode continuar funcionando. O frete não aparece, o pagamento não termina ou o mapa fica vazio."
        },
        {
          type: "paragraph",
          text: "Às vezes, a falha está em outra empresa, e quem cuida do seu site não consegue consertar. O que dá para fazer é preparar o site para esse momento, com um aviso claro e outra opção."
        },
        {
          type: "quote",
          text: "Não dá para impedir que o outro sistema caia. Dá para decidir o que o seu cliente vai ver."
        }
      ]
    },
    {
      heading: "O que perguntar antes de integrar",
      blocks: [
        {
          type: "list",
          items: [
            "**Se parar, o que acontece?** A pessoa consegue seguir de outro jeito?",
            "**Tem custo?** Alguns serviços cobram por uso.",
            "**Quem recebe o aviso?** Alguém precisa saber antes do cliente.",
            "**Que dados são enviados?** Só o necessário deve sair do seu site."
          ]
        }
      ]
    }
  ]
};
