"use client";

import { useMemo } from "react";
import Link from "next/link";
import { nav, sectionAliases } from "@/data/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

/** Indicador vertical de seções no desktop: bolinhas, a ativa cresce e fica laranja; o nome só aparece ao passar o mouse. */
export function SectionIndicator() {
  const navIds = useMemo(() => nav.map((n) => n.id), []);
  const [activeId, selectSection] = useActiveSection(navIds, sectionAliases);

  return (
    <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex">
      {nav.map((item) => {
        const isActive = activeId === item.id;
        return (
          <Link
            key={item.id}
            href={`#${item.id}`}
            onClick={() => selectSection(item.id)}
            className="group flex items-center gap-3"
            aria-label={item.label}
            aria-current={isActive ? "true" : undefined}
          >
            <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-wider text-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {item.label}
            </span>
            <span
              className={cn(
                "block rounded-full border transition-all duration-300",
                isActive ? "h-3 w-3 border-orange bg-orange" : "h-2 w-2 border-muted bg-transparent group-hover:border-orange"
              )}
            />
          </Link>
        );
      })}
    </div>
  );
}
