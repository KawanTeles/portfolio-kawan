"use client";

import { Fragment, useRef, useState, type MouseEvent } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { howItWorks, site, type HowItWorksStep } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { Eyebrow } from "./ui/Eyebrow";
import { usePrefersReducedMotion, useIsDesktop } from "@/lib/motion";
import { cn } from "@/lib/utils";

function waHref(text: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

type IconKey = "chat" | "code" | "rocket";

const STEP_ICONS: IconKey[] = ["chat", "code", "rocket"];

const ICON_PATHS: Record<IconKey, { paths: string[]; circle?: { cx: number; cy: number; r: number } }> = {
  chat: {
    paths: ["M4.5 6A2 2 0 0 1 6.5 4h11A2 2 0 0 1 19.5 6v8a2 2 0 0 1-2 2H10l-3.5 3v-3H6.5a2 2 0 0 1-2-2V6Z"],
  },
  code: {
    paths: ["M9 7.5 4.5 12l4.5 4.5", "M15 7.5l4.5 4.5-4.5 4.5"],
  },
  rocket: {
    paths: [
      "M12 2.5c2.3 2.2 3.6 5.3 3.6 8.6 0 1.9-.4 3.6-1.2 5l1 2.9-2.8-1.5a5.6 5.6 0 0 1-1.2.1c-.4 0-.8 0-1.2-.1l-2.8 1.5 1-2.9c-.8-1.4-1.2-3.1-1.2-5 0-3.3 1.3-6.4 3.6-8.6Z",
      "M8.6 13.3c-1.2.4-2 1.6-2 3.4h2.4",
      "M15.4 13.3c1.2.4 2 1.6 2 3.4h-2.4",
    ],
    circle: { cx: 12, cy: 10.5, r: 1.4 },
  },
};

const drawVariants: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

function StepIcon({ icon, className, reducedMotion }: { icon: IconKey; className?: string; reducedMotion: boolean }) {
  const def = ICON_PATHS[icon];
  const strokeProps = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  if (reducedMotion) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        {def.paths.map((d, i) => (
          <path key={i} d={d} {...strokeProps} />
        ))}
        {def.circle && <circle cx={def.circle.cx} cy={def.circle.cy} r={def.circle.r} {...strokeProps} />}
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
    >
      {def.paths.map((d, i) => (
        <motion.path key={i} d={d} variants={drawVariants} {...strokeProps} />
      ))}
      {def.circle && <motion.circle cx={def.circle.cx} cy={def.circle.cy} r={def.circle.r} variants={drawVariants} {...strokeProps} />}
    </motion.svg>
  );
}

function StepCard({
  step,
  icon,
  isDesktop,
  hovered,
  reducedMotion,
  onHoverStart,
  onHoverEnd,
}: {
  step: HowItWorksStep;
  icon: IconKey;
  isDesktop: boolean;
  hovered: boolean;
  reducedMotion: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const mobileActive = useInView(cardRef, { amount: 0.6 });
  const active = isDesktop ? hovered : mobileActive;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    glowRef.current?.style.setProperty("--mx", `${x}%`);
    glowRef.current?.style.setProperty("--my", `${y}%`);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={isDesktop ? handleMouseMove : undefined}
      onMouseEnter={isDesktop ? onHoverStart : undefined}
      onMouseLeave={isDesktop ? onHoverEnd : undefined}
      className={cn(
        "group relative h-full overflow-hidden rounded-2xl border transition-[border-color,background-color,transform] duration-[250ms] ease-forge active:scale-[0.98]",
        active ? "border-orange/55 bg-[#161c23]" : "border-line bg-surface",
        isDesktop && active && "-translate-y-1.5"
      )}
    >
      {isDesktop && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(255,106,26,0.1), transparent 70%)",
          }}
        />
      )}

      <div className="relative flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
        <div>
          <StepIcon
            icon={icon}
            reducedMotion={reducedMotion}
            className={cn(
              "h-8 w-8 text-orange transition-transform duration-[250ms] ease-forge",
              isDesktop && active && "-translate-y-1 rotate-6"
            )}
          />
          <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-tight text-text">{step.title}</h3>
          <p className="mt-3 font-body text-[15px] leading-[1.6] text-muted">{step.text}</p>
        </div>
        <p className="font-mono text-[12px] uppercase tracking-wider text-muted">{step.timeframe}</p>
      </div>
    </div>
  );
}

function Connector({ active }: { active: boolean }) {
  return (
    <div aria-hidden="true" className="hidden items-center self-center px-3 md:flex lg:px-5">
      <span
        className={cn(
          "inline-block font-display text-lg leading-none text-steel/70 transition-transform duration-[250ms] ease-forge",
          active && "translate-x-1"
        )}
      >
        →
      </span>
    </div>
  );
}

export function HowItWorks() {
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktop(768);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const desktopColumns = howItWorks.steps.map((_, i) => (i < howItWorks.steps.length - 1 ? "1fr auto" : "1fr")).join(" ");

  return (
    <section id="como-funciona" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal as="span" className="block text-center md:text-left">
          <Eyebrow>COMO FUNCIONA</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 text-center font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-text md:text-left md:text-[clamp(2.4rem,5.5vw,3rem)] lg:text-[clamp(1.75rem,5.5vw,2.25rem)]">
            Do primeiro contato ao <span className="font-black text-orange">sistema no ar</span>
          </h2>
        </Reveal>

        {/* Desktop/tablet: grid com cards de altura igual e conectores entre eles */}
        <div className="mt-14 hidden md:grid md:items-stretch" style={{ gridTemplateColumns: desktopColumns }}>
          {howItWorks.steps.map((step, i) => (
            <Fragment key={step.title}>
              <Reveal index={i} className="h-full">
                <StepCard
                  step={step}
                  icon={STEP_ICONS[i]}
                  isDesktop={isDesktop}
                  reducedMotion={reducedMotion}
                  hovered={hoveredIndex === i}
                  onHoverStart={() => setHoveredIndex(i)}
                  onHoverEnd={() => setHoveredIndex(null)}
                />
              </Reveal>
              {i < howItWorks.steps.length - 1 && <Connector active={hoveredIndex === i} />}
            </Fragment>
          ))}
        </div>

        {/* Mobile: cards empilhados com conector vertical entre eles */}
        <div className="mt-12 flex flex-col md:hidden">
          {howItWorks.steps.map((step, i) => (
            <Fragment key={step.title}>
              <Reveal index={i}>
                <StepCard
                  step={step}
                  icon={STEP_ICONS[i]}
                  isDesktop={false}
                  reducedMotion={reducedMotion}
                  hovered={false}
                  onHoverStart={() => {}}
                  onHoverEnd={() => {}}
                />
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
