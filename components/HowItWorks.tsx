"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { howItWorks, site, type HowItWorksStep } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { REVEAL_CASCADE_STEP, usePrefersReducedMotion } from "@/lib/motion";

function waHref(text: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

function StepCard({ step, index }: { step: HowItWorksStep; index: number }) {
  const reducedMotion = usePrefersReducedMotion();
  const flashDelay = 0.5 + index * REVEAL_CASCADE_STEP;

  return (
    <div className="group relative h-full rounded-2xl transition-transform duration-300 hover:-translate-y-1.5">
      <div className="absolute inset-0 rounded-2xl border border-line bg-surface transition-colors duration-300 group-hover:border-orange/50" />
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          whileInView={{ opacity: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: flashDelay }}
          className="pointer-events-none absolute inset-0 rounded-2xl border border-orange"
        />
      )}

      <div className="relative z-10 flex h-full flex-col justify-between p-7">
        <div>
          <span className="inline-flex items-center justify-center rounded-full border border-line px-3 py-1 font-mono text-xs text-orange">
            {step.n}
          </span>
          <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-tight text-text">{step.title}</h3>
          <p className="mt-3 font-body text-sm text-muted">{step.text}</p>
        </div>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-muted">{step.timeframe}</p>
      </div>
    </div>
  );
}

function Connector({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="hidden self-center px-3 md:block lg:px-5">
      <div className="relative w-12 lg:w-16">
        <div className="border-t-2 border-dashed border-steel/40" />
        <motion.span
          initial={{ left: "0%", opacity: 0 }}
          whileInView={{ left: "100%", opacity: [0, 1, 1, 0] }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.3 + index * REVEAL_CASCADE_STEP, ease: "easeInOut" }}
          className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 -translate-x-1/2 rounded-full bg-orange"
        />
        <span className="absolute -right-1 top-1/2 -translate-y-1/2 font-display text-lg leading-none text-steel/70">
          →
        </span>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const desktopColumns = howItWorks.steps.map((_, i) => (i < howItWorks.steps.length - 1 ? "1fr auto" : "1fr")).join(" ");

  return (
    <section id="como-funciona" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal as="span" className="block text-center font-mono text-xs uppercase tracking-widest text-steel md:text-left">
          [04] COMO FUNCIONA
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 text-center font-display text-[clamp(1.75rem,5.5vw,2.25rem)] font-extrabold uppercase leading-[1.05] text-text md:text-left">
            Do primeiro contato ao <span className="font-black text-orange">sistema no ar</span>
          </h2>
        </Reveal>

        {/* Desktop/tablet: grid com cards de altura igual e conectores entre eles */}
        <div className="mt-14 hidden md:grid md:items-stretch" style={{ gridTemplateColumns: desktopColumns }}>
          {howItWorks.steps.map((step, i) => (
            <Fragment key={step.n}>
              <Reveal index={i} className="h-full">
                <StepCard step={step} index={i} />
              </Reveal>
              {i < howItWorks.steps.length - 1 && <Connector index={i} />}
            </Fragment>
          ))}
        </div>

        {/* Mobile: cards empilhados com conector vertical entre eles */}
        <div className="mt-12 flex flex-col md:hidden">
          {howItWorks.steps.map((step, i) => (
            <Fragment key={step.n}>
              <Reveal index={i}>
                <StepCard step={step} index={i} />
              </Reveal>
              {i < howItWorks.steps.length - 1 && (
                <div aria-hidden="true" className="flex items-center gap-3 py-3 pl-7">
                  <span className="h-6 w-px border-l-2 border-dashed border-steel/40" />
                  <span className="font-display text-base leading-none text-steel/70">↓</span>
                </div>
              )}
            </Fragment>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-14">
          <Button href={waHref(howItWorks.waText)} external className="w-full justify-center md:w-auto">
            {howItWorks.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
