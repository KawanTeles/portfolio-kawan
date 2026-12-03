"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Project } from "@/data/site";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  index: number;
  className?: string;
  /** "compact": imagem ao lado do texto, usado na pilha "pastas" (sticky) do desktop.
   * Altura mínima (nunca fixa): se o conteúdo for maior que a tela, o card cresce e o pin se desfaz no fluxo normal. */
  variant?: "default" | "compact";
};

export function ProjectCard({ project, index, className, variant = "default" }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 220, damping: 20 });
  const glowX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const isCompact = variant === "compact";

  const imageBlock = (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-gradient-to-br",
        !project.image && "saturate-[0.75]",
        isCompact ? "aspect-[4/3] shrink-0 self-stretch lg:aspect-auto lg:w-2/5" : "aspect-[4/3]",
        project.gradient
      )}
    >
      {project.image ? (
        <>
          <Image
            aria-hidden="true"
            src={project.image}
            alt=""
            fill
            sizes={isCompact ? "(max-width: 1024px) 100vw, 40vw" : "(max-width: 640px) 85vw, 420px"}
            className="scale-125 object-cover object-top opacity-50 blur-2xl saturate-150"
          />
          <div className="absolute inset-0 bg-bg/55" />
          <Image
            src={project.image}
            alt={`Print do site ${project.title}`}
            fill
            sizes={isCompact ? "(max-width: 1024px) 100vw, 40vw" : "(max-width: 640px) 85vw, 420px"}
            className="object-contain object-top p-4 transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 bg-blueprint opacity-50 transition-transform duration-500 group-hover:scale-110" />
      )}
      <span className="absolute left-4 top-4 font-mono text-xs font-bold uppercase tracking-widest text-amber">
        {project.category}
      </span>
      <span className="absolute bottom-4 right-4 font-display text-6xl font-extrabold text-outline opacity-40">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );

  const contentBlock = (
    <div className={cn("flex flex-1 flex-col", isCompact ? "justify-center p-6 sm:p-8 lg:p-10" : "p-6")}>
      <h3 className={cn("font-display font-extrabold uppercase leading-tight text-text", isCompact ? "text-xl sm:text-2xl" : "text-2xl")}>
        {project.title}
      </h3>
      <p className="mt-2 font-body text-sm text-muted">{project.description}</p>

      <div className={cn("flex flex-col gap-3 border-t border-line pt-4", isCompact ? "mt-4" : "mt-5")}>
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-orange">Desafio</p>
          <p className="mt-1 font-body text-sm text-muted">{project.challenge}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-steel">Entrega</p>
          <p className="mt-1 font-body text-sm text-muted">{project.delivery}</p>
        </div>
      </div>

      {project.tags.length > 0 && (
        <div className={cn("flex flex-wrap gap-2", isCompact ? "mt-4" : "mt-5")}>
          {project.tags.map((tag) => (
            <span key={tag} className="font-mono text-[10px] uppercase tracking-wider text-muted">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {project.url && project.url !== "#" && (
        <Link
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          className="mt-5 inline-flex w-fit items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-orange transition-colors hover:text-amber"
        >
          Ver site →
        </Link>
      )}
    </div>
  );

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      data-cursor-hover
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-line bg-surface",
        isCompact ? "flex flex-col lg:min-h-[66svh] lg:flex-row" : "flex flex-col",
        className
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(240px circle at ${glowX} ${glowY}, rgba(255,106,26,0.18), transparent 70%)`,
        }}
      />

      {imageBlock}
      {contentBlock}
    </motion.article>
  );
}
