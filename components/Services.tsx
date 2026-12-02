"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { services, site, type Service, type ServiceIcon } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ICON_PATHS: Record<ServiceIcon, string> = {
  presenca: "M2 4H18V14H2V4Z M7 17H13 M10 14V17",
  automacao: "M3 4H17V13H9L5 17V13H3V4Z M6.5 7.5H13.5 M6.5 10H11",
  sistemas: "M3 17V9 M8 17V4 M13 17V12 M18 17V7",
};

/** Janelas de progresso (0–1) em que cada card entra, dentro do scroll pinado. */
const WINDOWS: [number, number][] = [
  [0.05, 0.3],
  [0.3, 0.55],
  [0.55, 0.8],
];

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isDesktop;
}

function waHref(text: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

function DrawIcon({ icon }: { icon: ServiceIcon }) {
  return (
    <svg viewBox="0 0 20 20" className="h-8 w-8 text-orange">
      <motion.path
        d={ICON_PATHS[icon]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function ServiceCardContent({ service }: { service: Service }) {
  return (
    <div className="chamfer corner-brackets relative flex h-full flex-col justify-between border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-rust sm:p-8">
      <div>
        <div className="flex items-center justify-between">
          <DrawIcon icon={service.icon} />
          <span className="font-mono text-xs text-muted">{service.n}</span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-extrabold uppercase leading-tight text-text sm:text-3xl">
          {service.title}
        </h3>

        <p className="mt-4 border-l-2 border-rust pl-3 font-body text-sm text-muted">{service.pain}</p>

        <p className="mt-4 font-body text-sm text-text sm:text-base">{service.solution}</p>

        <ul className="mt-5 flex flex-col gap-1.5">
          {service.deliverables.map((d) => (
            <li key={d} className="flex gap-2 font-mono text-xs text-muted">
              <span className="text-rust">—</span>
              {d}
            </li>
          ))}
        </ul>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">{service.idealFor}</p>
      </div>

      <Link
        href={waHref(service.waText)}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-hover
        className="mt-6 inline-flex w-fit items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-orange transition-colors hover:text-amber"
      >
        {service.cta}
      </Link>
    </div>
  );
}

function PinnedCard({
  service,
  progress,
  range,
  extraY = 0,
}: {
  service: Service;
  progress: MotionValue<number>;
  range: [number, number];
  extraY?: number;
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
      <ServiceCardContent service={service} />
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
    <div className="mt-8 flex items-center gap-5">
      {services.map((s, i) => (
        <span
          key={s.n}
          className={cn(
            "font-mono text-xs tracking-wider transition-colors duration-300",
            active === i ? "text-orange" : "text-muted/50"
          )}
        >
          {s.n}
        </span>
      ))}
    </div>
  );
}

function PinnedServices() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });

  return (
    <div ref={wrapperRef} className="relative hidden lg:block" style={{ height: "300vh" }}>
      <div className="sticky top-24 h-[calc(100vh-120px)] overflow-hidden px-6">
        <div className="mx-auto flex h-full max-w-6xl flex-col justify-center">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-steel">[07] SERVIÇOS</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[1.05] text-text lg:text-5xl">
              Como eu <span className="text-gradient-orange">posso ajudar</span>
            </h2>
            <ProgressMarks progress={scrollYProgress} />
          </div>

          <div className="grid grid-cols-3 gap-6">
            {services.map((service, i) => (
              <PinnedCard
                key={service.n}
                service={service}
                progress={scrollYProgress}
                range={WINDOWS[i]}
                extraY={i === services.length - 1 ? 14 : 0}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StackedServices() {
  return (
    <div className="lg:hidden">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-steel">[07] SERVIÇOS</p>
        <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[1.05] text-text sm:text-5xl">
          Como eu <span className="text-gradient-orange">posso ajudar</span>
        </h2>
      </Reveal>

      <div className="mt-10 flex flex-col gap-6">
        {services.map((service, i) => (
          <Reveal key={service.n} index={i}>
            <ServiceCardContent service={service} />
          </Reveal>
        ))}
      </div>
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
