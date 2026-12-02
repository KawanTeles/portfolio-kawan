"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { manifesto } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/motion";

function ManifestoWord({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const end = start + 1 / total;
  const color = useTransform(progress, [start, end], ["#8a96a3", "#e8edf2"]);

  return (
    <motion.span style={{ color }} className="mr-[0.3em] inline-block">
      {word}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const words = manifesto.text.split(" ");

  return (
    <section id="manifesto" className="relative overflow-hidden py-28 sm:py-36">
      <div ref={ref} className="relative z-10 mx-auto max-w-4xl px-6">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-steel">[02] MANIFESTO</p>
        {reducedMotion ? (
          <p className="font-display text-3xl font-semibold leading-tight text-text sm:text-4xl">{manifesto.text}</p>
        ) : (
          <p className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
            {words.map((word, i) => (
              <ManifestoWord key={`${word}-${i}`} word={word} index={i} total={words.length} progress={scrollYProgress} />
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
