import { MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { Signature } from "@/components/ui/Signature";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { monogramPath } from "@/lib/logo";
import { cn } from "@/lib/utils";

export function MobileMenu({
  homeHref = "#home",
  message,
  onDesktop = false,
  monogram = false,
}: {
  homeHref?: string;
  message?: string;
  /** Keeps the bar on large screens too, for pages without the sidebar. */
  onDesktop?: boolean;
  /** Shows the FT mark, as in the home watermark, instead of the full signature. */
  monogram?: boolean;
} = {}) {
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-5 border-b border-border bg-bg/90 px-6 py-3 backdrop-blur",
        !onDesktop && "lg:hidden"
      )}
    >
      <a href={homeHref} className="flex min-h-11 min-w-0 items-center">
        {monogram ? (
          <svg viewBox="0 0 64 64" role="img" aria-label={profile.name} className="h-11 w-11 fill-accent">
            <path d={monogramPath} />
          </svg>
        ) : (
          <Signature className="h-7 w-auto max-w-full object-contain object-left sm:h-9" />
        )}
      </a>

      <WhatsAppLink
        message={message}
        position="topo"
        className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-accent px-4 font-heading text-sm font-medium text-bg transition-colors hover:bg-accent/90"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp
      </WhatsAppLink>
    </header>
  );
}
