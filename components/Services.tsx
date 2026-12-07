"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { services, servicesCta, site, type Service } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { Button } from "./ui/Button";
import { usePrefersReducedMotion, useIsDesktop } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Janelas de progresso (0–1) em que cada card entra, dentro do scroll pinado. */
const WINDOWS: [number, number][] = [
  [0.05, 0.3],
  [0.3, 0.55],
  [0.55, 0.8],
];

/** Janela de progresso em que o botão único de orçamento entra, após o último card. */
const CTA_WINDOW: [number, number] = [0.8, 1];

function waHref(text: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

function ServiceCardContent({ service }: { service: Service }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <h3 className="font-display text-2xl font-extrabold uppercase leading-tight text-text sm:text-3xl">
          {service.title}
        </h3>

        <p className="mt-4 max-w-[34ch] font-body text-[16px] leading-[1.6] text-muted">{service.pain}</p>

        <p className="mt-4 max-w-[34ch] font-body text-[16px] leading-[1.6] text-text">{service.solution}</p>

        <ul className="mt-5 flex flex-col gap-1.5">
          {service.deliverables.map((d) => (
            <li key={d} className="flex gap-2 font-mono text-xs text-muted">
              <span className="text-steel">•</span>
              {d}
            </li>
          ))}
        </ul>

        <p className="mt-4 max-w-[42ch] font-mono text-[12px] uppercase tracking-wider text-muted">{service.idealFor}</p>
      </div>
    </div>
  );
}

/** Botão único de orçamento + microtexto, usado abaixo dos três cards (pinado e empilhado). */
function ServicesCtaBlock() {
  return (
    <div className="flex flex-col items-center text-center">
      <Button href={waHref(servicesCta.waText)} external className="w-full justify-center lg:w-auto">
        {servicesCta.label}
      </Button>
      <p className="mt-3 font-mono text-xs text-muted">{servicesCta.microtext}</p>
    </div>
  );
}

function PinnedReveal({
  progress,
  range,
  extraY = 0,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  extraY?: number;
  children: ReactNode;
}) {
  const [start, end] = range;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [90, extraY]);
  const rotateX = useTransform(progress, [start, end], [16, 0]);
  const scale = useTransform(progress, [start, end], [0.95, 1]);
  const filter = useTransform(progress, [start, end], ["blur(8px)", "blur(0px)"]);

  return (
    <motion.div
      style={{ opacity, y, rotateX, scale, filter, transformPerspective: 1100, transformOrigin: "50% 100%" }}
    >
      {children}
    </motion.div>
  );
}

function ProgressMarks({ progress }: { progress: MotionValue<number> }) {
  const [active, setActive] = useState(-1);

  useMotionValueEvent(progress, "change", (v) => {
    if (v < WINDOWS[0][0]) {
      setActive(-1);
      return;
    }
    const idx = WINDOWS.findIndex(([start], i) => {
      const next = WINDOWS[i + 1];
      return v >= start && (!next || v < next[0]);
    });
    setActive(idx);
  });

  return (
    <div className="mt-8 flex items-center gap-3">
      {services.map((s, i) => (
        <span
          key={s.title}
          className={cn(
            "block rounded-full transition-all duration-300",
            active === i ? "h-2.5 w-2.5 bg-orange" : "h-1.5 w-1.5 bg-muted/50"
          )}
        />
      ))}
    </div>
  );
}

function PinnedServices() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });

  return (
    <div ref={wrapperRef} className="relative hidden lg:block" style={{ height: "300vh" }}>
      <div className="sticky top-24 min-h-[calc(100svh-120px)] px-6">
        <div className="mx-auto flex min-h-[calc(100svh-120px)] max-w-6xl flex-col justify-center">
          <div className="mb-10">
            <Eyebrow>SERVIÇOS</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-text md:text-[clamp(2.4rem,5.5vw,3rem)] lg:text-[clamp(2rem,6.5vw,3rem)]">
              Como eu <span className="font-black text-orange">posso ajudar</span>
            </h2>
            <ProgressMarks progress={scrollYProgress} />
          </div>

          <div className="grid grid-cols-3">
            {services.map((service, i) => (
              <div key={service.title} className={cn("px-6", i === 0 && "pl-0", i === services.length - 1 && "pr-0")}>
                <PinnedReveal
                  progress={scrollYProgress}
                  range={WINDOWS[i]}
                  extraY={i === services.length - 1 ? 14 : 0}
                >
                  <ServiceCardContent service={service} />
                </PinnedReveal>
              </div>
            ))}
          </div>

          <PinnedReveal progress={scrollYProgress} range={CTA_WINDOW} extraY={14}>
            <div className="mt-12">
              <ServicesCtaBlock />
            </div>
          </PinnedReveal>
        </div>
      </div>
    </div>
  );
}

function StackedServices() {
  return (
    <div className="lg:hidden">
      <Reveal>
        <Eyebrow>SERVIÇOS</Eyebrow>
        <h2 className="mt-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-text md:text-[clamp(2.4rem,5.5vw,3rem)] lg:text-[clamp(2rem,6.5vw,3rem)]">
          Como eu <span className="font-black text-orange">posso ajudar</span>
        </h2>
      </Reveal>

      <div className="mt-10 flex flex-col gap-6 divide-y divide-line pb-2">
        {services.map((service, i) => (
          <Reveal key={service.title} index={i} className="pt-8 first:pt-0">
            <ServiceCardContent service={service} />
          </Reveal>
        ))}
      </div>

      <Reveal index={services.length} className="mt-4">
        <ServicesCtaBlock />
      </Reveal>
    </div>
  );
}

export function Services() {
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();
  const usePinned = isDesktop && !reducedMotion;

  return (
    <section id="servicos" className="relative py-28 sm:py-36">
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-0">
        {usePinned ? <PinnedServices /> : <StackedServices />}
      </div>
    </section>
  );
}
