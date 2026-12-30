import { DiaryEntry } from "@/types";
import { coverDesk } from "./photos";

export const forwardDeployedEntry: DiaryEntry = {
  number: 5,
  slug: "forward-deployed-engineer-o-que-e",
  section: "profissoes",
  draft: true,
  title: "Forward Deployed Engineer: a profissão que junta código e cliente",
  seoTitle: "Forward Deployed Engineer: o que é?",
  description:
    "O que é um Forward Deployed Engineer (FDE), por que a IA fez essa profissão crescer e como saber se ela combina com o seu perfil.",
  publishedAt: "2026-12-29",
  cover: coverDesk,
  summary:
    "Forward Deployed Engineer, ou FDE, é a pessoa desenvolvedora que trabalha junto do cliente. Ela entende o problema no lugar em que ele acontece, constrói a solução e acompanha até funcionar no dia a dia.",
  before: { text: "Uma pessoa conversa com o cliente e outra escreve o código." },
  now: { text: "Algumas empresas procuram quem faça as duas coisas." },
  sections: [
    {
      heading: "O que o nome quer dizer",
      blocks: [
        {
          type: "paragraph",
          text: "Em português, seria algo como \"engenheiro de implantação avançada\", tradução usada pelo [guia da Alura sobre FDE](https://www.alura.com.br/artigos/forward-deployed-engineer-fde). Nas vagas, o nome costuma ficar em inglês.",
        },
        {
          type: "paragraph",
          text: "A ideia é simples: em vez de receber o pedido pronto, a pessoa vai até onde o problema está. O trabalho não termina quando o código funciona, e sim quando alguém usa a solução de verdade.",
        },
      ],
    },
    {
      heading: "De onde veio e por que cresceu",
      blocks: [
        {
          type: "paragraph",
          text: "A função ganhou forma na Palantir, empresa americana de software. Até 2016, ela tinha mais FDEs do que engenheiros de software, [conta a newsletter The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers).",
        },
        {
          type: "paragraph",
          text: "A inteligência artificial fez a procura aumentar. Uma demonstração de IA impressiona, mas colocar a ferramenta dentro de uma empresa exige ligar sistemas, ajustar processos e ensinar pessoas. Segundo a mesma newsletter, os anúncios de vagas quadruplicaram em 12 meses.",
        },
      ],
    },
    {
      heading: "Como é o trabalho",
      blocks: [
        {
          type: "paragraph",
          text: "Pense em uma empresa que recebe centenas de pedidos por e-mail e copia tudo à mão para uma planilha. Um projeto de FDE poderia seguir este caminho:",
        },
        {
          type: "list",
          items: [
            "**Observar:** ver como a equipe trabalha hoje e onde perde tempo.",
            "**Escolher:** resolver primeiro uma parte pequena e importante.",
            "**Construir:** criar uma primeira versão ligada aos sistemas da empresa.",
            "**Testar com as pessoas:** corrigir com quem vai usar todos os dias.",
            "**Acompanhar:** medir se o tempo gasto realmente caiu.",
          ],
        },
      ],
    },
    {
      heading: "Em que é diferente de outras funções",
      blocks: [
        {
          type: "list",
          items: [
            "**Desenvolvimento de produto:** cria algo para muitos clientes. O FDE começa pelo problema de um.",
            "**Consultoria:** pode terminar em uma recomendação. O FDE também constrói.",
            "**Gestão de projetos:** cuida de prazo, escopo e pessoas. O FDE precisa disso e escreve o código.",
          ],
        },
        {
          type: "paragraph",
          text: "Na prática, a divisão nem sempre é tão clara. Cada empresa usa o nome de um jeito, então leia as tarefas da vaga antes de se guiar pelo título.",
        },
      ],
    },
    {
      heading: "Por que essa profissão me chama a atenção",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de voltar ao código, trabalhei com gestão de projetos digitais e fazia a ponte entre clientes e time técnico. Por muito tempo, essas experiências pareceram dois caminhos separados. Uma função como essa mostra que elas podem se somar.",
        },
        { type: "quote", text: "Saber ouvir também é uma habilidade técnica." },
      ],
    },
    {
      heading: "Combina com você?",
      blocks: [
        { type: "paragraph", text: "Pode combinar se você:" },
        {
          type: "list",
          items: [
            "gosta de conversar com quem vai usar o que você cria;",
            "lida bem com um pedido que ainda não está claro;",
            "consegue explicar uma decisão técnica sem jargão;",
            "prefere resolver um problema inteiro a cuidar de uma parte só.",
          ],
        },
        {
          type: "paragraph",
          text: "Os pontos difíceis também contam. Pode haver viagens, pressão por prazo e mudança constante de contexto. Boa parte das vagas pede experiência com projetos reais.",
        },
      ],
    },
    {
      heading: "Por onde começar",
      blocks: [
        {
          type: "list",
          items: [
            "**Fortaleça a base:** programação, integração entre sistemas e banco de dados.",
            "**Pratique a escuta:** converse com alguém sobre uma tarefa repetitiva e descreva o problema em meia página.",
            "**Resolva um caso pequeno:** construa, teste com essa pessoa e registre o que mudou.",
            "**Aprenda a revisar:** antes de confiar em um código feito por IA, confira o que ele faz e onde pode falhar.",
          ],
        },
        {
          type: "paragraph",
          text: "Um projeto assim mostra o que um certificado não consegue mostrar: você entendeu um problema real e foi até o fim.",
        },
      ],
    },
  ],
  sources: [
    {
      label: "The Pragmatic Engineer: What are Forward Deployed Engineers? (em inglês)",
      href: "https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers",
    },
    {
      label: "Alura: O que é Forward Deployed Engineer (FDE) e como se tornar um",
      href: "https://www.alura.com.br/artigos/forward-deployed-engineer-fde",
    },
  ],
};
