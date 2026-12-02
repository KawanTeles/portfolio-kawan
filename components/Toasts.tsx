"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TOAST_EVENT, type ToastPayload } from "@/lib/toastBus";
import { EASE_FORGE } from "@/lib/motion";

/** Notificações estilo sistema no canto superior direito. Máximo 1 por vez, fila sequencial, 3s cada. */
export function Toasts() {
  const [current, setCurrent] = useState<ToastPayload | null>(null);
  const queueRef = useRef<ToastPayload[]>([]);
  const showingRef = useRef(false);

  useEffect(() => {
    function processQueue() {
      if (showingRef.current) return;
      const next = queueRef.current.shift();
      if (!next) return;
      showingRef.current = true;
      setCurrent(next);
      setTimeout(() => {
        setCurrent(null);
        showingRef.current = false;
        setTimeout(processQueue, 300);
      }, 3000);
    }

    function handleToast(e: Event) {
      const custom = e as CustomEvent<ToastPayload>;
      queueRef.current.push(custom.detail);
      processQueue();
    }

    window.addEventListener(TOAST_EVENT, handleToast);
    return () => window.removeEventListener(TOAST_EVENT, handleToast);
  }, []);

  return (
    <div className="pointer-events-none fixed right-4 top-20 z-[70] flex w-full max-w-xs flex-col items-end sm:right-6">
      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 120, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_FORGE }}
            role="status"
            className="chamfer-sm flex items-center gap-3 border border-line bg-surface/95 px-4 py-3 shadow-glow backdrop-blur-md"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber shadow-glow" />
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-text">{current.title}</p>
              <p className="font-mono text-[11px] text-muted">{current.detail}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
