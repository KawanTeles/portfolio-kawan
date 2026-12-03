"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { nav, sectionAliases, site } from "@/data/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { EASE_FORGE, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

function waHref(text: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.19-3.37-1.19-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.32.1-2.75 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.43.2 2.49.1 2.75.64.72 1.03 1.63 1.03 2.75 0 3.94-2.35 4.8-4.58 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M6.94 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM5 10h4v9H5v-9Zm6 0h3.8v1.23h.05c.53-.86 1.82-1.76 3.75-1.76 4 0 4.4 2.63 4.4 6.05V19h-4v-3.2c0-1.76-.03-4.03-2.46-4.03-2.46 0-2.84 1.92-2.84 3.9V19h-4v-9Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M9 15L15 9M10 6l.7-.7a4 4 0 0 1 5.6 5.6L15.5 12M14 18l-.7.7a4 4 0 0 1-5.6-5.6L8.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<string, () => JSX.Element> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
};

export function Navbar() {
  const [shrunk, setShrunk] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const reducedMotion = usePrefersReducedMotion();
  const navIds = useMemo(() => nav.map((n) => n.id), []);
  const [activeId, selectSection] = useActiveSection(navIds, sectionAliases);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShrunk(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (wasOpenRef.current && !menuOpen) {
      menuButtonRef.current?.focus();
    }
    wasOpenRef.current = menuOpen;
  }, [menuOpen]);

  function handleNavClick(id: string) {
    selectSection(id);
    setMenuOpen(false);
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <nav
          aria-label="Navegação principal"
          className={cn(
            "relative flex w-full max-w-5xl items-center justify-between rounded-2xl border border-line px-5 transition-all duration-300",
            shrunk ? "bg-surface/80 py-2.5 backdrop-blur-md shadow-[0_1px_0_0_var(--orange)]" : "bg-surface/40 py-4 backdrop-blur-sm"
          )}
        >
          <Link href="#hero" onClick={() => handleNavClick("hero")} className="font-mono text-sm font-bold tracking-widest text-text">
            <span className="text-orange">[</span>{site.initials}<span className="text-orange">]</span>
          </Link>

          <ul className="hidden items-center gap-5 lg:flex">
            {nav.map((item) => (
              <li key={item.id} className="relative">
                <Link
                  href={`#${item.id}`}
                  onClick={() => selectSection(item.id)}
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
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <Link
            href="#contato"
            onClick={() => selectSection("contato")}
            className="hidden rounded-full border border-orange/60 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-orange transition hover:bg-orange hover:text-[#0b0e11] lg:block"
          >
            Contato
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface lg:hidden"
          >
            <span className="relative flex h-4 w-[22px] flex-col items-center justify-between">
              <span className={cn("block h-[2px] w-[22px] bg-white transition-all duration-300", menuOpen && "translate-y-[7px] rotate-45")} />
              <span className={cn("block h-[2px] w-[22px] bg-white transition-all duration-300", menuOpen && "opacity-0")} />
              <span className={cn("block h-[2px] w-[22px] bg-white transition-all duration-300", menuOpen && "-translate-y-[7px] -rotate-45")} />
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-[45] h-[100svh] overflow-y-auto bg-bg/[0.97] backdrop-blur-sm lg:hidden"
            style={{
              paddingTop: "calc(5.5rem + env(safe-area-inset-top))",
              paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom))",
            }}
          >
            <ul className="flex flex-col divide-y divide-line px-6">
              {nav.map((item, i) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: EASE_FORGE, delay: reducedMotion ? 0 : i * 0.07 }}
                    >
                      <Link
                        href={`#${item.id}`}
                        onClick={() => handleNavClick(item.id)}
                        className="flex min-h-[48px] items-baseline gap-3 py-4 text-left"
                      >
                        <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                        <span
                          className={cn(
                            "font-display text-[40px] font-extrabold uppercase leading-none tracking-tight sm:text-[48px]",
                            isActive ? "text-orange" : "text-text"
                          )}
                        >
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-6 px-6">
              <Link
                href={waHref(site.whatsapp.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-orange px-6 py-4 text-center font-mono text-sm font-bold uppercase tracking-wider text-[#0b0e11]"
              >
                Falar no WhatsApp
              </Link>

              <div className="flex items-center gap-3">
                {site.socials.map((s) => {
                  const Icon = SOCIAL_ICONS[s.label.toLowerCase()] ?? LinkIcon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-orange"
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
