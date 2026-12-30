"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

type TocItem = { id: string; label: string };

function TocList({ items, activeId }: { items: TocItem[]; activeId?: string }) {
  return (
    <ol className="space-y-1">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={item.id === activeId ? "location" : undefined}
            className={cn(
              "block py-1.5 text-sm leading-snug transition-colors hover:text-accent",
              item.id === activeId ? "text-accent" : "text-text-secondary"
            )}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function DiaryToc({ items }: { items: TocItem[] }) {
  const activeId = useActiveSection(items.map((item) => item.id));

  return (
    <>
      <details className="group mb-10 rounded-xl border border-border bg-bg-secondary px-5 py-3 lg:hidden">
        <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between font-heading text-base font-medium text-text">
          O que você vai ler
          <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <nav aria-label="Índice" className="pt-2 pb-1">
          <TocList items={items} />
        </nav>
      </details>

      <nav aria-label="Índice" className="sticky top-28 hidden lg:block">
        <p className="mb-3 font-heading text-base font-medium text-text">O que você vai ler</p>
        <TocList items={items} activeId={activeId} />
      </nav>
    </>
  );
}
