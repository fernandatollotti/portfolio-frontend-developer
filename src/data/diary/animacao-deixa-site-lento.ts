import { DiaryEntry } from "@/types";
import { coverDesk } from "./photos";

const motionCode = `@media (prefers-reduced-motion: reduce) {
  .banner { animation: none; }
}`;

export const animationEntry: DiaryEntry = {
  number: 2,
  slug: "animacao-deixa-site-lento",
  section: "problemas",
  draft: false,
  title: "Animação deixa o site lento? Depende de como ela é feita",
  seoTitle: "Animação deixa o site lento?",
  description:
    "Nem toda animação pesa no site. Veja quais atrapalham, quais funcionam bem e como testar se o movimento está atrasando a leitura.",
  publishedAt: "2026-12-29",
  cover: coverDesk,
  summary:
    "Nem sempre. Uma animação leve quase não interfere. O problema aparece quando ela esconde o conteúdo até terminar, move a página inteira ou depende de arquivos pesados.",
  before: { text: "Esconder o texto principal e fazer o visitante esperar o efeito." },
  now: { text: "Mostrar o conteúdo logo e usar o movimento como detalhe." },
  sections: [
    {
      heading: "Quando a animação atrapalha",
      blocks: [
        {
          type: "list",
          items: [
            "**O texto começa invisível:** a página já chegou, mas o visitante olha para um espaço vazio até o efeito acabar.",
            "**O movimento empurra a página:** mudar largura, altura ou margem obriga o navegador a recalcular a posição do que está em volta.",
            "**O arquivo é pesado:** um vídeo de fundo ou um programa de animação inteiro pode custar mais que o efeito.",
            "**Tudo se move ao mesmo tempo:** celulares mais simples podem engasgar.",
          ],
        },
      ],
    },
    {
      heading: "O começo da página merece cuidado",
      blocks: [
        {
          type: "paragraph",
          text: "Uma das medidas de velocidade usadas pelo Google é o [LCP](https://web.dev/articles/lcp?hl=pt-br): o tempo até o maior conteúdo da primeira tela aparecer. Em geral, é o título ou a imagem principal.",
        },
        {
          type: "paragraph",
          text: "Se esse título começa escondido e só surge com um efeito, ele demora mais para ser visto. Por isso, o mais seguro é deixar a primeira tela pronta e animar só o que vem depois.",
        },
        { type: "quote", text: "Primeiro a pessoa lê. Depois a página se mexe." },
      ],
    },
    {
      heading: "O que costuma funcionar bem",
      blocks: [
        {
          type: "list",
          items: [
            "**Mover, girar e mudar a transparência:** são os efeitos [mais leves para o navegador](https://web.dev/articles/animations-guide?hl=pt-br). No código, usam transform e opacity.",
            "**Efeitos curtos:** o movimento chama a atenção sem segurar quem está lendo.",
            "**Uma função clara:** mostrar que um botão foi clicado ajuda mais do que fazer cada bloco voar para o lugar.",
          ],
        },
      ],
    },
    {
      heading: "Movimento pode fazer mal",
      blocks: [
        {
          type: "paragraph",
          text: "Algumas pessoas sentem tontura ou enjoo com animações. Celulares e computadores têm uma opção para reduzir o movimento, e o site pode respeitar essa escolha:",
        },
        { type: "code", label: "Desliga a animação para quem pediu menos movimento", code: motionCode },
      ],
    },
    {
      heading: "Como testar no seu site",
      blocks: [
        {
          type: "list",
          items: [
            "**Abra em um celular comum:** use a internet do chip, sem Wi-Fi, e veja quanto tempo leva para conseguir ler o título.",
            "**Meça no PageSpeed Insights:** a ferramenta gratuita do Google mostra o LCP da página.",
            "**Compare com e sem a animação:** mude só isso entre um teste e outro.",
            "**Repita algumas vezes:** o resultado varia, e uma medição só pode enganar.",
          ],
        },
        {
          type: "paragraph",
          text: "Se o tempo não mudar, a animação provavelmente não é a culpada. Vale olhar as [imagens](/diario-dev/imagens-deixam-site-lento), que costumam pesar bem mais.",
        },
      ],
    },
  ],
  sources: [
    { label: "web.dev: guia de animações", href: "https://web.dev/articles/animations-guide?hl=pt-br" },
    { label: "web.dev: Maior exibição de conteúdo (LCP)", href: "https://web.dev/articles/lcp?hl=pt-br" },
    {
      label: "MDN: prefers-reduced-motion (em inglês)",
      href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion",
    },
  ],
};
