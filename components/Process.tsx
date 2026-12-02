"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { process } from "@/data/site";
import { Reveal } from "./ui/Reveal";

function ProcessStep({
  step,
  index,
  total,
  progress,
}: {
  step: (typeof process)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = start + 0.6 / total;
  const dotColor = useTransform(progress, [start, end], ["#262e38", "#ff6a1a"]);
  const dotBorder = useTransform(progress, [start, end], ["#262e38", "#ff6a1a"]);
  const titleColor = useTransform(progress, [start, end], ["#8a96a3", "#e8edf2"]);

  return (
    <div className="relative flex gap-6 pb-14 last:pb-0">
      <div className="relative flex flex-col items-center">
        <motion.span
          style={{ backgroundColor: dotColor, borderColor: dotBorder }}
          className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 bg-surface font-mono text-xs font-bold text-[#0b0e11]"
        >
          {step.number}
        </motion.span>
      </div>
      <div className="pt-1.5">
        <motion.h3 style={{ color: titleColor }} className="font-display text-2xl font-extrabold uppercase tracking-tight">
          {step.title}
        </motion.h3>
        <p className="mt-2 max-w-md font-body text-sm text-muted">{step.description}</p>
      </div>
    </div>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.4"] });

  return (
    <section id="processo" className="relative overflow-hidden py-28 sm:py-36">
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <Reveal className="mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-steel">[08] PROCESSO</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[1.05] text-text sm:text-5xl">
            Como o projeto <span className="text-gradient-orange">acontece</span>
          </h2>
        </Reveal>

        <div ref={ref} className="relative">
          <div className="absolute left-5 top-2 h-[calc(100%-2.5rem)] w-px bg-line" aria-hidden="true" />
          <motion.div
            style={{ scaleY: scrollYProgress, originY: 0 }}
            className="absolute left-5 top-2 h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-orange to-amber"
            aria-hidden="true"
          />

          {process.map((step, i) => (
            <ProcessStep key={step.number} step={step} index={i} total={process.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
