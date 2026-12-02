"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative border-t border-line bg-surface/40 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © {year} {site.name}. Todos os direitos reservados.
        </p>

        <div className="flex items-center gap-6">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-orange"
            >
              {s.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          data-cursor-hover
          aria-label="Voltar ao topo"
          className="chamfer-sm group flex items-center gap-2 border border-line px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:border-orange hover:text-orange"
        >
          Topo
          <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}>
            ↑
          </motion.span>
        </button>
      </div>
    </footer>
  );
}
