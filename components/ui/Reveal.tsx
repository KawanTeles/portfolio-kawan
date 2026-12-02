"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { revealVariants, VIEWPORT_ONCE, REVEAL_EASE, REVEAL_DURATION, REVEAL_CASCADE_STEP, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  /** Atraso fixo em segundos, somado ao atraso gerado por `index` (se houver). */
  delay?: number;
  /** Posição do item numa lista/grid: gera um atraso em cascata de index * 0.11s. */
  index?: number;
  className?: string;
  as?: "div" | "span" | "li";
};

/**
 * Reveal padronizado: fade + sobe + leve tombo em 3D (rotateX) ao entrar na viewport, uma única vez.
 * Com prefers-reduced-motion, o conteúdo aparece direto, sem animação.
 */
export function Reveal({ children, delay = 0, index, className, as = "div" }: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();
  const totalDelay = delay + (index !== undefined ? index * REVEAL_CASCADE_STEP : 0);

  if (reducedMotion) {
    if (as === "span") return <span className={cn(className)}>{children}</span>;
    if (as === "li") return <li className={cn(className)}>{children}</li>;
    return <div className={cn(className)}>{children}</div>;
  }

  const sharedProps = {
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: VIEWPORT_ONCE,
    variants: revealVariants,
    transition: { duration: REVEAL_DURATION, ease: REVEAL_EASE, delay: totalDelay },
    style: { transformPerspective: 1000 },
    className: cn(className),
  };

  if (as === "span") return <motion.span {...sharedProps}>{children}</motion.span>;
  if (as === "li") return <motion.li {...sharedProps}>{children}</motion.li>;
  return <motion.div {...sharedProps}>{children}</motion.div>;
}
