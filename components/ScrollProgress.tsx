"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Barra de progresso de leitura no topo da página. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 40, mass: 0.2 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, originX: 0 }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full bg-gradient-to-r from-orange to-amber"
    />
  );
}
