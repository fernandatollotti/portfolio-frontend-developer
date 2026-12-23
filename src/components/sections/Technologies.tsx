import { technologyGroups } from "@/data/technologies";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";

export function Technologies() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="tecnologias-heading"
      className="scroll-mt-24 border-b border-border py-14 sm:py-28"
    >
      <Reveal>
        <SectionTitle
          eyebrow="Stack técnico"
          title="Tecnologias"
          headingId="tecnologias-heading"
        />
      </Reveal>

      <dl className="space-y-8">
        {technologyGroups.map((group, index) => (
          <Reveal key={group.id} delay={index * 60} className="sm:flex sm:gap-8">
            <dt className="font-heading text-base font-semibold text-text sm:w-32 sm:shrink-0 sm:pt-2">
              {group.title}
            </dt>
            <dd className="mt-3 flex flex-wrap gap-2 sm:mt-0">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-4 py-2 font-heading text-sm text-text-secondary"
                >
                  {item}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
