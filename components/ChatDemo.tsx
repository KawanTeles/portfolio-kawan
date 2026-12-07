"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { chatConversation, site, toastEvents, type ChatMessage } from "@/data/site";
import { fireToast } from "@/lib/toastBus";
import { setChatPlaying } from "@/lib/chatPlaybackBus";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Timings da conversa — ajuste aqui para mudar o ritmo do chat. */
const TYPING_MS = 450; // quanto tempo o indicador "digitando..." fica visível antes de uma resposta do bot
const GAP_MS = 650; // intervalo total entre uma mensagem e a próxima (inclui o "digitando" quando for o bot)
const CLIENT_MS = 350; // atraso até a primeira mensagem aparecer, a partir do instante em que o chat fica visível

const STEPS = ["Pergunta", "Resposta", "Agendamento", "Confirmação"];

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
      <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 5L9 8.5L15.5 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Linha "PERGUNTA / RESPOSTA / ..." acima do chat. O passo atual acompanha a última mensagem revelada. */
function StepTracker({ current }: { current: number }) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-wider">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const isActive = n === current;
        const isDone = n < current;
        return (
          <span key={label} className="flex items-center gap-2">
            {i > 0 && <span className="text-muted/30">/</span>}
            <span className={cn(isActive ? "text-orange" : isDone ? "text-muted" : "text-muted/35")}>{label}</span>
          </span>
        );
      })}
    </div>
  );
}

function ChatBubble({ msg, isFinal }: { msg: ChatMessage; isFinal: boolean }) {
  const [entered, setEntered] = useState(false);

  return (
    <motion.div
      data-role="bubble"
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      onAnimationComplete={() => setEntered(true)}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      style={entered ? undefined : { willChange: "transform, opacity" }}
      className={cn(
        "flex max-w-[85%] flex-col gap-1",
        msg.from === "client" ? "items-end self-end" : "items-start self-start"
      )}
    >
      <div
        className={cn(
          "rounded-2xl px-4 py-2.5 text-[15px]",
          msg.from === "client" ? "rounded-br-sm bg-orange text-[#0b0e11]" : "rounded-bl-sm bg-surface-2 text-text",
          isFinal && "border border-orange"
        )}
      >
        {msg.text}
      </div>

      {isFinal && (
        <span className="px-1 font-mono text-[12px] font-bold uppercase tracking-wide text-[#39d98a]">✓ Agendado</span>
      )}

      <div className="flex items-center gap-1 px-1 font-mono text-[12px] text-muted">
        {msg.time}
        {msg.from === "client" && <Ticks />}
      </div>
    </motion.div>
  );
}

export function ChatDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const reducedMotion = usePrefersReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [replayTick, setReplayTick] = useState(0);
  const visibleCountRef = useRef(0);
  const firedRef = useRef(false);

  useEffect(() => {
    visibleCountRef.current = visibleCount;
  }, [visibleCount]);

  useEffect(() => {
    if (visibleCount === chatConversation.length) {
      setDone(true);
      if (!firedRef.current) {
        firedRef.current = true;
        fireToast(toastEvents[1]);
      }
    }
  }, [visibleCount]);

  // Rolagem interna do chat (nunca a página inteira) a cada nova mensagem/indicador de digitação.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
    return () => cancelAnimationFrame(raf);
  }, [visibleCount, typing]);

  /**
   * Motor da conversa: setTimeout encadeado (sem delays acumulados em animate).
   * Pausa (limpa os timers) sempre que o chat sai de vista e retoma do ponto em
   * que parou ao voltar — não reinicia do zero sozinho, e nunca faz loop
   * infinito: ao concluir, `done` trava o efeito e só o botão "Ver de novo" reinicia.
   */
  useEffect(() => {
    if (!inView || done) return;

    if (reducedMotion) {
      setVisibleCount(chatConversation.length);
      return;
    }

    setChatPlaying(true);
    let cancelled = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    function playFrom(index: number) {
      if (cancelled || index >= chatConversation.length) return;
      const message = chatConversation[index];
      const isBot = message.from === "bot";
      const wait = index === 0 ? CLIENT_MS : GAP_MS;

      function reveal() {
        if (cancelled) return;
        setTyping(false);
        setVisibleCount(index + 1);
        playFrom(index + 1);
      }

      if (index > 0 && isBot) {
        const preTypingWait = Math.max(0, wait - TYPING_MS);
        timeouts.push(
          setTimeout(() => {
            if (cancelled) return;
            setTyping(true);
            timeouts.push(setTimeout(reveal, TYPING_MS));
          }, preTypingWait)
        );
      } else {
        timeouts.push(setTimeout(reveal, wait));
      }
    }

    playFrom(visibleCountRef.current);

    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
      setTyping(false);
      setChatPlaying(false);
    };
  }, [inView, reducedMotion, done, replayTick]);

  function handleReplay() {
    firedRef.current = false;
    visibleCountRef.current = 0;
    setVisibleCount(0);
    setDone(false);
    setReplayTick((t) => t + 1);
  }

  const currentStep = visibleCount > 0 ? chatConversation[visibleCount - 1].step : 0;

  return (
    <section id="atendimento" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow>AUTOMAÇÃO</Eyebrow>
          <Reveal>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-text md:text-[clamp(2.4rem,5.5vw,3rem)] lg:text-[clamp(2rem,6.5vw,3rem)]">
              Atendimento <span className="font-black text-orange">automático</span> com IA
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[42ch] text-balance font-body text-[17px] leading-[1.65] text-muted sm:text-lg">
              Um agente de IA no WhatsApp qualifica quem chama, responde dúvidas e marca horário. Funciona 24 horas,
              mesmo se ninguém estiver online.
            </p>
          </Reveal>
        </div>

        <div ref={ref} data-chat-root className="mx-auto w-full max-w-sm">
          <StepTracker current={currentStep} />

          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange to-amber font-mono text-xs font-bold text-[#0b0e11]">
                {site.initials}
              </span>
              <div>
                <p className="font-body text-[15px] font-semibold text-text">Atendimento {site.name.split(" ")[0]}</p>
                <p className="font-mono text-[12px] text-[#39d98a]">online</p>
              </div>
            </div>

            <div className="relative h-[420px] overflow-hidden bg-bg/60">
              <div aria-hidden="true" className="absolute inset-0 bg-blueprint" />
              <div
                ref={scrollRef}
                data-chat-messages
                className="relative flex h-full flex-col gap-2.5 overflow-y-auto overscroll-contain p-4"
              >
                <AnimatePresence initial={false}>
                  {chatConversation.slice(0, visibleCount).map((msg, i) => (
                    <ChatBubble key={i} msg={msg} isFinal={msg.step === 4} />
                  ))}
                </AnimatePresence>

                {typing && (
                  <motion.div
                    data-role="typing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="self-start"
                  >
                    <TypingIndicator />
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {done && (
            <button
              type="button"
              onClick={handleReplay}
              className="mt-4 flex min-h-11 items-center font-mono text-[15px] uppercase tracking-wider text-muted underline decoration-dotted underline-offset-4 transition-colors hover:text-orange"
            >
              Ver de novo
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
