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
      <Signature className="mb-8 h-10 w-auto" />
      <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
        <nav aria-label="Rodapé">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-1 sm:grid-cols-2">
            {servicePages.map((page) => (
              <li key={page.slug}>
                <Link href={`/servicos/${page.slug}`} className={linkClasses}>
                  {services.find((service) => service.id === page.serviceId)?.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/politica-de-privacidade" className={linkClasses}>
                Política de Privacidade
              </Link>
            </li>
          </ul>
        </nav>

        <ul className="flex items-center gap-2 self-start">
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

      <p className="mt-8">
        © {new Date().getFullYear()} {profile.name}. Todos os direitos reservados.
      </p>
    </footer>
  );
}
