"use client";

import { useEffect, useState } from "react";
import type { Variants } from "framer-motion";

/** Easing padrão do projeto — curva "forja": início rápido, pouso suave. */
export const EASE_FORGE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DURATION = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
};

/** Detecta prefers-reduced-motion e reage a mudanças em tempo real. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

/** Detecta um breakpoint mínimo em px (padrão 1024, igual ao `lg` do Tailwind) e reage a mudanças em tempo real. */
export function useIsDesktop(minWidth = 1024) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [minWidth]);

  return isDesktop;
}

/** Easing e timing específicos do componente <Reveal> (entrada com leve tombo em 3D). */
export const REVEAL_EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];
export const REVEAL_DURATION = 0.8;
/** Intervalo entre itens de uma cascata quando <Reveal> recebe a prop `index`. */
export const REVEAL_CASCADE_STEP = 0.11;

/** Fade + translateY + leve rotação em X (tombo), usado pelo componente <Reveal>. A transição é definida via prop, não aqui, para permitir delay dinâmico. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 48, rotateX: 14 },
  visible: { opacity: 1, y: 0, rotateX: 0 },
};

/** Máscara: linha de texto sobe de dentro de uma caixa overflow-hidden. */
export const maskLineVariants: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: DURATION.slow, ease: EASE_FORGE },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: EASE_FORGE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.base, ease: EASE_FORGE },
  },
};

/** Viewport padrão usado em whileInView por toda a aplicação. */
export const VIEWPORT_ONCE = { once: true, margin: "-80px" } as const;
