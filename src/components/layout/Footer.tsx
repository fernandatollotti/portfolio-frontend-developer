import Link from "next/link";
import { profile } from "@/data/profile";
import { servicePages } from "@/data/servicePages";
import { services } from "@/data/services";
import { Signature } from "@/components/ui/Signature";
import { SocialIcon } from "@/components/ui/SocialIcon";

const linkClasses = "inline-block py-1 transition-colors hover:text-accent";

export function Footer() {
  return (
    <footer className="border-t border-border py-10 pb-32 text-sm text-text-muted lg:pb-10">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
        <Signature className="h-10 w-auto" />
        <ul className="flex items-center gap-2">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <SocialIcon icon={social.icon} className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <nav aria-label="Rodapé" className="mt-8">
        <ul className="flex flex-col gap-x-8 gap-y-1 sm:flex-row sm:flex-wrap">
          {servicePages.map((page) => (
            <li key={page.slug}>
              <Link href={`/servicos/${page.slug}`} className={linkClasses}>
                {services.find((service) => service.id === page.serviceId)?.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/diario-dev" className={linkClasses}>
              Diário Dev
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mt-8 flex flex-col gap-x-8 gap-y-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Todos os direitos reservados.
        </p>
        <Link href="/politica-de-privacidade" className={linkClasses}>
          Política de Privacidade
        </Link>
      </div>
    </footer>
  );
}
