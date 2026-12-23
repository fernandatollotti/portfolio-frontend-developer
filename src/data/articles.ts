import { Article } from "@/types";

/** Content for /dicas. Newest first. Bump `updatedAt` when an article's text changes. */
export const articles: Article[] = [
  {
    slug: "site-ou-instagram",
    category: "Primeiros passos",
    audience: "Quem já vende pelo Instagram e está na dúvida se vale investir em um site.",
    coverAlt: "Celular com fotos de um perfil ao lado de um site encontrado em uma pesquisa",
    title: "Minha empresa precisa de site ou o Instagram basta?",
    seoTitle: "Empresa precisa de site ou Instagram?",
    description:
      "O Instagram mostra o seu trabalho para quem já te segue. Veja o que só um site faz e em que casos dá para esperar.",
    publishedAt: "2026-12-22",
    intro: [
      "Resposta curta: o Instagram ajuda a ser lembrado, e o site ajuda a ser encontrado. Se os seus clientes pesquisam no Google antes de contratar, você precisa dos dois.",
    ],
    sections: [
      {
        heading: "O que o Instagram faz bem",
        paragraphs: [
          "Ele mostra o dia a dia, cria proximidade e mantém a sua empresa na cabeça de quem já te segue. Para divulgar novidades e conversar com clientes, funciona muito bem.",
          "O limite aparece quando alguém ainda não te conhece. Essa pessoa costuma pesquisar o serviço, não o nome do seu perfil.",
        ],
      },
      {
        heading: "O que só o site faz",
        paragraphs: ["Um site próprio resolve três coisas que a rede social não resolve:"],
        list: [
          "Responde a uma busca. Cada serviço pode ter uma página que explica o que é, para quem serve e como contratar.",
          "Organiza a informação. O visitante acha endereço, serviços e contato sem rolar meses de publicações.",
          "Fica sob o seu controle. O endereço, como suaempresa.com.br, é registrado em seu nome, e o conteúdo não depende das regras de uma rede social.",
        ],
      },
      {
        heading: "Quando dá para esperar",
        paragraphs: [
          "Se a sua agenda está cheia só com indicações e você não pretende crescer agora, o site pode esperar. O mesmo vale se você ainda está testando o que vai vender.",
          "Nesse caso, faça pelo menos duas coisas: registre o endereço do seu futuro site, como suaempresa.com.br, para ninguém pegar antes e, se você atende em um local ou região, crie o Perfil da Empresa no Google, que é gratuito.",
        ],
      },
      {
        heading: "Por onde começar",
        paragraphs: [
          "Você não precisa de um site grande. Uma página clara, com o que você faz, para quem, exemplos do trabalho e um botão de contato, já cumpre o papel. As outras páginas entram conforme a necessidade aparece.",
          "Depois, use os dois juntos: o Instagram leva as pessoas ao site, e o site transforma a visita em contato.",
        ],
      },
    ],
    serviceSlug: "criacao-de-sites",
  },
  {
    slug: "contratar-ou-fazer-o-proprio-site",
    category: "Contratação",
    audience: "Quem decidiu ter um site e não sabe se faz por conta própria ou paga alguém.",
    coverAlt: "Peças soltas de um site ao lado do mesmo site montado e pronto",
    title: "Fazer o site por conta própria ou contratar um profissional?",
    seoTitle: "Fazer o site ou contratar alguém?",
    description:
      "Quando um construtor de sites resolve, quando vale contratar um profissional e o que perguntar antes de fechar o serviço.",
    publishedAt: "2026-12-22",
    intro: [
      "Os dois caminhos podem dar certo. A escolha depende de quanto tempo você tem, do que o site precisa fazer e do quanto um erro custaria para o seu negócio.",
    ],
    sections: [
      {
        heading: "Quando fazer por conta própria resolve",
        paragraphs: [
          "Existem plataformas em que você monta o site a partir de um modelo pronto, arrastando textos e fotos. Elas atendem bem quem precisa de uma página simples, tem tempo para aprender a ferramenta e aceita os limites do modelo.",
          "Coloque na conta as suas horas, a mensalidade da plataforma e o trabalho de escrever os textos. Confira também se dá para usar um endereço só seu, como suaempresa.com.br, e o que acontece com o site se você cancelar o plano.",
        ],
      },
      {
        heading: "Quando vale contratar",
        paragraphs: ["Um profissional faz diferença quando:"],
        list: [
          "O site é a principal porta de entrada de clientes.",
          "Você já tem um site e precisa trocar sem perder as visitas que vêm do Google.",
          "O site precisa receber pagamentos, marcar horários ou guardar cadastros.",
          "Você não tem tempo para aprender, montar, testar e corrigir.",
        ],
      },
      {
        heading: "O que perguntar antes de fechar",
        paragraphs: ["Estas perguntas evitam a maior parte dos problemas:"],
        list: [
          "O endereço do site (domínio) e o serviço que mantém ele no ar (hospedagem) ficam no meu nome?",
          "O que está incluído no valor, e o que é cobrado à parte?",
          "Qual é o prazo, e do que ele depende da minha parte?",
          "Quem escreve os textos e escolhe as imagens?",
          "Quantas rodadas de ajuste estão previstas?",
          "Quem cuida do site depois que ele estiver no ar?",
        ],
      },
      {
        heading: "Desconfie destas promessas",
        paragraphs: [
          "Ninguém pode garantir o primeiro lugar no Google. Um bom profissional prepara o site para ser encontrado, mas a posição depende também da concorrência, do conteúdo e do tempo.",
          "Peça sempre exemplos de sites no ar e uma proposta por escrito, com o que será feito, o prazo e o valor.",
        ],
      },
    ],
    serviceSlug: "criacao-de-sites",
  },
  {
    slug: "site-wordpress-sem-manutencao",
    category: "Manutenção",
    audience: "Quem já tem um site em WordPress e não lembra quando alguém mexeu nele.",
    coverAlt: "Site com partes quebradas e um alerta, ao lado de um calendário de cuidados em dia",
    title: "O que acontece com um site WordPress sem manutenção",
    seoTitle: "Site WordPress sem manutenção: riscos",
    description:
      "Falhas de segurança, lentidão e formulários que param de funcionar. Veja os sinais de alerta e o que conferir no seu site.",
    publishedAt: "2026-12-22",
    intro: [
      "O WordPress é um programa muito usado para montar sites. Um site feito com ele tem várias peças: o próprio WordPress, o tema, que define o visual, e os plugins, que são recursos extras, como um formulário de contato. Cada peça recebe atualizações em seu ritmo. Quando ninguém cuida disso, os problemas se acumulam sem avisar.",
    ],
    sections: [
      {
        heading: "Os problemas mais comuns",
        paragraphs: ["O site pode continuar no ar por meses e, mesmo assim, ter algo errado:"],
        list: [
          "Segurança: peças desatualizadas têm falhas conhecidas, e é por elas que muitas invasões acontecem.",
          "Formulários: a mensagem parece enviada, mas nunca chega ao seu e-mail.",
          "Lentidão: fotos pesadas e recursos extras demais fazem as páginas demorarem para abrir.",
          "Peças que não combinam mais: uma parte é atualizada, outra fica antiga, e o site mostra erro.",
        ],
      },
      {
        heading: "Sinais de alerta",
        paragraphs: ["Vale investigar se você notar algum destes sinais:"],
        list: [
          "A área em que você entra para editar o site mostra muitas atualizações pendentes.",
          "Os contatos pelo site pararam de chegar de repente.",
          "Aparecem páginas ou links que você não criou.",
          "O navegador avisa que o site não é seguro.",
        ],
      },
      {
        heading: "O que conferir todo mês",
        paragraphs: ["Uma rotina simples já evita boa parte dos sustos:"],
        list: [
          "Fazer uma cópia completa do site, o backup, e guardar também no seu computador ou na nuvem.",
          "Atualizar o WordPress, o tema e os plugins, de preferência testando antes em uma cópia do site.",
          "Remover os plugins que ninguém usa e o acesso de quem não trabalha mais com você.",
          "Enviar uma mensagem de teste por cada formulário.",
          "Abrir as páginas principais no celular.",
        ],
      },
      {
        heading: "Cuidar ou refazer?",
        paragraphs: [
          "Se o site ainda atende o negócio, a manutenção costuma bastar. Refazer passa a fazer sentido quando o tema não recebe mais atualizações, quando cada mudança quebra outra parte ou quando o visual não representa mais a empresa.",
          "Antes de atualizar um site que está parado há muito tempo, faça uma cópia dele. Atualizar tudo de uma vez, sem cópia, pode tirar o site do ar.",
        ],
      },
    ],
    serviceSlug: "manutencao-de-sites",
  },
];

