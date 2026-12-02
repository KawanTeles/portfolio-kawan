"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/motion";

/** Brilho laranja suave que segue o mouse por trás do conteúdo (desktop). Atualiza via CSS var, sem re-render React. */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [coarsePointer, setCoarsePointer] = useState(false);

  useEffect(() => {
    setCoarsePointer(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (reducedMotion || coarsePointer) return;
    const el = ref.current;
    if (!el) return;

    function handleMove(e: MouseEvent) {
      el!.style.setProperty("--spot-x", `${e.clientX}px`);
      el!.style.setProperty("--spot-y", `${e.clientY}px`);
      el!.style.opacity = "1";
    }

    function handleLeave() {
      el!.style.opacity = "0";
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, [reducedMotion, coarsePointer]);

  if (reducedMotion || coarsePointer) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(400px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,106,26,0.12), transparent 70%)",
      }}
    />
  );
}
