import Link from "next/link";
import { DiaryBlock } from "@/types";
import { DiaryPicture } from "@/components/diary/DiaryPicture";

/** Turns [text](href) into links and **text** into gold highlights. */
export function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-accent">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    const className =
      "text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent";
    return href.startsWith("/") ? (
      <Link key={index} href={href} className={className}>
        {label}
      </Link>
    ) : (
      <a key={index} href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  });
}

/** Never reaches the public site: the build stops while a published entry has gaps. */
export function GapNote({ gap }: { gap: string }) {
  return (
    <p className="rounded-xl border border-dashed border-accent/60! bg-accent-dim px-5 py-4 text-base leading-relaxed text-text">
      <strong className="block font-heading text-sm font-semibold text-accent">Falta a sua parte</strong>
      {gap}
    </p>
  );
}

function Block({ block }: { block: DiaryBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="list-disc space-y-3 pl-5 marker:text-accent">
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <p className="py-4 font-heading text-2xl leading-snug font-medium tracking-tight text-balance text-accent sm:text-3xl">
          {block.text}
        </p>
      );
    case "code":
      return (
        <figure className="overflow-hidden rounded-2xl border border-border bg-bg-secondary">
          <figcaption className="border-b border-border px-5 py-3 font-heading text-sm font-medium text-accent">
            {block.label}
          </figcaption>
          {/* Focusable so keyboard users can scroll long lines. */}
          <pre
            tabIndex={0}
            aria-label={block.label}
            className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-text"
          >
            <code>{block.code}</code>
          </pre>
        </figure>
      );
    case "image":
      return (
        <figure>
          <DiaryPicture photo={block.photo} sizes="(min-width: 768px) 680px, 100vw" className="rounded-2xl" />
          {block.caption && (
            <figcaption className="mt-3 text-sm text-text-muted">{block.caption}</figcaption>
          )}
        </figure>
      );
    case "gap":
      return <GapNote gap={block.gap} />;
  }
}

export function DiaryBlocks({ blocks }: { blocks: DiaryBlock[] }) {
  return (
    <div className="mt-5 space-y-5 text-lg leading-[1.75] text-text/80">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
