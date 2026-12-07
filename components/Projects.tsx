"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects, toastEvents, type Project } from "@/data/site";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { usePrefersReducedMotion } from "@/lib/motion";
import { fireToast } from "@/lib/toastBus";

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

/** Topo escalonado de cada "pasta": 96px, 112px, 128px... (+16px por card). */
function topOffset(index: number) {
  return 96 + index * 16;
}

function StackedCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const filter = useTransform(scrollYProgress, [0, 1], ["brightness(1)", "brightness(0.82)"]);

  return (
    <div
      ref={ref}
      style={{ top: topOffset(index), zIndex: index + 1 }}
      className="sticky flex min-h-[80svh] items-center justify-center px-6"
    >
      <motion.div style={{ scale, filter }} className="w-full max-w-5xl">
        <ProjectCard project={project} variant="compact" className="w-full" />
      </motion.div>
    </div>
  );
}

function StackedCards() {
  return (
    <div className="relative flex flex-col">
      {projects.map((p, i) => (
        <StackedCard key={p.slug} project={p} index={i} />
      ))}
    </div>
  );
}

function FlatList() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6">
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} className="w-full" />
      ))}
    </div>
  );
}

function MobileCarousel() {
  return (
    <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [-webkit-overflow-scrolling:touch]">
      {projects.map((p) => (
        <div key={p.slug} className="snap-center">
          <ProjectCard project={p} className="w-[85vw] shrink-0 sm:w-[420px]" />
        </div>
      ))}
    </div>
  );
}

export function Projects() {
  const isDesktop = useIsDesktop();
  const reducedMotion = usePrefersReducedMotion();
  const useStacked = isDesktop && !reducedMotion;

  let content;
  if (useStacked) content = <StackedCards />;
  else if (isDesktop) content = <FlatList />;
  else content = <MobileCarousel />;

  return (
    <section id="projetos" className="relative py-28 sm:py-36">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <Reveal>
          <Eyebrow>PROJETOS</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-text md:text-[clamp(2.4rem,5.5vw,3rem)] lg:text-[clamp(2rem,6.5vw,3rem)]">
            Soluções que <span className="font-black text-orange">entregam resultado</span>
          </h2>
        </Reveal>
      </div>

      <div className="relative z-10 mt-14">{content}</div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none h-px w-px"
        onViewportEnter={() => fireToast(toastEvents[0])}
        viewport={{ once: true }}
      />
    </section>
  );
}
