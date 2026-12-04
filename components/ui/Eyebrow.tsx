import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Rótulo mono acima de títulos de seção: texto simples, sem enfeite. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("font-mono text-xs uppercase tracking-widest text-steel", className)}>{children}</span>;
}
