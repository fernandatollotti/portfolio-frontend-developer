import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { BrandWaves, CodeSymbol } from "@/components/ui/BrandWaves";
import { Button, buttonClasses } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate flex scroll-mt-24 flex-col justify-center border-b border-border pt-6 pb-14 sm:py-20 lg:min-h-[92vh]"
    >
      {/* Bleeds through the Container padding to the column edges; `isolate` on the
          section keeps the negative z-index behind the content only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 inset-y-0 -z-10 overflow-hidden sm:-inset-x-10"
      >
        <BrandWaves
          variant="hero"
          className="absolute inset-x-0 bottom-0 h-auto w-full mask-b-from-70% opacity-60 sm:opacity-100"
        />
        <CodeSymbol className="absolute top-16 right-16 hidden w-44 opacity-25 xl:block" />
      </div>

      {/* Mobile only — on desktop the photo lives in the sidebar card. The <source>
          keeps desktop from downloading it. */}
      <div className="mb-5 flex items-center gap-4 sm:mb-8 lg:hidden">
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
          />
          <img
            src="/images/avatar-face.webp"
            alt={`Foto de perfil de ${profile.name}`}
            width={256}
            height={256}
            className="h-20 w-20 rounded-full border-2 border-accent/60 object-cover p-1 sm:h-32 sm:w-32"
          />
        </picture>
        <p className="text-base font-medium text-accent sm:text-lg">{profile.role}</p>
      </div>

      <Reveal>
        <h1
          id="home-heading"
          className="max-w-3xl font-heading text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-text sm:text-5xl xl:text-6xl"
        >
          {profile.heroHeadline}
        </h1>
      </Reveal>

      <Reveal delay={80}>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {profile.heroDescription}
        </p>
      </Reveal>

      <Reveal delay={160}>
        <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
          <WhatsAppLink position="hero" className={buttonClasses()}>
            Falar no WhatsApp
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </WhatsAppLink>
          <Button href="#projetos" variant="secondary">
            Ver projetos
          </Button>
        </div>
      </Reveal>

      <a
        href="#projetos"
        aria-label="Ir para a próxima seção"
        className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5 transition-colors group-hover:border-accent">
          <span className="h-1.5 w-1.5 animate-scroll-dot rounded-full bg-accent" />
        </span>
      </a>
    </section>
  );
}
