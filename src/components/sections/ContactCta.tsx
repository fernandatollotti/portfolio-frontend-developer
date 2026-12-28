import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { BrandWaves } from "@/components/ui/BrandWaves";
import { Button, buttonClasses } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

export function ContactCta({
  title,
  text,
  message,
}: {
  title: string;
  text: string;
  message?: string;
}) {
  return (
    <section id="contato" aria-labelledby="contato-heading" className="scroll-mt-24 py-14 sm:py-20">
      <div className="relative isolate overflow-hidden rounded-2xl border border-accent/30 bg-accent-dim p-6 sm:p-12">
        <BrandWaves
          variant="cta"
          className="pointer-events-none absolute right-0 bottom-0 -z-10 h-auto w-2/3 opacity-50 sm:w-1/2"
        />
        <h2
          id="contato-heading"
          className="font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl"
        >
          {title}
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary">{text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <WhatsAppLink message={message} position="contato" className={buttonClasses()}>
            Chamar no WhatsApp
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </WhatsAppLink>
          <Button href={`mailto:${profile.email}`} variant="outline" className="max-sm:px-4 max-[359px]:px-2 max-[359px]:text-xs">
            <Mail className="h-4 w-4 text-accent max-sm:hidden" aria-hidden="true" />
            {profile.email}
          </Button>
        </div>
      </div>
    </section>
  );
}
