import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { formatArticleDate, headingId } from "@/data/articles";
import {
  diaryEntries,
  entryReadingMinutes,
  entryUpdatedAt,
  getEntry,
  isoDateTime,
} from "@/data/diary";
import { diarySections } from "@/data/diary/sections";
import { BeforeNow } from "@/components/diary/BeforeNow";
import { DiaryBlocks } from "@/components/diary/DiaryBody";
import { DiaryCard } from "@/components/diary/DiaryCard";
import { DiaryPicture } from "@/components/diary/DiaryPicture";
import { DiaryToc } from "@/components/diary/DiaryToc";
import { Container } from "@/components/ui/Container";
import { ContactCta } from "@/components/sections/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { RightNav } from "@/components/layout/RightNav";
import { diaryFeed, diaryName, diaryUrl, entryOgImage, entryUrl } from "@/lib/diary";
import { siteUrl } from "@/lib/site";
import { whatsappMessages } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return diaryEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/diario-dev/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};

  const url = entryUrl(slug);
  const title = `${entry.seoTitle} | ${profile.name}`;
  const image = { url: entryOgImage(slug), width: 1200, height: 630, alt: entry.title };

  return {
    title: { absolute: title },
    description: entry.description,
    alternates: { canonical: url, types: diaryFeed },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url,
      title,
      description: entry.description,
      siteName: profile.name,
      images: [image],
      publishedTime: isoDateTime(entry.publishedAt),
      modifiedTime: isoDateTime(entryUpdatedAt(entry)),
      authors: [siteUrl],
      section: diarySections[entry.section],
    },
    twitter: { card: "summary_large_image", title, description: entry.description, images: [image.url] },
  };
}

export default async function DiaryEntryPage({ params }: PageProps<"/diario-dev/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();

  const url = entryUrl(slug);
  const updatedAt = entryUpdatedAt(entry);
  const isTerm = entry.section === "termos";
  const message = whatsappMessages.diaryEntry(entry.title);
  // Next in reading order first, then the previous one.
  const related = [entry.number + 1, entry.number - 1]
    .map((number) => diaryEntries.find((other) => other.number === number))
    .filter((other) => other !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: entry.title,
        description: entry.description,
        url,
        mainEntityOfPage: url,
        image: [
          `${siteUrl}/images/diario/${entry.cover.file}-1600.webp`,
          `${siteUrl}${entryOgImage(slug)}`,
        ],
        datePublished: isoDateTime(entry.publishedAt),
        dateModified: isoDateTime(updatedAt),
        articleSection: diarySections[entry.section],
        inLanguage: "pt-BR",
        isPartOf: { "@type": "Blog", "@id": `${diaryUrl}#blog`, name: diaryName, url: diaryUrl },
        author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name, url: siteUrl },
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          { "@type": "ListItem", position: 2, name: diaryName, item: diaryUrl },
          { "@type": "ListItem", position: 3, name: entry.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <MobileMenu homeHref="/" message={message} onDesktop monogram />
      <div aria-hidden="true" className="reading-progress" />

      <main id="main-content">
        <article>
          <header className="relative isolate flex min-h-[520px] items-end overflow-hidden pt-28 pb-10 sm:min-h-[620px] sm:pb-16">
            <DiaryPicture
              photo={entry.cover}
              sizes="100vw"
              priority
              className="absolute! inset-0 -z-20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-bg/75 to-bg/30"
            />
            <Container className="max-w-6xl">
              <nav aria-label="Breadcrumb" className="text-sm text-text-secondary">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link href="/" className="inline-block py-2 transition-colors hover:text-accent">
                      Início
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href="/diario-dev" className="inline-block py-2 transition-colors hover:text-accent">
                      {diaryName}
                    </Link>
                  </li>
                </ol>
              </nav>
              <h1 className="mt-4 max-w-4xl font-heading text-3xl leading-[1.1] font-semibold tracking-tight text-balance text-text sm:text-5xl lg:text-6xl">
                {entry.title}
              </h1>
              <p className="mt-6 text-sm leading-relaxed text-text-secondary sm:text-base">
                {entry.draft && <span className="text-accent">Rascunho · </span>}
                Por {profile.name} ·{" "}
                <time dateTime={isoDateTime(updatedAt)}>
                  {entry.updatedAt ? "Atualizado em " : ""}
                  {formatArticleDate(updatedAt)}
                </time>{" "}
                · {entryReadingMinutes(entry)} min de leitura
              </p>
            </Container>
          </header>

          <Container className="grid max-w-6xl justify-between pt-8 pb-16 sm:pb-24 lg:grid-cols-[220px_minmax(0,680px)_60px] lg:gap-12 lg:pt-14">
            <div>
              <DiaryToc
                items={entry.sections.map(({ heading }) => ({ id: headingId(heading), label: heading }))}
              />
            </div>

            <div className="min-w-0">
              <p className="text-xl leading-relaxed text-text sm:text-2xl sm:leading-relaxed">
                {entry.summary}
              </p>

              <BeforeNow entry={entry} />

              {entry.sections.map((section) => (
                <section key={section.heading} id={headingId(section.heading)} className="mt-14 scroll-mt-24">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight text-balance text-text sm:text-3xl">
                    {section.heading}
                  </h2>
                  <DiaryBlocks blocks={section.blocks} />
                </section>
              ))}

              {entry.sources && (
                <section aria-labelledby="fontes-heading" className="mt-14">
                  <h2 id="fontes-heading" className="font-heading text-lg font-semibold text-text">
                    Fontes
                  </h2>
                  <ul className="mt-4 space-y-3 text-base leading-relaxed">
                    {entry.sources.map((source) => (
                      <li key={source.href}>
                        <a
                          href={source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-secondary underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <footer className="mt-14 border-t border-border pt-8">
                <div className="flex items-center gap-4">
                  <Image
                    src="/images/avatar-face.webp"
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <p className="text-base leading-relaxed text-text-secondary">
                    <Link href="/#sobre" className="block font-medium text-text transition-colors hover:text-accent">
                      {profile.name}
                    </Link>
                    {profile.role}
                  </p>
                </div>
              </footer>
            </div>
          </Container>
        </article>

        <Container className="max-w-6xl">
          {related.length > 0 && (
            <aside aria-labelledby="continue-heading" className="border-t border-border pt-14">
              <h2
                id="continue-heading"
                className="font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl"
              >
                Continue no diário
              </h2>
              <ul className="mt-8 grid gap-6 md:grid-cols-2">
                {related.map((other) => (
                  <li key={other.slug}>
                    <DiaryCard entry={other} headingLevel="h3" />
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <ContactCta
            title={isTerm ? "Ouviu outro termo e ficou sem entender?" : "Quer conversar sobre isso?"}
            text={
              isTerm
                ? "Me mande a frase do jeito que você ouviu. Eu explico, e ela pode virar o próximo texto daqui."
                : "Me conte como está o seu caminho, ou me chame para falar de uma oportunidade ou de um projeto."
            }
            message={isTerm ? whatsappMessages.diaryTerm : message}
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
