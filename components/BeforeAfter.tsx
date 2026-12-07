"use client";

import { beforeAfter } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";

function CrossIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-rust" fill="none">
      <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-steel" fill="none">
      <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BeforeAfter() {
  return (
    <section id="transformacao" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="mb-14 text-center">
          <Eyebrow className="justify-center">TRANSFORMAÇÃO</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-text md:text-[clamp(2.4rem,5.5vw,3rem)] lg:text-[clamp(2rem,6.5vw,3rem)]">
            Antes <span className="text-outline">×</span> <span className="font-black text-orange">Depois</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0">
          <div className="md:pr-12">
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-rust">Antes</p>
            <ul className="divide-y divide-line">
              {beforeAfter.before.map((item, i) => (
                <Reveal key={item} as="li" index={i} className="flex items-center gap-3 py-4 text-[15px] text-muted">
                  <CrossIcon />
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="md:pl-12">
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-steel">Depois</p>
            <ul className="divide-y divide-line">
              {beforeAfter.after.map((item, i) => (
                <Reveal key={item} as="li" index={i} className="flex items-center gap-3 py-4 text-[15px] text-text">
                  <CheckIcon />
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
