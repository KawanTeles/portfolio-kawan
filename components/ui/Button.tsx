"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
};

/**
 * Primário: fundo laranja sólido + glow no hover (único glow do site).
 * Secundário: borda de aço com fill subindo de baixo para cima no hover.
 */
export function Button({ children, href, variant = "primary", external = false, className }: ButtonProps) {
  const base =
    "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-2xl px-7 py-3.5 font-mono text-[15px] font-bold uppercase tracking-wider transition-all duration-300";

  const primary =
    "bg-orange text-[#0b0e11] hover:shadow-glow";

  const secondary =
    "border border-steel/50 text-text";

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(base, variant === "primary" ? primary : secondary, className)}
    >
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-full" />
      )}
      {variant === "secondary" && (
        <span className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-steel/15 transition-transform duration-300 group-hover:scale-y-100" />
      )}
      <span className="relative z-10">{children}</span>
    </Link>
  );
}
