// Draft: the "_" in the folder name keeps /dicas out of the site. See README, "Área Dicas".
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import {
  articles,
  formatArticleDate,
  getArticle,
  headingId,
  readingMinutes,
} from "@/data/articles";
import { getServicePage } from "@/data/servicePages";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Container } from "@/components/ui/Container";
import { ContactCta } from "@/components/sections/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { RightNav } from "@/components/layout/RightNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { siteUrl, ogImage } from "@/lib/site";
import { whatsappMessages } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const url = `${siteUrl}/dicas/${article.slug}`;
  const title = `${article.seoTitle} | ${profile.name}`;

  return {
    title: { absolute: title },
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url,
      title,
      description: article.description,
      siteName: profile.name,
      images: [ogImage],
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.description,
      images: [ogImage.url],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = `${siteUrl}/dicas/${article.slug}`;
  const updatedAt = article.updatedAt ?? article.publishedAt;
  const message = whatsappMessages.article(article.title);
  const servicePage = getServicePage(article.serviceSlug);
  const otherArticles = articles.filter((other) => other.slug !== article.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        url,
        mainEntityOfPage: url,
        image: `${siteUrl}${ogImage.url}`,
        datePublished: article.publishedAt,
        dateModified: updatedAt,
        inLanguage: "pt-BR",
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Dicas", item: `${siteUrl}/dicas` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <MobileMenu homeHref="/" message={message} onDesktop />

      <div aria-hidden="true" className="reading-progress" />
      <main id="main-content" className="pt-20">
        <Container className="max-w-5xl pt-8 sm:pt-16">
          <article className="mx-auto max-w-[680px] pb-16 sm:pb-24">
            <Link
              href="/dicas"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Todas as dicas
            </Link>

            <header className="pt-6 sm:pt-8">
              <p className="text-sm font-medium text-accent">{article.category}</p>
              <h1 className="mt-3 font-heading text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-text sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 text-sm text-text-muted">
                <time dateTime={updatedAt}>
                  {article.updatedAt ? "Atualizado em " : ""}
                  {formatArticleDate(updatedAt)}
                </time>{" "}
                · {readingMinutes(article)} min de leitura
              </p>
            </header>

            <Image
              src={`/images/dicas/${article.slug}.svg`}
              alt={article.coverAlt}
              width={640}
              height={400}
              loading="eager"
              unoptimized
              className="mt-8 h-auto w-full rounded-2xl"
            />

            <p className="mt-8 rounded-xl bg-bg-secondary px-5 py-4 text-base leading-relaxed text-text-secondary">
              <strong className="font-semibold text-text">Para quem é: </strong>
              {article.audience}
            </p>

            <div className="mt-8 space-y-5 text-xl leading-relaxed text-text">
              {article.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {article.sections.map((section) => (
              <section
                key={section.heading}
                id={headingId(section.heading)}
                className="mt-14 scroll-mt-24"
              >
                <h2 className="font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-5 space-y-5 text-lg leading-[1.75] text-text/80">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul className="list-disc space-y-3 pl-5 marker:text-accent">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            {servicePage && (
              <Link
                href={`/servicos/${servicePage.slug}`}
                className="mt-14 inline-flex items-center gap-2 text-lg font-medium text-accent transition-colors hover:text-accent/80"
              >
                {servicePage.seoTitle}: veja como funciona
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            )}

            <footer className="mt-14 flex items-center gap-4 border-t border-border pt-8">
              <Image
                src="/images/avatar-face.webp"
                alt=""
                width={56}
                height={56}
                unoptimized
                className="h-14 w-14 rounded-full object-cover"
              />
              <p className="text-base leading-relaxed text-text-secondary">
                <span className="block font-medium text-text">Escrito por {profile.name}</span>
                Crio, refaço e cuido de sites para empresas.
              </p>
            </footer>
          </article>

          <aside aria-labelledby="outras-dicas-heading" className="border-t border-border pt-14">
            <h2
              id="outras-dicas-heading"
              className="font-heading text-2xl font-semibold tracking-tight text-text"
            >
              Continue lendo
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
              {otherArticles.map((other) => (
                <li key={other.slug}>
                  <ArticleCard article={other} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </aside>

          <ContactCta
            title="Quer ajuda com o seu site?"
            text="Me conte a sua situação e eu digo por onde começar."
            message={message}
          />
          <div className="lg:pb-20">
            <Footer />
          </div>
        </Container>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </main>

      <RightNav hrefPrefix="/" activeId="dicas" horizontal />
    </>
  );
}
