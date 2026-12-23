import Image from "next/image";
import Link from "next/link";
import { readingMinutes } from "@/data/articles";
import { Article } from "@/types";

export function ArticleCard({
  article,
  headingLevel: Heading = "h2",
  eager = false,
}: {
  article: Article;
  headingLevel?: "h2" | "h3";
  eager?: boolean;
}) {
  return (
    <Link href={`/dicas/${article.slug}`} className="group block">
      <span className="block overflow-hidden rounded-2xl">
        <Image
          src={`/images/dicas/${article.slug}.svg`}
          alt=""
          width={640}
          height={400}
          loading={eager ? "eager" : "lazy"}
          unoptimized
          className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <p className="mt-5 text-sm text-text-muted">
        {article.category} · {readingMinutes(article)} min de leitura
      </p>
      <Heading className="mt-2 font-heading text-xl leading-snug font-semibold text-balance text-text transition-colors group-hover:text-accent">
        {article.title}
      </Heading>
      <p className="mt-2 text-base leading-relaxed text-text-secondary">{article.description}</p>
    </Link>
  );
}
