"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { aboutIntro, site } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/motion";

const SOCIAL_ICONS: Record<string, string> = {
  GitHub:
    "M10 1C5 1 1 5 1 10c0 4 2.6 7.4 6.2 8.6.5.1.6-.2.6-.5v-1.7c-2.5.5-3-1.2-3-1.2-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.3-2-.2-4.1-1-4.1-4.4 0-1 .3-1.7.9-2.4-.1-.2-.4-1.2.1-2.5 0 0 .7-.2 2.4.9a8.1 8.1 0 0 1 4.4 0c1.7-1.1 2.4-.9 2.4-.9.5 1.3.2 2.3.1 2.5.6.7.9 1.5.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.8.6 1.6v2.4c0 .3.1.6.6.5A9 9 0 0 0 19 10c0-5-4-9-9-9Z",
  LinkedIn: "M3 3H17V17H3V3Z M6.5 8.5V14.5 M6.5 6.2V6.3 M10 14.5V11.2C10 9.9 10.8 9.2 11.8 9.2C12.8 9.2 13.5 9.9 13.5 11.2V14.5",
  Instagram: "M4 4H16V16H4V4Z M10 7.3A2.7 2.7 0 1 0 10 12.7A2.7 2.7 0 1 0 10 7.3Z M13.6 6.4H13.61",
};

function SocialIcon({ label }: { label: string }) {
  const d = SOCIAL_ICONS[label];
  if (!d) return <span className="font-mono text-xs uppercase tracking-wider">{label}</span>;
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none">
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhoAmI() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 0 : -24, reducedMotion ? 0 : 24]);

  return (
    <section id="quem-sou-eu" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[0.8fr_1fr]">
        <div ref={frameRef} className="relative mx-auto w-full max-w-xs">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-surface saturate-[0.85]">
            <motion.div
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <motion.div style={{ y: parallaxY }} className="absolute inset-[-10%]">
                <Image
                  src="/images/kawan.jpg"
                  alt={site.name}
                  fill
                  sizes="(max-width: 1024px) 80vw, 320px"
                  className="object-cover"
                  priority
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" />
            </motion.div>
          </div>

          <Reveal delay={0.2} className="absolute -bottom-5 -right-4 flex items-center gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 sm:-right-8">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute h-full w-full animate-pulse-ring rounded-full border border-[#39d98a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#39d98a]" />
            </span>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Status</p>
              <p className="font-body text-xs font-semibold text-text">{aboutIntro.status}</p>
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal as="span" className="block font-mono text-xs uppercase tracking-widest text-steel">
            [02] QUEM SOU EU
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-[clamp(2rem,6.5vw,3rem)] font-extrabold uppercase leading-[1.02] text-text">
              {site.name}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-2 font-mono text-sm uppercase tracking-[0.12em] text-steel sm:text-base">{site.role}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-balance font-body text-[17px] leading-[1.65] text-muted sm:text-lg">{aboutIntro.paragraph}</p>
          </Reveal>

          <Reveal delay={0.28} className="mt-5 font-mono text-xs uppercase tracking-wider text-muted">
            {aboutIntro.tags.join(" / ")}
          </Reveal>

          <Reveal delay={0.36} className="mt-8 flex flex-wrap items-center gap-8">
            <Button href="#projetos" variant="secondary">
              Ver projetos
            </Button>
            <div className="flex items-center gap-5">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center text-muted transition-all hover:-translate-y-1 hover:text-orange"
                >
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
