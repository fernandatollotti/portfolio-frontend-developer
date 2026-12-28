import { profile } from "@/data/profile";
import { monogramPath } from "@/lib/logo";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-heading" className="relative isolate scroll-mt-24 border-b border-border py-14 sm:py-28">
      {/* FT watermark: beside the title, or beside the text once the column has room.
          The layer reaches past the Container padding to the column edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 inset-y-0 -z-10 overflow-hidden sm:-inset-x-10"
      >
        <svg
          viewBox="0 0 64 64"
          className="absolute top-8 right-4 w-32 fill-accent opacity-[0.07] sm:top-16 sm:w-44 min-[87.5rem]:top-auto min-[87.5rem]:-right-6 min-[87.5rem]:bottom-16 min-[87.5rem]:w-80"
        >
          <path d={monogramPath} />
        </svg>
      </div>

      <Reveal>
        <SectionTitle eyebrow="Sobre" title="Sobre mim" headingId="sobre-heading" />
      </Reveal>
      <div className="max-w-2xl space-y-5">
        {profile.bio.map((paragraph, index) => (
          <Reveal key={index} delay={index * 80}>
            <p className="text-base leading-relaxed text-text-secondary">{paragraph}</p>
          </Reveal>
        ))}
      </div>

      {/* Metrics block removed until there are real, verifiable numbers — see data/metrics.ts. */}
    </section>
  );
}
