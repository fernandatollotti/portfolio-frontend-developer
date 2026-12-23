"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Analytics } from "@/components/Analytics";
import { cn } from "@/lib/utils";

type Consent = "accepted" | "declined" | null;

const STORAGE_KEY = "cookie-consent";

function readConsent(): Consent {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "accepted" || stored === "declined" ? stored : null;
  } catch {
    return null;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getServerSnapshot(): Consent {
  return null;
}

export function CookieConsent() {
  // Reads the persisted choice safely across server/client (no hydration
  // mismatch) — see https://react.dev/reference/react/useSyncExternalStore.
  const persisted = useSyncExternalStore(subscribe, readConsent, getServerSnapshot);
  // Reflects a choice made THIS session immediately, without waiting on the
  // storage event (which only fires in *other* tabs, not the one that wrote it).
  const [chosen, setChosen] = useState<Consent>(null);
  const consent = chosen ?? persisted;
  const pathname = usePathname();
  const hasSidebar = pathname === "/" || pathname.startsWith("/servicos");
  const isTips = pathname.startsWith("/dicas");

  function choose(value: "accepted" | "declined") {
    setChosen(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore — the choice still applies for this page view.
    }
  }

  return (
    <>
      {consent === "accepted" && <Analytics />}

      {consent === null && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className={cn(
            // Mobile: a slim strip, so it never covers the hero buttons.
            "fixed inset-x-4 z-40 flex items-center gap-3 rounded-2xl border border-border bg-bg-secondary p-3 shadow-2xl lg:inset-x-auto lg:bottom-8 lg:max-w-3xl lg:-translate-x-1/2 lg:gap-6 lg:p-5",
            // Pages with the shell: sits above the mobile icon dock and, on desktop, is centered in the
            // content column between the 320px sidebar and the 96px dock (page shell is
            // max 1440px wide). Pages without it: plain centering.
            hasSidebar
              ? "bottom-24 lg:left-[calc(50%_+_112px)] lg:w-[calc(min(100vw,1440px)_-_416px_-_4rem)]"
              : cn("lg:left-1/2 lg:w-[calc(100%_-_4rem)]", isTips ? "bottom-24 lg:bottom-24" : "bottom-4")
          )}
        >
          <p className="flex-1 text-xs leading-snug text-text-secondary lg:text-sm lg:leading-relaxed">
            Usamos cookies de análise, se você aceitar.{" "}
            <span className="hidden lg:inline">O site funciona normalmente se você recusar. </span>
            <Link href="/politica-de-privacidade" className="text-accent underline hover:no-underline">
              Saiba mais
            </Link>
          </p>
          <div className="flex shrink-0 items-center gap-2 lg:gap-3">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-full bg-accent min-h-11 px-3 font-heading lg:px-4 text-sm font-medium text-bg transition-colors hover:bg-accent/90"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={() => choose("declined")}
              className="rounded-full border border-border min-h-11 px-3 font-heading lg:px-4 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
            >
              Recusar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
