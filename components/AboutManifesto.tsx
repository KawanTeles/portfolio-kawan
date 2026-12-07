"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { aboutManifesto } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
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
  const text = aboutManifesto.paragraphs.join(" ");
  const words = text.split(" ");

  return (
    <section id="sobre-mim" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal as="span" className="mb-6 block">
          <Eyebrow>SOBRE MIM</Eyebrow>
        </Reveal>

        <Reveal>
          <h2 className="font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-text md:text-[clamp(2.4rem,5.5vw,3rem)] lg:text-[clamp(1.75rem,5.5vw,2.25rem)]">
            {aboutManifesto.titleBefore}
            <span className="font-black text-orange">{aboutManifesto.titleHighlight}</span>
            {aboutManifesto.titleAfter}
          </h2>
        </Reveal>

        <div ref={ref} className="mt-10">
          {reducedMotion ? (
            <p className="max-w-[34ch] font-display text-2xl font-semibold leading-tight text-text sm:max-w-[40ch] sm:text-3xl">{text}</p>
          ) : (
            <p className="max-w-[34ch] font-display text-2xl font-semibold leading-tight sm:max-w-[40ch] sm:text-3xl">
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
