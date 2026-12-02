"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { aboutTags, site } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/motion";

export function About() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 0 : -30, reducedMotion ? 0 : 30]);

  return (
    <section id="sobre" className="relative overflow-hidden py-28 sm:py-36">
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <div ref={frameRef} className="relative mx-auto w-full max-w-sm">
          <div className="corner-brackets chamfer relative aspect-[4/5] w-full overflow-hidden border border-line bg-surface">
            <motion.div
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <motion.div
                style={{ y: parallaxY }}
                className="absolute inset-[-10%] bg-gradient-to-br from-[#2a1608] via-surface-2 to-bg"
              />
              <div className="absolute inset-0 bg-blueprint opacity-60" />
              <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-muted">
                {site.initials} / {site.location}
              </span>
            </motion.div>
          </div>

          <Reveal delay={0.2} className="chamfer-sm absolute -bottom-6 -right-4 flex items-center gap-2 border border-line bg-surface px-4 py-2.5 shadow-glow sm:-right-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-pulse-ring rounded-full border border-[#39d98a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#39d98a]" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-text">
              Disponível para projetos
            </span>
          </Reveal>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-steel">[03] SOBRE</p>
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[1.05] text-text sm:text-5xl">
              Engenharia que resolve <span className="text-gradient-orange">problemas reais</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-balance font-body text-base text-muted sm:text-lg">
              Sou {site.role.toLowerCase()}. Nos últimos anos ajudei negócios a eliminar trabalho manual, organizar
              dados e lançar produtos com qualidade de produção — sempre com foco em resultado mensurável, não em
              tecnologia pela tecnologia.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-7 flex flex-wrap gap-2">
            {aboutTags.map((tag) => (
              <span key={tag} className="chamfer-sm border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted">
                {tag}
              </span>
            ))}
          </Reveal>

          <Reveal delay={0.3} className="mt-8 flex gap-5">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="font-mono text-xs uppercase tracking-wider text-muted transition-transform hover:-translate-y-1 hover:text-orange"
              >
                {s.label}
              </a>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
