import { Profile } from "@/types";

/** Real name, photo, email and social links are all set. WhatsApp lives in lib/whatsapp.ts. */
export const profile: Profile = {
  name: "Fernanda Tollotti",
  role: "Desenvolvedora Full Stack",
  tagline: "Desenvolvedora Full Stack",
  heroHeadline: "Site lento, antigo ou que quebra no celular? Podemos\u00a0resolver.",
  heroDescription:
    "Crio, refaço e cuido de sites e sistemas web para que as pessoas encontrem a sua empresa, entendam o que você faz e entrem em contato sem dificuldade.",
  sidebarNote:
    "Você explica o problema com as suas palavras. Eu cuido da parte técnica, do primeiro contato à publicação.",
  seoTitle: "Fernanda Tollotti | Desenvolvedora Full Stack",
  seoDescription:
    "Site lento, antigo ou que quebra no celular? Crio, refaço e cuido de sites e sistemas web para empresas. Fale direto comigo pelo WhatsApp.",
  keywords: [
    "Fernanda Tollotti",
    "Desenvolvedora Full Stack",
    "Desenvolvedora React",
    "Desenvolvedora Next.js",
    "Desenvolvedora freelancer",
    "Criação de sites profissionais",
    "Manutenção de sites",
    "TypeScript",
    "Node.js",
    "PHP",
  ],
  bio: [
    "Comecei a fazer sites numa agência, em 2021. Depois passei um período na gestão de projetos digitais, e foi lá que aprendi a parte que quase ninguém ensina para quem programa: entender o que o cliente precisa, mesmo quando ele ainda não sabe explicar.",
    "Hoje trabalho como desenvolvedora web e também atendo empresas como freelancer. Cuido do projeto inteiro, da tela que o seu cliente vê até onde os dados ficam guardados. Assim, você resolve tudo com uma pessoa só.",
    "Em todo projeto eu cuido de quatro coisas: abrir rápido no 4G, funcionar bem no celular, qualquer pessoa conseguir usar e o Google entender do que a página trata. Parece básico, mas é o que mais falta nos sites que chegam até mim.",
  ],
  location: "Brasil",
  email: "contato@fernandatollotti.com.br",
  socials: [
    { label: "GitHub", href: "https://github.com/fernandatollotti", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/fernanda-tollotti", icon: "linkedin" },
    { label: "E-mail", href: "mailto:contato@fernandatollotti.com.br", icon: "mail" },
  ],
};
