import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { articles, headingId, quickAnswers } from "@/data/articles";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Container } from "@/components/ui/Container";
import { ContactCta } from "@/components/sections/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { RightNav } from "@/components/layout/RightNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { siteUrl, ogImage } from "@/lib/site";
import { whatsappMessages } from "@/lib/whatsapp";

const url = `${siteUrl}/dicas`;
const title = `Dicas para o Site da Sua Empresa | ${profile.name}`;
const description =
  "Dicas diretas para quem tem ou quer ter um site: por que ter um, como contratar um profissional e como cuidar dele depois.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url,
    title,
    description,
    siteName: profile.name,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
};

export default function TipsPage() {
  return (
    <>
      <MobileMenu homeHref="/" message={whatsappMessages.tips} onDesktop />

      <main id="main-content" className="pt-20">
        <Container className="max-w-5xl pt-8 sm:pt-16">
          <header className="pb-10 sm:pb-14">
            <h1 className="font-heading font-semibold tracking-tight text-text">
              <span className="block text-6xl leading-none tracking-tighter sm:text-8xl">
                Dicas<span className="text-accent">.</span>
              </span>{" "}
              <span className="mt-5 block text-xl leading-snug text-balance sm:text-2xl">
                Tudo sobre site que eu explicaria para você em um café.
              </span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary">
              Para quem tem uma empresa e não quer virar especialista em site.
            </p>
          </header>

          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3">
            {articles.map((article, index) => (
              <li key={article.slug}>
                <ArticleCard article={article} eager={index === 0} />
              </li>
            ))}
          </ul>

          <section aria-labelledby="respostas-heading" className="pt-20 pb-6 sm:pt-28">
            <h2
              id="respostas-heading"
              className="font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl"
            >
              Está com pressa? Vá direto à resposta
            </h2>
            <ul className="mt-6 border-t border-border">
              {quickAnswers.map(({ question, slug, heading }) => (
                <li key={question} className="border-b border-border">
                  <Link
                    href={`/dicas/${slug}#${headingId(heading)}`}
                    className="group flex items-center justify-between gap-6 py-5 text-base font-medium text-text transition-colors hover:text-accent sm:text-lg"
                  >
                    {question}
                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <ContactCta
            title="Ficou com alguma dúvida?"
            text="Me conte a situação do seu site, ou da falta dele, e eu digo por onde começar."
            message={whatsappMessages.tips}
          />
          <div className="lg:pb-20">
            <Footer />
          </div>
        </Container>
      </main>

      <RightNav hrefPrefix="/" activeId="dicas" horizontal />
    </>
  );
}
