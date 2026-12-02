"use client";

import { motion } from "framer-motion";
import { beforeAfter } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { cascadeItem, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

function CrossIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-rust" fill="none">
      <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-steel" fill="none">
      <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BeforeAfter() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-steel">[06] TRANSFORMAÇÃO</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[1.05] text-text sm:text-5xl">
            Antes <span className="text-outline">×</span> <span className="text-gradient-orange">Depois</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainer(0.1)}
            className="chamfer flex flex-col gap-4 border border-rust/30 bg-surface p-7"
          >
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-rust">Antes</p>
            {beforeAfter.before.map((item) => (
              <motion.li key={item} variants={cascadeItem("left")} className="flex items-start gap-3 text-sm text-muted">
                <CrossIcon />
                {item}
              </motion.li>
            ))}
          </motion.ul>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainer(0.1)}
            className="chamfer flex flex-col gap-4 border border-steel/30 bg-surface p-7"
          >
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-steel">Depois</p>
            {beforeAfter.after.map((item) => (
              <motion.li key={item} variants={cascadeItem("right")} className="flex items-start gap-3 text-sm text-text">
                <CheckIcon />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
