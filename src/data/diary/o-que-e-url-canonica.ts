import { DiaryEntry } from "@/types";
import { coverWriting } from "./photos";

const canonicalCode = `<link rel="canonical" href="https://www.sualoja.com.br/camiseta">`;

const wrongCode = `<!-- Na página /politica-de-privacidade -->
<link rel="canonical" href="https://www.sualoja.com.br/">`;

export const canonicalEntry: DiaryEntry = {
  number: 3,
  slug: "o-que-e-url-canonica",
  section: "problemas",
  draft: false,
  title: "URL canônica: como dizer ao Google qual página é a principal",
  seoTitle: "O que é URL canônica e como usar",
  description:
    "A mesma página pode ter vários endereços. Entenda o que é URL canônica, quando usar, quais erros evitar e como conferir no seu site.",
  publishedAt: "2026-12-29",
  cover: coverWriting,
  summary:
    "URL canônica é o endereço principal de uma página. Quando o mesmo conteúdo abre em vários links, ela indica aos buscadores qual deles deve aparecer na busca. Fica no código, e quem visita o site não vê.",
  before: { text: "Todas as páginas apontando para a página inicial." },
  now: { text: "Cada página apontando para o seu próprio endereço, e as cópias para a original." },
  sections: [
    {
      heading: "Uma página, vários endereços",
      blocks: [
        {
          type: "paragraph",
          text: "Imagine uma loja que vende uma camiseta. A mesma página pode abrir por links diferentes:",
        },
        {
          type: "list",
          items: [
            "**O endereço normal:** sualoja.com.br/camiseta",
            "**Com um filtro:** sualoja.com.br/camiseta?ordem=preco",
            "**Vindo de um anúncio:** sualoja.com.br/camiseta?origem=instagram",
          ],
        },
        {
          type: "paragraph",
          text: "Para você, é uma página só. Para um buscador, são três endereços com o mesmo conteúdo, e ele precisa escolher qual mostrar.",
        },
      ],
    },
    {
      heading: "Como a indicação funciona",
      blocks: [
        {
          type: "paragraph",
          text: "Uma linha no código das três versões aponta para o endereço principal:",
        },
        { type: "code", label: "A linha que indica a página principal", code: canonicalCode },
        {
          type: "paragraph",
          text: "Para o Google, isso é um [forte indicador](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=pt-br), não uma ordem. Se outros sinais do site disserem o contrário, ele pode escolher outro endereço.",
        },
        {
          type: "paragraph",
          text: "Sem essa linha, o Google escolhe sozinho, e muitas vezes acerta. A vantagem de indicar é não deixar a escolha por conta dele.",
        },
      ],
    },
    {
      heading: "O erro que ninguém percebe",
      blocks: [
        {
          type: "paragraph",
          text: "Muitos sites têm uma configuração padrão que vale para todas as páginas. Se o endereço da página inicial estiver nela, as outras podem repetir a mesma indicação. Por exemplo:",
        },
        { type: "code", label: "Exemplo de indicação errada", code: wrongCode },
        {
          type: "paragraph",
          text: "Aqui, a política de privacidade diz que é uma cópia da página inicial. Ela abre normalmente, então ninguém nota. Em uma página de serviço ou de produto, o mesmo erro pode atrapalhar justamente a página que precisa ser encontrada.",
        },
        { type: "quote", text: "A página funciona. A indicação é que está errada." },
      ],
    },
    {
      heading: "O que fazer em cada caso",
      blocks: [
        {
          type: "list",
          items: [
            "**Página única:** aponta para o próprio endereço.",
            "**Mesma página com filtro ou código de anúncio:** aponta para o endereço limpo.",
            "**Páginas com conteúdos diferentes:** cada uma aponta para si, mesmo que tratem de assuntos parecidos.",
            "**Página que mudou de endereço:** aqui o melhor é um redirecionamento, que leva o visitante para o endereço novo.",
          ],
        },
        {
          type: "paragraph",
          text: "Use o endereço completo, com https, e apenas uma indicação por página.",
        },
      ],
    },
    {
      heading: "Como conferir no seu site",
      blocks: [
        {
          type: "list",
          items: [
            "**Abra uma página interna:** de serviço, de produto ou de contato.",
            "**Veja o código:** clique com o botão direito e escolha a opção de exibir o código-fonte.",
            "**Procure por canonical:** use Ctrl+F, ou Command+F no Mac.",
            "**Compare os endereços:** o que está ali deve ser o da página aberta, a não ser que ela seja mesmo uma cópia de outra.",
          ],
        },
        {
          type: "paragraph",
          text: "Repita com um exemplo de cada tipo de página. Para saber qual endereço o Google escolheu, use a Inspeção de URL do Search Console, a ferramenta gratuita dele para donos de sites.",
        },
      ],
    },
  ],
  sources: [
    {
      label: "Google: como especificar uma URL canônica",
      href: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=pt-br",
    },
  ],
};
