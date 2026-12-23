import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { problems } from "@/data/problems";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";

/** Objections from people who think they don't need a site — answered plainly. */
export function Problems({ message }: { message?: string } = {}) {
  return (
    <section
      id="problemas"
      aria-labelledby="problemas-heading"
      className="scroll-mt-24 border-b border-border py-14 sm:py-20"
    >
      <Reveal>
        <SectionTitle
          eyebrow="Antes de você perguntar"
          title="Talvez você esteja pensando…"
          description="As dúvidas mais comuns de quem ainda não tem site, ou tem e não vê resultado."
          headingId="problemas-heading"
        />
      </Reveal>

      <ul className="max-w-3xl">
        {problems.map((problem, index) => (
          <Reveal
            key={problem.id}
            as="li"
            delay={index * 60}
            className="border-t border-border py-8 first:border-t-0 first:pt-0"
          >
            <h3 className="font-heading text-xl font-semibold text-text sm:text-2xl">
              {problem.title}
            </h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary">
              {problem.description}
            </p>
            {problem.link && (
              <Link
                href={problem.link.href}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent/80"
              >
                {problem.link.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </Reveal>
        ))}
      </ul>

      <Reveal>
        <p className="mt-12 max-w-2xl text-base leading-relaxed text-text">
          Ainda na dúvida? Me mande o link do seu Instagram ou do seu site no WhatsApp. Eu olho e
          te digo, sem compromisso, se um site faz sentido para você agora.{" "}
          <WhatsAppLink
            message={message}
            position="duvidas"
            className="font-medium text-accent underline underline-offset-4 hover:no-underline"
          >
            Falar no WhatsApp
          </WhatsAppLink>
        </p>
      </Reveal>
    </section>
  );
}
