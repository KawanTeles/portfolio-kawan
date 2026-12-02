"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";
import { EASE_FORGE } from "@/lib/motion";

/** Preloader de ~1s: iniciais, contador 0→100% e barra laranja, saída com clip-path. */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1000;
    let raf = 0;

    function tick(now: number) {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 150);
      }
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.6, ease: EASE_FORGE }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 bg-bg"
        >
          <span className="font-display text-6xl font-extrabold uppercase tracking-tight text-text">
            {site.initials}
          </span>
          <div className="h-[3px] w-48 overflow-hidden bg-surface-2">
            <motion.div
              className="h-full bg-gradient-to-r from-orange to-amber"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-xs tracking-widest text-muted">{progress}%</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
