"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TypewriterProps = {
  text: string;
  className?: string;
  speed?: number;
  startDelay?: number;
};

/** Efeito de máquina de escrever com cursor piscando, disparado ao entrar em vista. */
export function Typewriter({ text, className, speed = 45, startDelay = 0 }: TypewriterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplay(text);
      setDone(true);
      return;
    }

    let i = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    const startTimeout = setTimeout(() => {
      const tick = () => {
        i++;
        setDisplay(text.slice(0, i));
        if (i < text.length) {
          timeoutId = setTimeout(tick, speed);
        } else {
          setDone(true);
        }
      };
      tick();
    }, startDelay);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(timeoutId);
    };
  }, [inView, reducedMotion, text, speed, startDelay]);

  return (
    <span ref={ref} className={cn("font-mono", className)}>
      {display}
      <span className={cn("ml-0.5 inline-block w-[0.55em] bg-orange align-middle", !done && "animate-blink")} style={{ height: "0.95em" }} />
    </span>
  );
}
