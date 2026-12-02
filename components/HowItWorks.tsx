"use client";

import { Fragment } from "react";
import { howItWorks, site } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";

function waHref(text: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal as="span" className="block text-center font-mono text-xs uppercase tracking-widest text-steel sm:text-left">
          [04] COMO FUNCIONA
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 text-center font-display text-3xl font-extrabold uppercase leading-[1.05] text-text sm:text-left sm:text-4xl">
            Do primeiro contato ao <span className="font-black text-orange">sistema no ar</span>
          </h2>
        </Reveal>

        {/* Desktop: linha com setas entre os passos */}
        <div className="mt-14 hidden items-start sm:flex">
          {howItWorks.steps.map((step, i) => (
            <Fragment key={step.n}>
              <Reveal index={i} className="flex-1">
                <p className="font-mono text-xs text-muted">{step.n}</p>
                <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-tight text-text">{step.title}</h3>
                <p className="mt-2 max-w-xs font-body text-sm text-muted">{step.text}</p>
              </Reveal>
              {i < howItWorks.steps.length - 1 && (
                <Reveal index={i} as="span" className="mx-4 mt-1 shrink-0 font-display text-2xl text-line">
                  →
                </Reveal>
              )}
            </Fragment>
          ))}
        </div>

        {/* Mobile: coluna com linha vertical */}
        <div className="relative mt-12 flex flex-col gap-10 sm:hidden">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line" aria-hidden="true" />
          {howItWorks.steps.map((step, i) => (
            <Reveal key={step.n} index={i} className="relative pl-8">
              <span className="absolute left-0 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-orange bg-bg" />
              <p className="font-mono text-xs text-muted">{step.n}</p>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight text-text">{step.title}</h3>
              <p className="mt-2 font-body text-sm text-muted">{step.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-14 flex justify-center sm:justify-start">
          <Button href={waHref(howItWorks.waText)} external>
            {howItWorks.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
