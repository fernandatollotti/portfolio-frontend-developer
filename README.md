# Portfólio — Front-end Developer

Portfólio pessoal construído com Next.js (App Router), React, TypeScript e Tailwind CSS.
Estrutura, navegação e composição inspiradas no template Isak; identidade visual própria em dark mode
(`#0D0D11` + `#DAB061`).

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Onde editar o conteúdo

Todo o conteúdo (textos, projetos, experiência, serviços etc.) fica isolado em `src/data/`,
separado dos componentes — edite esses arquivos para colocar suas informações reais:

| Arquivo | Conteúdo |
|---|---|
| `src/data/profile.ts` | Nome, cargo, headline do hero, bio, localização, contato, redes sociais, título/descrição/palavras-chave de SEO |
| `src/data/projects.ts` | Projetos (nome, categoria, descrição, imagem, link) |
| `src/data/experience.ts` | Timeline de formação & experiência |
| `src/data/services.ts` | Serviços oferecidos |
| `src/data/process.ts` | Etapas do processo de trabalho |
| `src/data/technologies.ts` | Lista de tecnologias (stack) |
| `src/data/testimonials.ts` | Depoimentos de clientes |
| `src/data/clients.ts` | Clientes/empresas atendidas |
| `src/data/nav.ts` | Itens do menu de navegação |
| `src/data/servicePages.ts` | Conteúdo das páginas de serviço (`/servicos/...`) |
| `src/data/articles.ts` | Artigos da área Dicas (rascunho, fora do ar) |
| `src/data/diary/` | Entradas, termos, profissões e fotos do Diário Dev (`/diario-dev`) |
| `src/lib/whatsapp.ts` | Número e mensagens do WhatsApp, uma por origem |

Nome, foto (`public/images/avatar.webp`) e projetos (`public/images/projects/*.jpg`) já estão com
dados reais. **Ainda são placeholder**: e-mail e links de redes sociais (`profile.ts`), depoimentos
(`testimonials.ts`) e clientes/empresas da seção "Clientes" (`clients.ts`) — não publique
depoimentos ou clientes como reais sem que sejam.

## Contato

Não há mais uma seção/formulário de contato dedicado — o convite "Vamos conversar" (no hero e no
card do perfil) leva direto para o WhatsApp. Todos os links usam `WhatsAppLink`, que registra o
evento `whatsapp_click` no GA4 (exceto para quem recusou os cookies), com a página e a posição do botão. O botão de chat flutuante (`ChatButton`) está oculto em `src/app/page.tsx`.
Todos os contatos ficam em `src/data/profile.ts`.

## SEO

`NEXT_PUBLIC_SITE_URL` alimenta o `metadataBase`, o `sitemap.xml` (`src/app/sitemap.ts`) e o
`robots.txt` (`src/app/robots.ts`). Sem a variável, o padrão é `https://fernandatollotti.com.br`.
A imagem de Open Graph é gerada no build em `src/app/og-image.png/route.tsx` e publicada como
`/og-image.png` (com extensão, para ser servida como `image/png` em hospedagem estática).

### Estratégia de SEO

O conteúdo está escrito sem foco em uma cidade específica no momento (posicionamento
nacional/remoto). Se quiser voltar a mirar SEO local, edite os campos abaixo em
`src/data/profile.ts` seguindo o mesmo padrão:

- **Palavra-chave primária**: algo como "Desenvolvedora Front-end em [Cidade]" — usada no H1 do
  hero (`heroHeadline`), no eyebrow (`tagline`), no `<title>` (`seoTitle`) e na meta description
  (`seoDescription`).
- **Palavras-chave secundárias**: `keywords` — usadas na tag `<meta name="keywords">` e como guia
  para o texto (bio, serviços). Ajuste para os serviços que você realmente oferece.
- `seoTitle` e `seoDescription` são **separados** de `heroHeadline`/`heroDescription` de propósito:
  o título/descrição de busca precisam ser curtos e objetivos (título ≤ 60 caracteres, descrição
  ≤ 160), enquanto o texto do hero pode ser um pouco mais longo e humano.
- Para SEO local funcionar de verdade, a cidade precisa aparecer no conteúdo visível (hero, bio,
  serviços), não só nos dados estruturados (`Person` JSON-LD em `src/app/layout.tsx`, campo
  `address.addressLocality`).

