"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faq } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { EASE_FORGE } from "@/lib/motion";
import { cn } from "@/lib/utils";

function FaqRow({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index * 0.05} className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-display text-lg font-bold uppercase tracking-tight text-text sm:text-xl">{question}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: EASE_FORGE }}
          className="flex h-8 w-8 shrink-0 items-center justify-center font-mono text-xl text-orange"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_FORGE }}
            className={cn("overflow-hidden")}
          >
            <p className="max-w-[42ch] pb-5 pt-1 font-body text-[15px] leading-[1.6] text-muted sm:text-base">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative overflow-hidden py-28 sm:py-36">
      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <Reveal className="mb-14">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-text md:text-[clamp(2.4rem,5.5vw,3rem)] lg:text-[clamp(2rem,6.5vw,3rem)]">
            Perguntas <span className="font-black text-orange">frequentes</span>
          </h2>
        </Reveal>

        <div>
          {faq.map((item, i) => (
            <FaqRow key={item.question} question={item.question} answer={item.answer} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
