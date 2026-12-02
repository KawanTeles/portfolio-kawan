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

/** Container para cascata (stagger) de filhos. */
export function staggerContainer(stagger = 0.08, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  };
}

/** Item de cascata com deslocamento lateral alternável. */
export function cascadeItem(direction: "left" | "right" = "left"): Variants {
  const x = direction === "left" ? -24 : 24;
  return {
    hidden: { opacity: 0, x },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: DURATION.base, ease: EASE_FORGE },
    },
  };
}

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
