"use client";

import { motion } from "framer-motion";
import { VIEWPORT_ONCE, EASE_FORGE } from "@/lib/motion";

/** Linha divisória entre seções: traço que percorre da esquerda para a direita, com ponto laranja na ponta. */
export function Divider() {
  return (
    <div className="relative mx-auto w-full max-w-7xl px-6">
      <div className="relative h-px w-full bg-line">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1, ease: EASE_FORGE }}
          style={{ originX: 0 }}
          className="absolute inset-0 h-px bg-gradient-to-r from-orange via-amber to-transparent"
        />
        <motion.div
          initial={{ left: "0%", opacity: 0 }}
          whileInView={{ left: "100%", opacity: [0, 1, 1, 0] }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.1, ease: EASE_FORGE }}
          className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 -translate-x-1/2 rounded-full bg-amber shadow-glow"
        />
      </div>
    </div>
  );
}
