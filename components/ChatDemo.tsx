"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { chatConversation, site, toastEvents } from "@/data/site";
import { fireToast } from "@/lib/toastBus";
import { Reveal } from "./ui/Reveal";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

function TypingIndicator() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-muted animate-dot"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

function Ticks() {
  return (
    <svg viewBox="0 0 16 10" className="h-3 w-4 text-steel" fill="none">
      <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 5L9 8.5L15.5 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChatDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const reducedMotion = usePrefersReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const firedRef = useRef(false);

  useEffect(() => {
    if (visibleCount === chatConversation.length && !firedRef.current) {
      firedRef.current = true;
      fireToast(toastEvents[1]);
    }
    if (visibleCount === 0) firedRef.current = false;
  }, [visibleCount]);

  useEffect(() => {
    if (!inView) {
      setVisibleCount(0);
      setTyping(false);
      return;
    }

    if (reducedMotion) {
      setVisibleCount(chatConversation.length);
      return;
    }

    let cancelled = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    function playFrom(index: number) {
      if (cancelled || index >= chatConversation.length) return;
      const message = chatConversation[index];
      const isBot = message.from === "bot";
      const typingDelay = isBot ? 1100 : 300;

      if (isBot) setTyping(true);

      timeouts.push(
        setTimeout(() => {
          if (cancelled) return;
          setTyping(false);
          setVisibleCount(index + 1);
          timeouts.push(setTimeout(() => playFrom(index + 1), 700));
        }, typingDelay)
      );
    }

    playFrom(0);

    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [inView, reducedMotion]);

  return (
    <section id="atendimento" className="relative overflow-hidden py-28 sm:py-36">
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-steel">[05] AUTOMAÇÃO</p>
          <Reveal>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[1.05] text-text sm:text-5xl">
              Atendimento <span className="text-gradient-orange">automático</span> com IA
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-balance font-body text-base text-muted sm:text-lg">
              Um agente de IA conectado ao WhatsApp qualifica leads, responde dúvidas e agenda compromissos — 24 horas
              por dia, sem depender de alguém online para responder.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="mx-auto w-full max-w-sm">
          <div className="chamfer overflow-hidden border border-line bg-surface shadow-glow-steel">
            <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange to-amber font-mono text-xs font-bold text-[#0b0e11]">
                {site.initials}
              </span>
              <div>
                <p className="font-body text-sm font-semibold text-text">Atendimento {site.name.split(" ")[0]}</p>
                <p className="font-mono text-[10px] text-[#39d98a]">online</p>
              </div>
            </div>

            <div className="flex min-h-[380px] flex-col gap-2.5 bg-bg/60 bg-blueprint p-4">
              <AnimatePresence initial={false}>
                {chatConversation.slice(0, visibleCount).map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={cn("flex flex-col gap-1", msg.from === "client" ? "items-end self-end" : "items-start self-start")}
                  >
                    <div
                      className={cn(
                        "max-w-[230px] rounded-2xl px-4 py-2.5 text-sm",
                        msg.from === "client" ? "rounded-br-sm bg-orange text-[#0b0e11]" : "rounded-bl-sm bg-surface-2 text-text"
                      )}
                    >
                      {msg.text}
                    </div>
                    <div className="flex items-center gap-1 px-1 font-mono text-[10px] text-muted">
                      {msg.time}
                      {msg.from === "client" && <Ticks />}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="self-start">
                  <TypingIndicator />
                </motion.div>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
