import Link from "next/link";
import { DiaryEntry } from "@/types";
import { entryReadingMinutes } from "@/data/diary";
import { DiaryPicture } from "@/components/diary/DiaryPicture";
import { cn } from "@/lib/utils";

export function DiaryCard({
  entry,
  featured = false,
  headingLevel: Heading = "h2",
}: {
  entry: DiaryEntry;
  /** Wide card, for the highlight at the top of the page. */
  featured?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-secondary transition-colors hover:border-accent/60!",
        featured && "md:grid md:grid-cols-[1.15fr_1fr]"
      )}
    >
      {entry.phrase ? (
        <p
          aria-hidden="true"
          className="flex aspect-[16/10] w-full items-end bg-accent-dim p-6 font-heading text-3xl leading-tight font-semibold tracking-tight text-balance text-accent transition-colors group-hover:bg-accent group-hover:text-bg sm:p-7"
        >
          “{entry.phrase}”
        </p>
      ) : (
        <DiaryPicture
          photo={entry.cover}
          sizes={featured ? "(min-width: 768px) 560px, 100vw" : "(min-width: 768px) 520px, 100vw"}
          reveal
          decorative
          className={cn("aspect-[16/10] w-full", featured && "md:aspect-auto md:h-full md:min-h-[380px]")}
        />
      )}

      <div className={cn("flex flex-1 flex-col p-6 sm:p-7", featured && "md:justify-center lg:p-12")}>
        <Heading
          className={cn(
            "font-heading text-xl leading-snug font-semibold tracking-tight text-balance text-text transition-colors group-hover:text-accent",
            featured && "sm:text-3xl"
          )}
        >
          {/* The link covers the whole card, but its name is only the title. */}
          <Link href={`/diario-dev/${entry.slug}`} className="after:absolute after:inset-0">
            {entry.title}
          </Link>
        </Heading>
        <p className="mt-3 text-base leading-relaxed text-text-secondary">{entry.description}</p>
        <p className={cn("pt-5 text-sm text-text-muted", !featured && "mt-auto")}>
          {entry.draft && <span className="text-accent">Rascunho · </span>}
          {entryReadingMinutes(entry)} min de leitura
        </p>
      </div>
    </article>
  );
}
