"use client";

import { Fragment } from "react";
import { howItWorks, site, type HowItWorksStep } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { Eyebrow } from "./ui/Eyebrow";

function waHref(text: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

function StepCard({ step }: { step: HowItWorksStep }) {
  return (
    <div className="relative h-full rounded-2xl border border-line bg-surface">
      <div className="flex h-full flex-col justify-between p-7">
        <div>
          <h3 className="font-display text-xl font-bold uppercase tracking-tight text-text">{step.title}</h3>
          <p className="mt-3 font-body text-sm text-muted">{step.text}</p>
        </div>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-muted">{step.timeframe}</p>
      </div>
    </div>
  );
}

function Connector() {
  return (
    <div aria-hidden="true" className="hidden items-center self-center px-3 md:flex lg:px-5">
      <span className="font-display text-lg leading-none text-steel/70">→</span>
    </div>
  );
}

export function HowItWorks() {
  const desktopColumns = howItWorks.steps.map((_, i) => (i < howItWorks.steps.length - 1 ? "1fr auto" : "1fr")).join(" ");

  return (
    <section id="como-funciona" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal as="span" className="block text-center md:text-left">
          <Eyebrow>COMO FUNCIONA</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 text-center font-display text-[clamp(1.75rem,5.5vw,2.25rem)] font-extrabold uppercase leading-[1.05] text-text md:text-left">
            Do primeiro contato ao <span className="font-black text-orange">sistema no ar</span>
          </h2>
        </Reveal>

        {/* Desktop/tablet: grid com cards de altura igual e conectores entre eles */}
        <div className="mt-14 hidden md:grid md:items-stretch" style={{ gridTemplateColumns: desktopColumns }}>
          {howItWorks.steps.map((step, i) => (
            <Fragment key={step.title}>
              <Reveal index={i} className="h-full">
                <StepCard step={step} />
              </Reveal>
              {i < howItWorks.steps.length - 1 && <Connector />}
            </Fragment>
          ))}
        </div>

        {/* Mobile: cards empilhados com conector vertical entre eles */}
        <div className="mt-12 flex flex-col md:hidden">
          {howItWorks.steps.map((step, i) => (
            <Fragment key={step.title}>
              <Reveal index={i}>
                <StepCard step={step} />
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
