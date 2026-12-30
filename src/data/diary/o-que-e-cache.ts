import { DiaryEntry } from "@/types";
import { coverNotebook } from "./photos";

export const cacheEntry: DiaryEntry = {
  number: 10,
  slug: "o-que-e-cache",
  section: "termos",
  draft: true,
  title: "O que é cache e por que o site continua mostrando a versão antiga",
  seoTitle: "O que é cache e como atualizar o site",
  description: "O site mudou, mas você ainda vê a versão antiga? Entenda o que é cache e o que tentar, na ordem certa, antes de apagar tudo.",
  publishedAt: "2026-12-29",
  cover: coverNotebook,
  phrase: "Limpa o cache e tenta de novo.",
  summary: "Cache é uma cópia guardada para o site abrir mais rápido. Às vezes, o navegador mostra essa cópia no lugar da versão nova. Por isso você vê o site antigo e outra pessoa já vê o atualizado.",
  before: {
    text: "“Limpa o cache e tenta de novo.”"
  },
  now: {
    text: "O site já mudou. O seu navegador ainda está mostrando uma cópia guardada."
  },
  sections: [
    {
      heading: "Para que serve",
      blocks: [
        {
          type: "paragraph",
          text: "Sem cache, o navegador baixaria o logo, as fotos e as letras do site a cada página aberta. Com ele, usa de novo [o que já foi guardado](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Caching). O site abre mais rápido e gasta menos internet."
        },
        {
          type: "paragraph",
          text: "O problema aparece quando o original muda e a cópia ainda não venceu."
        }
      ]
    },
    {
      heading: "O que tentar, nesta ordem",
      blocks: [
        {
          type: "list",
          items: [
            "**Janela anônima:** abra o site nela. Se a versão nova aparecer, é cache.",
            "**Recarregar por completo:** no computador, use Ctrl+F5 no Windows ou Command+Shift+R no Mac.",
            "**Outro aparelho:** teste no celular, sem usar o Wi-Fi.",
            "**Limpar o cache:** deixe por último, porque os outros sites vão demorar mais na próxima visita."
          ]
        },
        {
          type: "paragraph",
          text: "Ao limpar, marque só imagens e arquivos em cache. Se apagar também os cookies, você sai das suas contas."
        }
      ]
    },
    {
      heading: "E se todo mundo vê a versão antiga?",
      blocks: [
        {
          type: "paragraph",
          text: "Então o problema provavelmente não está no seu navegador. O servidor também pode guardar cópias, ou a mudança ainda não foi publicada. Aí é com quem cuida do site."
        },
        {
          type: "quote",
          text: "Pedir para cada cliente limpar o cache não é solução."
        }
      ]
    },
    {
      heading: "Como o site evita isso",
      blocks: [
        {
          type: "paragraph",
          text: "Uma forma comum é mudar o nome do arquivo quando ele muda. Para o navegador, um nome novo é um arquivo novo, e ele baixa a versão certa sem ninguém precisar fazer nada."
        }
      ]
    }
  ],
  sources: [
    {
      label: "MDN: cache HTTP",
      href: "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Caching"
    }
  ]
};
