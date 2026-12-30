import { DiaryEntry, DiaryGap, DiaryResult, DiarySectionId } from "@/types";
import { isGap } from "@/data/diary";
import { GapNote } from "@/components/diary/DiaryBody";

function Side({ value }: { value: DiaryResult | DiaryGap }) {
  if (isGap(value)) return <GapNote gap={value.gap} />;
  return (
    <p>
      {value.figure && (
        <span className="mb-2 block font-heading text-4xl font-semibold tracking-tight text-text sm:text-5xl">
          {value.figure}{" "}
        </span>
      )}
      {value.text}
    </p>
  );
}

/** Sections left out don't show the box. */
const labels: Partial<Record<DiarySectionId, [string, string]>> = {
  problemas: ["O erro comum", "O que funciona"],
  ia: ["Antes", "Agora"],
  profissoes: ["Antes", "Agora"],
};

/** The diary's signature: two short sides that sum up the text. */
export function BeforeNow({ entry }: { entry: DiaryEntry }) {
  const sides = labels[entry.section];
  if (!sides) return null;
  const [before, now] = sides;
  return (
    <section
      aria-label={`${before} e ${now.toLowerCase()}`}
      className="mt-10 grid overflow-hidden rounded-2xl border border-border sm:grid-cols-2"
    >
      <div className="bg-bg-secondary p-6 text-base leading-relaxed text-text-secondary sm:p-7">
        <h2 className="mb-3 font-heading text-2xl font-semibold text-text-muted">{before}</h2>
        <Side value={entry.before} />
      </div>
      <div className="bg-accent-dim p-6 text-base leading-relaxed text-text sm:p-7">
        <h2 className="mb-3 font-heading text-2xl font-semibold text-accent">{now}</h2>
        <Side value={entry.now} />
      </div>
    </section>
  );
}
