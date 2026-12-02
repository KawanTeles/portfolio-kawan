"use client";

import { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Typewriter } from "./ui/Typewriter";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { site } from "@/data/site";
import { EASE_FORGE, usePrefersReducedMotion } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const titleScale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion ? 1 : 1.08]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const layerY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -160]);

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % site.roleWords.length);
    }, 2200);
    return () => clearInterval(id);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-28"
    >
      {/* Camada técnica de fundo em velocidade diferente (parallax) */}
      <motion.div style={{ y: layerY }} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-blueprint" />
        <span className="absolute left-4 top-32 font-mono text-xs text-muted/50 sm:left-10">
          LAT 00.000° / LON 00.000°
        </span>
        <span className="absolute bottom-24 right-4 font-mono text-xs text-muted/50 sm:right-10">
          REV. 2026-12 / ST-01
        </span>
      </motion.div>

      <motion.div style={{ scale: titleScale, y: titleY, opacity: contentOpacity }} className="relative z-10 flex flex-col items-center text-center">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-steel sm:text-sm">
          <Typewriter text="[01] DISPONÍVEL PARA NOVOS PROJETOS" speed={28} />
        </p>

        <h1 className="max-w-5xl font-display text-[13vw] font-extrabold uppercase leading-[0.95] tracking-tight text-text sm:text-[9vw] lg:text-[6.2vw]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: EASE_FORGE, delay: 0.1 }}
              className="block"
            >
              {site.name.split(" ")[0]}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: EASE_FORGE, delay: 0.22 }}
              className="block text-gradient-orange"
            >
              {site.name.split(" ").slice(1).join(" ")}
            </motion.span>
          </span>
        </h1>

        <div className="mt-3 flex h-[1.3em] items-center overflow-hidden font-display text-[7vw] font-extrabold uppercase tracking-tight sm:text-[4vw] lg:text-[2.6vw]">
          <span className="mr-3 text-muted">especialista em</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={site.roleWords[wordIndex]}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_FORGE }}
              className="text-orange"
            >
              {site.roleWords[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <Reveal delay={0.5}>
          <p className="mx-auto mt-6 max-w-xl text-balance font-body text-base text-muted sm:text-lg">
            Construo sistemas, automações e produtos digitais robustos — da arquitetura ao deploy — para negócios que precisam escalar sem aumentar o time.
          </p>
        </Reveal>

        <Reveal delay={0.65} className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Button href="#projetos" variant="primary">Ver projetos</Button>
          <Button href="#contato" variant="secondary">Falar comigo</Button>
        </Reveal>
      </motion.div>

      <motion.div
        animate={reducedMotion ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest text-muted"
      >
        <div className="flex flex-col items-center gap-2">
          <span>Role</span>
          <span className="block h-8 w-px bg-gradient-to-b from-orange to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
