import { cn } from "@/lib/utils";

/** Titled block of /diario-dev. */
export function DiarySection({
  id,
  title,
  intro,
  className,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className={cn("pt-20 sm:pt-28", className)}>
      <h2
        id={`${id}-heading`}
        className="font-heading text-3xl font-semibold tracking-tight text-balance text-text sm:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">{intro}</p>
      )}
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  );
}
