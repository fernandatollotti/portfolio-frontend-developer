import { Problem } from "@/types";

/** Common objections from people who don't have a site yet (or don't see results from it). */
export const problems: Problem[] = [
  {
    id: "instagram",
    title: "“Eu já tenho Instagram.”",
    description:
      "Instagram funciona bem com quem já te segue. Mas quando alguém pesquisa o seu serviço no Google, o perfil quase nunca aparece. O site aparece. E ele é seu: não some se a conta for bloqueada ou se o algoritmo mudar.",
  },
  {
    id: "indicacao",
    title: "“Meus clientes vêm por indicação.”",
    description:
      "Indicação é o melhor cliente que existe. Só que, antes de te chamar, a pessoa indicada pesquisa o seu nome. Se não encontra nada, ou encontra um perfil parado, a indicação esfria.",
  },
  {
    id: "custo",
    title: "“Site é caro e eu não sei mexer.”",
    description:
      "Uma página bem feita já resolve a maior parte dos casos. Eu entrego pronta, publicada e com o WhatsApp funcionando. Se quiser mudar um texto depois, você me avisa e eu faço.",
  },
  {
    id: "ninguem-acha",
    title: "“Eu já tenho site, mas ninguém encontra.”",
    description:
      "Quase sempre o problema não é o site existir, é a base: página lenta, título errado, nenhum cadastro no Google. Muita coisa tem conserto sem refazer tudo do zero.",
    link: { href: "/servicos/recriacao-de-sites", label: "Como eu resolvo isso" },
  },
];