/** Shortcuts on /dicas: a question and the section (by heading) that answers it. */
export const quickAnswers = [
  {
    question: "Dá para começar só com o Instagram?",
    slug: "site-ou-instagram",
    heading: "Quando dá para esperar",
  },
  {
    question: "O que devo perguntar antes de contratar alguém?",
    slug: "contratar-ou-fazer-o-proprio-site",
    heading: "O que perguntar antes de fechar",
  },
  {
    question: "Prometeram o primeiro lugar no Google. Acredito?",
    slug: "contratar-ou-fazer-o-proprio-site",
    heading: "Desconfie destas promessas",
  },
  {
    question: "Como sei se o meu site está com problema?",
    slug: "site-wordpress-sem-manutencao",
    heading: "Sinais de alerta",
  },
  {
    question: "Meu site é antigo. Arrumo ou faço outro?",
    slug: "site-wordpress-sem-manutencao",
    heading: "Cuidar ou refazer?",
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

/** "2026-12-22" → "22 de dezembro de 2026". UTC, so the day never shifts. */
export function formatArticleDate(date: string) {
  return new Date(date).toLocaleDateString("pt-BR", { dateStyle: "long", timeZone: "UTC" });
}

/** Rough reading time at 200 words per minute, never below one minute. */
export function readingMinutes({ intro, sections }: Article) {
  const text = [
    ...intro,
    ...sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

/** "O que só o site faz" → "o-que-so-o-site-faz", for the table of contents. */
export function headingId(heading: string) {
  return heading
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
