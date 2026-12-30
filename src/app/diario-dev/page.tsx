import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { diaryEntries, entryUpdatedAt, getEntry, isoDateTime } from "@/data/diary";
import { diaryCareers } from "@/data/diary/careers";
import { coverHome } from "@/data/diary/photos";
import { diarySections, hiddenSections } from "@/data/diary/sections";
import { DiaryCard } from "@/components/diary/DiaryCard";
import { DiaryPicture } from "@/components/diary/DiaryPicture";
import { DiarySection } from "@/components/diary/DiarySection";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCta } from "@/components/sections/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { RightNav } from "@/components/layout/RightNav";
import { diaryDescription, diaryFeed, diaryName, diaryUrl, entryUrl } from "@/lib/diary";
import { ogImage, siteUrl } from "@/lib/site";
import { whatsappMessages } from "@/lib/whatsapp";

const title = `${diaryName}: problemas comuns em sites | ${profile.name}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: diaryDescription,
  alternates: { canonical: diaryUrl, types: diaryFeed },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: diaryUrl,
    title,
    description: diaryDescription,
    siteName: profile.name,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description: diaryDescription, images: [ogImage.url] },
};

const moreLink =
  "mt-3 inline-flex items-center gap-2 self-start py-2 text-base font-medium text-text underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent";

export default function DiaryPage() {
  const [highlight, ...problems] = diaryEntries.filter((entry) => entry.section === "problemas");
  const explained = diaryEntries.filter((entry) => entry.section === "termos" || entry.section === "ia");
  const linkedin = profile.socials.find((social) => social.icon === "linkedin");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${diaryUrl}#blog`,
        name: diaryName,
        description: diaryDescription,
        url: diaryUrl,
        inLanguage: "pt-BR",
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
        blogPost: diaryEntries.map((entry) => ({
          "@type": "BlogPosting",
          "@id": `${entryUrl(entry.slug)}#article`,
          headline: entry.title,
          url: entryUrl(entry.slug),
          datePublished: isoDateTime(entry.publishedAt),
          dateModified: isoDateTime(entryUpdatedAt(entry)),
          author: { "@id": `${siteUrl}/#person` },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          { "@type": "ListItem", position: 2, name: diaryName, item: diaryUrl },
        ],
      },
    ],
  };

  return (
    <>
      <MobileMenu homeHref="/" message={whatsappMessages.diary} onDesktop monogram />

      <main id="main-content">
        <header className="relative isolate flex min-h-[560px] items-end overflow-hidden pt-28 pb-40 sm:min-h-[640px] sm:pb-48">
          <DiaryPicture
            photo={coverHome}
            sizes="100vw"
            priority
            decorative
            className="absolute! inset-0 -z-20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-bg/50 to-bg/20"
          />
          <Container className="max-w-6xl">
            <h1 className="font-heading font-semibold text-text">
              <span className="block text-6xl leading-[0.95] tracking-tighter sm:text-8xl lg:text-9xl">
                Diário Dev<span className="text-accent">.</span>
              </span>{" "}
              <span className="mt-6 block max-w-2xl text-xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
                Problemas comuns em sites e como resolver
              </span>
            </h1>
          </Container>
        </header>

        <Container className="relative -mt-28 max-w-6xl sm:-mt-36">
          {highlight && (
            <>
              <DiaryCard entry={highlight} featured />
              {problems.length > 0 && (
                <ul className="mt-6 grid gap-6 md:grid-cols-2">
                  {problems.map((entry, index) => (
                    <Reveal key={entry.slug} as="li" delay={index * 80}>
                      <DiaryCard entry={entry} />
                    </Reveal>
                  ))}
                </ul>
              )}
            </>
          )}

          {explained.length > 0 && (
            <DiarySection id="termos" title="Termos usados no dia a dia">
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {explained.map((entry, index) => (
                  <Reveal key={entry.slug} as="li" delay={(index % 3) * 80}>
                    <DiaryCard entry={entry} headingLevel="h3" />
                  </Reveal>
                ))}
              </ul>
            </DiarySection>
          )}

          {!hiddenSections.includes("profissoes") && (
            <DiarySection
              id="profissoes"
              title={diarySections.profissoes}
              intro="A inteligência artificial criou funções e fez outras crescerem. Nem todas pedem código."
            >
              <ul className="grid gap-6 lg:grid-cols-3">
                {diaryCareers.map(({ name, does, fits, entrySlug, source }) => (
                  <li key={name} className="flex flex-col rounded-2xl border border-border bg-bg-secondary p-6 sm:p-7">
                    <h3 className="font-heading text-2xl leading-snug font-semibold tracking-tight text-balance text-text">
                      {name}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-text-secondary">{does}</p>
                    <p className="mt-4 mb-2 text-base leading-relaxed text-text-secondary">
                      <span className="font-medium text-accent">Combina com:</span> {fits}
                    </p>
                    {entrySlug && getEntry(entrySlug) && (
                      <Link href={`/diario-dev/${entrySlug}`} className={`${moreLink} mt-auto`} aria-label={`Conhecer a profissão ${name}`}>
                        Conhecer a profissão
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                    {source && (
                      <a href={source.href} target="_blank" rel="noopener noreferrer" className={`${moreLink} mt-auto`}>
                        {source.label}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                {linkedin && (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses("secondary")}
                  >
                    Acompanhar no LinkedIn
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </DiarySection>
          )}

          <ContactCta
            title="Seu site está com algum problema?"
            text="Se precisar de ajuda com o seu site, entre em contato comigo."
            message={whatsappMessages.diary}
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

      <RightNav hrefPrefix="/" activeId="diario-dev" horizontal />
    </>
  );
}
