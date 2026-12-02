"use client";

import { Reveal } from "./ui/Reveal";
import { MagneticButton } from "./MagneticButton";
import { site } from "@/data/site";

export function CTAFinal() {
  const href = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;

  return (
    <section id="contato" className="relative overflow-hidden py-28 sm:py-40">
      <div aria-hidden="true" className="absolute inset-0 bg-blueprint" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-steel">[10] VAMOS CONSTRUIR</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-5 font-display text-[clamp(2.25rem,9vw,4.5rem)] font-extrabold uppercase leading-[0.95] text-text">
            Pronto para <span className="font-black text-outline">automatizar</span> seu negócio?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-balance font-body text-[17px] leading-[1.65] text-muted sm:text-lg">
            Me conta o que está travando sua operação hoje. Em até 1 dia útil eu te respondo com um diagnóstico
            inicial e os próximos passos.
          </p>
        </Reveal>

        <div className="mt-10">
          <MagneticButton href={href}>Falar no WhatsApp</MagneticButton>
        </div>

        <Reveal delay={0.3} className="mt-6">
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-wider text-muted underline-offset-4 hover:text-orange hover:underline">
            ou envie um e-mail: {site.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
