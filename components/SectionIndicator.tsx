"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { nav, sectionAliases } from "@/data/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

/** Indicador vertical de seções no desktop: bolinhas numeradas, a ativa cresce e mostra o nome. */
export function SectionIndicator() {
  const navIds = useMemo(() => nav.map((n) => n.id), []);
  const [activeId, selectSection] = useActiveSection(navIds, sectionAliases);

  return (
    <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex">
      {nav.map((item, i) => {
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
            <SectionLabel isActive={isActive} label={item.label} index={i} />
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

function SectionLabel({ isActive, label, index }: { isActive: boolean; label: string; index: number }) {
  return (
    <motion.span
      initial={false}
      animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : 8 }}
      transition={{ duration: 0.25 }}
      className="whitespace-nowrap font-mono text-[11px] uppercase tracking-wider text-orange"
    >
      [{String(index + 1).padStart(2, "0")}] {label}
    </motion.span>
  );
}