Depois de publicar, valide com:
- [Google Rich Results Test](https://search.google.com/test/rich-results) para o JSON-LD
- [PageSpeed Insights](https://pagespeed.web.dev) para Core Web Vitals
- Google Search Console (veja abaixo) para indexação e consultas de busca reais

### Analytics e Search Console

- **Google Analytics 4**: a propriedade `G-HME1HCRWZX` (a mesma do site anterior, para manter o
  histórico) está definida em `src/lib/site.ts`. Pode ser trocada pela variável
  `NEXT_PUBLIC_GA_ID`. Só carrega em build de produção, exceto para quem recusou no aviso de cookies —
  visitas em `npm run dev` não são contadas.
- `NEXT_PUBLIC_GTM_ID` (opcional): se definido, carrega o Google Tag Manager no lugar do GA4.
- `GOOGLE_SITE_VERIFICATION`: código de verificação do
  [Search Console](https://search.google.com/search-console) (método "HTML tag" — cole só o
  valor do atributo `content`, não a tag inteira).

Depois de configurar o Search Console, envie o sitemap (`/sitemap.xml`) para acompanhar indexação
e as palavras-chave que realmente trazem tráfego orgânico — é esse relatório que valida (ou não)
as palavras-chave escolhidas aqui, então revise periodicamente e ajuste o conteúdo.

**LGPD**: o Analytics carrega na entrada (legítimo interesse) e é desligado para quem clica em
**Recusar** no aviso de cookies (`src/components/CookieConsent.tsx`). A política fica em `/politica-de-privacidade`.

## Build

O site é sempre exportado como estático (`output: "export"`): `npm run build` gera a pasta `out/`,
pronta para qualquer hospedagem estática. Para conferir o resultado localmente:

```bash
npm run build
npx serve out
```

## Deploy (Cloudflare Workers)

O site é um Cloudflare Worker só com arquivos estáticos (sem código de servidor), configurado em
`wrangler.jsonc`:

- `assets.directory: ./out` — publica o export estático.
- `not_found_handling: 404-page` — endereços inexistentes mostram o `404.html`.
- `workers_dev: false` e `preview_urls: false` — o site **só** existe no domínio próprio (não há
  endereço `*.workers.dev` duplicado para o Google indexar).
- `routes` com `custom_domain: true` — liga `fernandatollotti.com.br` e `www` ao Worker; o
  Cloudflare cria os registros DNS no deploy.

Configuração (uma vez só) em **Workers & Pages → Create → Import a repository**, escolhendo este
repositório, com Build command `npm run build` e Deploy command `npx wrangler deploy` (padrão).
Depois disso, todo push na `master` publica sozinho. A versão do Node vem do `.nvmrc`; o endereço
do site já tem padrão `https://fernandatollotti.com.br` (`src/lib/site.ts`), então não há variáveis
de ambiente obrigatórias.

- **Headers de segurança e cache**: `public/_headers`.
- **www → domínio principal**: **Rules → Redirect Rules** (modelo "Redirect from WWW to root").
- **Rocket Loader** (Speed → Optimization) deve ficar **desligado** — ele reescreve os scripts da
  página e quebra a hidratação do React/Next.js.

## Diário Dev

Blog em `/diario-dev`, em três partes: problemas comuns em sites (`section: "problemas"`, o mais novo
em destaque), termos explicados (`section: "termos"` ou `"ia"`, com a frase do cartão em `phrase`) e profissões
(`section: "profissoes"`, que precisa de um item em `careers.ts` para aparecer). Explique de forma
geral, com exemplos fictícios: não use este site nem clientes como caso. Números só com fonte. A IA aparece só como estudo, nunca como parte de projetos de clientes.

Os termos, o post de IA e as profissões estão ocultos: para mostrar de novo, tire a seção de `hiddenSections`, em `sections.ts`.

**Completar um rascunho**

1. Rode `npm run dev` e abra `/diario-dev`. As caixas "Falta a sua parte" mostram o que escrever.
2. Em `src/data/diary/<slug>.ts`, troque cada `{ type: "gap", gap: "..." }` por
   `{ type: "paragraph", text: "..." }`. Em `before` e `now`, troque `{ gap: "..." }` por
   `{ figure: "117 KB", text: "..." }` (`figure` é opcional).
   Nos textos e listas, `[texto](link)` vira link e `**texto**` fica em dourado.
3. Ajuste `publishedAt` para o dia da publicação e mude para `draft: false`.

**Criar uma entrada:** copie um arquivo de `src/data/diary/`, use o próximo `number` e inclua a
entrada em `allEntries`, no `index.ts`. As fotos ficam em `public/images/diario` (`-800.webp`,
`-1200.webp` e `-1600.webp`, em qualidade 62) e são registradas com autor e link em `photos.ts`. Ao mudar um texto já publicado,
preencha `updatedAt`.

Rascunhos não entram na build. Ela para com um aviso se uma entrada publicada ainda tiver lacunas, apontar para um rascunho
ou se nenhuma estiver publicada. Para testar a build com rascunhos: `INCLUDE_DRAFTS=1 npm run build`
(no PowerShell: `$env:INCLUDE_DRAFTS=1; npm run build`). Não publique o resultado desse teste.

Sitemap, RSS (`/diario-dev/feed.xml`), dados estruturados e imagem de compartilhamento são gerados
sozinhos.

## Área Dicas (rascunho, fora do ar)

As páginas estão em `src/app/_dicas`. O `_` no nome da pasta impede que o Next.js publique a rota.
Para colocar no ar:

1. Renomeie `src/app/_dicas` para `src/app/dicas`.
2. Inclua `{ id: "dicas", label: "Dicas", icon: "tips", href: "/dicas" }` em `src/data/nav.ts`.
3. Inclua o link em `Footer.tsx`, os artigos em `sitemap.ts` e, se quiser, um link em `src/data/problems.ts`.
