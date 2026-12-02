"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { aboutManifesto } from "@/data/site";
import { Reveal } from "./ui/Reveal";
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

export function AboutManifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const words = aboutManifesto.text.split(" ");

  return (
    <section id="sobre-mim" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal as="span" className="mb-6 block font-mono text-xs uppercase tracking-widest text-steel">
          [03] SOBRE MIM
        </Reveal>

        <Reveal>
          <h2 className="font-display text-[clamp(1.75rem,5.5vw,2.25rem)] font-extrabold uppercase leading-[1.05] text-text">
            {aboutManifesto.titleBefore}
            <span className="font-black text-orange">{aboutManifesto.titleHighlight}</span>
            {aboutManifesto.titleAfter}
          </h2>
        </Reveal>

        <div ref={ref} className="mt-10">
          {reducedMotion ? (
            <p className="font-display text-2xl font-semibold leading-tight text-text sm:text-3xl">{aboutManifesto.text}</p>
          ) : (
            <p className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
              {words.map((word, i) => (
                <ManifestoWord key={`${word}-${i}`} word={word} index={i} total={words.length} progress={scrollYProgress} />
              ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
