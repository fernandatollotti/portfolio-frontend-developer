import { DiaryEntry } from "@/types";
import { coverDesk } from "./photos";

const firstVersion = `async function mostrarComentarios() {
  const resposta = await fetch("/api/comentarios");
  const comentarios = await resposta.json();

  comentarios.sort((a, b) => b.data - a.data);

  document.querySelector("#comentarios").innerHTML = comentarios
    .map((c) => \`<li><strong>\${c.nome}</strong>: \${c.texto}</li>\`)
    .join("");
}`;

const reviewedVersion = `async function mostrarComentarios() {
  const lista = document.querySelector("#comentarios");
  const aviso = document.querySelector("#aviso");

  try {
    const resposta = await fetch("/api/comentarios");
    if (!resposta.ok) throw new Error(\`Erro \${resposta.status}\`);

    const comentarios = await resposta.json();
    comentarios.sort((a, b) => new Date(b.data) - new Date(a.data));

    const itens = comentarios.map(({ nome, texto }) => {
      const item = document.createElement("li");
      const autor = document.createElement("strong");
      autor.textContent = nome;
      item.append(autor, \`: \${texto}\`);
      return item;
    });

    lista.replaceChildren(...itens);
    aviso.textContent = itens.length ? "" : "Ainda não há comentários.";
  } catch {
    aviso.textContent = "Não foi possível carregar os comentários.";
  }
}`;

export const reviewingAiCodeEntry: DiaryEntry = {
  number: 1,
  slug: "como-revisar-codigo-gerado-por-ia",
  section: "ia",
  draft: true,
  title: "A IA escreveu o código. O que conferir antes de confiar nele?",
  seoTitle: "Como revisar código gerado por IA",
  description:
    "Aprenda a revisar código gerado por IA com um exemplo curto: ele roda, parece certo e esconde quatro problemas. No fim, uma lista para salvar.",
  publishedAt: "2026-12-29",
  cover: coverDesk,
  phrase: "Pode usar, a IA já fez.",
  summary:
    "Código que roda não é, só por isso, código certo. Antes de confiar, confira quatro pontos: os dados que entram, o que acontece quando algo falha, a segurança e se o resultado é mesmo o que você pediu.",
  before: { text: "Se rodou sem erro, está pronto." },
  now: { text: "Se rodou sem erro, a revisão pode começar." },
  sections: [
    {
      heading: "Por que ele engana",
      blocks: [
        {
          type: "paragraph",
          text: "O código gerado por IA costuma vir organizado, com bons nomes e sem erro de escrita. Essa aparência passa confiança.",
        },
        {
          type: "paragraph",
          text: "Nos testes da empresa de segurança Veracode, cerca de 44% das tarefas feitas por IA criaram uma falha de segurança conhecida, [segundo o relatório de 2026](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk). A mesma pesquisa mostra que quase todo o código estava escrito corretamente. A Veracode vende ferramentas de segurança, então vale ler o dado com esse contexto.",
        },
      ],
    },
    {
      heading: "Um exemplo que parece certo",
      blocks: [
        {
          type: "paragraph",
          text: "Montei este exemplo de estudo com erros comuns. O pedido seria: \"Mostre os comentários da página, do mais novo para o mais antigo\".",
        },
        { type: "code", label: "Primeira versão", code: firstVersion },
        {
          type: "paragraph",
          text: "Em um teste rápido, os comentários aparecem na tela. Tente achar os quatro problemas antes de continuar.",
        },
      ],
    },
    {
      heading: "Os quatro problemas",
      blocks: [
        {
          type: "list",
          items: [
            "**A ordem não muda:** se a data vier como texto, por exemplo \"2026-12-29\", subtrair uma da outra não dá um número. A lista fica como estava.",
            "**A falha passa batida:** o fetch não trata uma resposta de erro do servidor, como 404 ou 500, como falha. É preciso conferir resposta.ok.",
            "**O comentário pode virar código:** o innerHTML lê o texto como HTML. Uma pessoa mal-intencionada pode usar isso para rodar um script na página. A [documentação da MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML) alerta para esse risco.",
            "**A tela vazia não explica nada:** sem comentários, a pessoa vê um espaço em branco e não sabe se deu erro.",
          ],
        },
      ],
    },
    {
      heading: "Como fica depois da revisão",
      blocks: [
        { type: "code", label: "Versão revisada", code: reviewedVersion },
        {
          type: "paragraph",
          text: "Ficou maior porque agora responde ao que a primeira versão ignorava: a data é convertida, a falha é tratada, o comentário entra como texto e a pessoa sempre recebe um aviso.",
        },
        { type: "quote", text: "A IA respondeu ao pedido. A revisão cuidou do que faltou pedir." },
      ],
    },
    {
      heading: "A lista para salvar",
      blocks: [
        {
          type: "list",
          items: [
            "**Pedido:** ele faz o que foi pedido, ou algo parecido?",
            "**Dados:** o que acontece com texto vazio, data estranha ou lista sem itens?",
            "**Falha:** e se a internet cair ou o servidor responder com erro?",
            "**Segurança:** o que a pessoa digita vai parar em HTML, em uma consulta ao banco ou em um endereço?",
            "**Segredos:** existe senha ou chave escrita no código?",
            "**Dependências:** a biblioteca sugerida existe, é mantida e é necessária?",
            "**Explicação:** você consegue explicar cada linha com as suas palavras?",
          ],
        },
        {
          type: "paragraph",
          text: "Se a última resposta for não, ainda não é hora de usar. Pergunte, leia a documentação e teste até entender.",
        },
      ],
    },
    {
      heading: "O que isso ensina sobre estudar com IA",
      blocks: [
        {
          type: "paragraph",
          text: "Um bom exercício é pedir uma solução, procurar os erros por conta própria e só depois pedir uma revisão. Assim a ferramenta ajuda no estudo sem fazer a parte que ensina.",
        },
      ],
    },
  ],
  sources: [
    {
      label: "Veracode: 2026 GenAI Code Security Report (em inglês)",
      href: "https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk",
    },
    {
      label: "MDN: Element.innerHTML, considerações de segurança (em inglês)",
      href: "https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML",
    },
  ],
};
