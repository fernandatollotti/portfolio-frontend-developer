import { DiaryEntry } from "@/types";
import { coverNotebook } from "./photos";

const sizesCode = `<img
  src="bolo-800.webp"
  srcset="bolo-400.webp 400w, bolo-800.webp 800w, bolo-1600.webp 1600w"
  sizes="(min-width: 1024px) 800px, 100vw"
  width="800" height="600"
  alt="Bolo de chocolate com morangos">`;

export const slowImagesEntry: DiaryEntry = {
  number: 4,
  slug: "imagens-deixam-site-lento",
  section: "problemas",
  draft: false,
  title: "Por que as imagens deixam um site lento e como resolver",
  seoTitle: "Imagens deixam o site lento?",
  description:
    "Foto grande demais, formato antigo e imagem escondida no celular pesam no site. Entenda cada caso e veja como conferir o seu.",
  publishedAt: "2026-12-29",
  cover: coverNotebook,
  summary:
    "Uma imagem pesa quando o arquivo é maior do que o site precisa. O visitante vê uma foto pequena, mas o celular baixa a original inteira. Para resolver, ajuste o tamanho, use um formato leve e carregue cada imagem só quando ela for necessária.",
  before: { text: "Enviar a foto direto da câmera e deixar o site diminuir na tela." },
  now: { text: "Preparar a foto no tamanho em que ela vai aparecer." },
  sections: [
    {
      heading: "Diminuir na tela não diminui o arquivo",
      blocks: [
        {
          type: "paragraph",
          text: "Imagine uma loja que publica uma foto de 4000 pixels de largura em um espaço de 400. Ela aparece pequena, mas o visitante baixa a foto original.",
        },
        {
          type: "paragraph",
          text: "São 10 vezes mais pixels na largura e 10 vezes mais na altura. No total, 100 vezes mais do que o espaço ocupa.",
        },
        {
          type: "paragraph",
          text: "Não precisa ser exato. Telas de celular costumam ser mais nítidas e pedem uma imagem com o dobro do espaço, ou um pouco mais. Nesse exemplo, 800 pixels já seriam um bom ponto de partida.",
        },
      ],
    },
    {
      heading: "O formato também pesa",
      blocks: [
        {
          type: "list",
          items: [
            "**WebP:** boa escolha para fotos. Segundo o Google, fica [de 25% a 34% menor](https://developers.google.com/speed/webp?hl=pt-br) que um JPEG de qualidade parecida.",
            "**JPEG:** ainda funciona bem para fotos, se for comprimido.",
            "**PNG:** serve para imagens com transparência ou texto nítido. Em fotos, costuma ficar pesado.",
            "**SVG:** ideal para logos e ícones, porque não perde qualidade ao aumentar.",
          ],
        },
      ],
    },
    {
      heading: "Escondida no celular, mas baixada",
      blocks: [
        {
          type: "paragraph",
          text: "É comum um site mostrar um banner no computador e esconder no celular. Só que esconder não é o mesmo que não carregar: em muitos casos, o navegador baixa a imagem mesmo sem mostrar.",
        },
        {
          type: "paragraph",
          text: "Quem desenvolve pode resolver isso oferecendo uma versão para cada tela, ou carregando a imagem apenas onde ela aparece.",
        },
        { type: "quote", text: "O visitante não vê a imagem, mas espera por ela." },
      ],
    },
    {
      heading: "Nem tudo precisa carregar de uma vez",
      blocks: [
        {
          type: "paragraph",
          text: "Uma foto no fim da página pode esperar até o visitante chegar perto dela. Isso se chama carregamento tardio, ou lazy loading.",
        },
        {
          type: "paragraph",
          text: "A exceção é a imagem principal do topo. Ela deve [carregar logo](https://web.dev/articles/browser-level-image-lazy-loading?hl=pt-br), porque é a primeira coisa que a pessoa espera ver.",
        },
      ],
    },
    {
      heading: "Como fica no código",
      blocks: [
        {
          type: "paragraph",
          text: "Neste exemplo, o site oferece três tamanhos da mesma foto e o navegador escolhe o mais adequado para a tela:",
        },
        { type: "code", label: "Uma foto, três tamanhos", code: sizesCode },
        {
          type: "list",
          items: [
            "**srcset e sizes:** mostram as opções e o espaço que a foto vai ocupar.",
            "**width e height:** reservam o lugar da foto, para o texto [não pular](https://web.dev/articles/optimize-cls?hl=pt-br) quando ela aparece.",
            "**alt:** descreve a imagem para quem usa leitor de tela e ajuda os buscadores a entendê-la.",
          ],
        },
      ],
    },
    {
      heading: "Como conferir no seu site",
      blocks: [
        {
          type: "list",
          items: [
            "**Abra as ferramentas do navegador:** no Chrome do computador, aperte F12.",
            "**Simule um celular:** clique no ícone de celular e escolha um aparelho.",
            "**Veja as imagens baixadas:** na aba Rede, filtre por imagens e recarregue a página.",
            "**Ordene por tamanho:** comece pelas mais pesadas, que costumam trazer o maior ganho.",
            "**Compare com a tela:** se uma imagem da lista nunca aparece na página, vale investigar.",
          ],
        },
        {
          type: "paragraph",
          text: "Se preferir não mexer nisso, o [PageSpeed Insights](https://pagespeed.web.dev/?hl=pt-br) analisa o endereço do site e aponta imagens que podem ser melhoradas.",
        },
      ],
    },
  ],
  sources: [
    { label: "Google: formato WebP", href: "https://developers.google.com/speed/webp?hl=pt-br" },
    {
      label: "MDN: imagens responsivas",
      href: "https://developer.mozilla.org/pt-BR/docs/Web/HTML/Guides/Responsive_images",
    },
    {
      label: "web.dev: carregamento lento de imagens",
      href: "https://web.dev/articles/browser-level-image-lazy-loading?hl=pt-br",
    },
  ],
};
