"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { nav, site } from "@/data/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { EASE_FORGE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [shrunk, setShrunk] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const activeId = useActiveSection(nav.map((n) => n.id));

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShrunk(latest > 40);
    const prev = scrollY.getPrevious() ?? 0;
    if (latest > prev && latest > 160) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !menuOpen ? -120 : 0 }}
        transition={{ duration: 0.35, ease: EASE_FORGE }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          aria-label="Navegação principal"
          className={cn(
            "relative flex w-full max-w-5xl items-center justify-between rounded-2xl border border-line px-5 transition-all duration-300",
            shrunk ? "bg-surface/80 py-2.5 backdrop-blur-md shadow-[0_1px_0_0_var(--orange)]" : "bg-surface/40 py-4 backdrop-blur-sm"
          )}
        >
          <Link href="#hero" className="font-mono text-sm font-bold tracking-widest text-text">
            <span className="text-orange">[</span>{site.initials}<span className="text-orange">]</span>
          </Link>

          <ul className="hidden items-center gap-5 lg:flex">
            {nav.map((item) => (
              <li key={item.id} className="relative">
                <Link
                  href={`#${item.id}`}
                  className={cn(
                    "font-mono text-xs uppercase tracking-wider transition-colors",
                    activeId === item.id ? "text-orange" : "text-muted hover:text-text"
                  )}
                >
                  {item.label}
                </Link>
                {activeId === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-orange"
                    transition={{ duration: 0.3, ease: EASE_FORGE }}
                  />
                )}
              </li>
            ))}
          </ul>

          <Link
            href="#contato"
            className="hidden rounded-full border border-orange/60 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-orange transition hover:bg-orange hover:text-[#0b0e11] lg:block"
          >
            Contato
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="relative -mr-2 flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={cn("h-[2px] w-6 bg-text transition-all", menuOpen && "translate-y-[7px] rotate-45")} />
            <span className={cn("h-[2px] w-6 bg-text transition-all", menuOpen && "opacity-0")} />
            <span className={cn("h-[2px] w-6 bg-text transition-all", menuOpen && "-translate-y-[7px] -rotate-45")} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg/98 backdrop-blur-sm lg:hidden"
          >
            <ul className="flex flex-col gap-2 px-8">
              {nav.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.45, ease: EASE_FORGE, delay: i * 0.05 }}
                  >
                    <Link
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 font-display text-5xl font-extrabold uppercase tracking-tight text-text hover:text-orange"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
