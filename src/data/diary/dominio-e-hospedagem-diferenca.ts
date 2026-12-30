import { DiaryEntry } from "@/types";
import { coverNotebook } from "./photos";

export const domainEntry: DiaryEntry = {
  number: 8,
  slug: "dominio-e-hospedagem-diferenca",
  section: "termos",
  draft: true,
  title: "Domínio e hospedagem: qual é a diferença e o que acontece se vencer",
  seoTitle: "Domínio e hospedagem: a diferença",
  description: "Domínio é o endereço, hospedagem é o lugar onde o site fica. Entenda a diferença, o que acontece se vencer e o que guardar com você.",
  publishedAt: "2026-12-29",
  cover: coverNotebook,
  phrase: "O domínio venceu.",
  summary: "Domínio é o endereço do site, como suaempresa.com.br. Hospedagem é o lugar onde os arquivos ficam. São dois serviços diferentes, e o site precisa dos dois para abrir.",
  before: {
    text: "“O domínio venceu.”"
  },
  now: {
    text: "O endereço do site não foi renovado. Os arquivos podem estar intactos, mas ninguém chega até eles."
  },
  sections: [
    {
      heading: "O endereço e o terreno",
      blocks: [
        {
          type: "paragraph",
          text: "Pense em uma loja. O domínio é o endereço que você passa para os clientes. A hospedagem é o espaço onde a loja funciona."
        },
        {
          type: "paragraph",
          text: "Se você perde o endereço, a loja continua lá, mas ninguém encontra. Se perde o espaço, o endereço leva a um lugar vazio."
        }
      ]
    },
    {
      heading: "O que acontece se o domínio vencer",
      blocks: [
        {
          type: "paragraph",
          text: "Nos endereços terminados em .br, quem não paga a renovação tem o domínio congelado. Depois de um período, ele é liberado para outra pessoa registrar, [segundo o Registro.br](https://registro.br/ajuda/pagamento-de-dominio/)."
        },
        {
          type: "paragraph",
          text: "O e-mail também merece cuidado: contas como contato@suaempresa.com.br dependem do mesmo domínio."
        },
        {
          type: "paragraph",
          text: "O Registro.br avisa os contatos cadastrados 30 dias antes do vencimento. Se o cadastro tem um e-mail antigo, o aviso vai para um lugar que ninguém lê."
        }
      ]
    },
    {
      heading: "O que guardar com você",
      blocks: [
        {
          type: "paragraph",
          text: "Mesmo que outra pessoa cuide do site, tenha estas informações:"
        },
        {
          type: "list",
          items: [
            "**Titular:** em nome de quem o domínio está registrado. O ideal é que seja você ou a sua empresa.",
            "**Vencimento:** a data de renovação do domínio e da hospedagem.",
            "**Acesso:** onde cada serviço foi contratado e com qual e-mail.",
            "**Contato:** se o e-mail cadastrado ainda é usado."
          ]
        },
        {
          type: "quote",
          text: "Quem cuida do site pode mudar. O endereço precisa continuar sendo seu."
        }
      ]
    },
    {
      heading: "Cuidado com cobranças falsas",
      blocks: [
        {
          type: "paragraph",
          text: "O Registro.br informa que não envia boleto pelo correio. Se chegar um, desconfie e confira a cobrança direto no site oficial."
        }
      ]
    }
  ],
  sources: [
    {
      label: "Registro.br: pagamento de domínio",
      href: "https://registro.br/ajuda/pagamento-de-dominio/"
    }
  ]
};
