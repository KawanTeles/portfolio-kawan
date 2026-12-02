"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890123#%*";

type DecodeTextProps = {
  text: string;
  className?: string;
};

/** Rótulo mono que "decodifica": letras embaralham antes de fixar no texto final ao entrar em vista. */
export function DecodeText({ text, className }: DecodeTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = 14;
    const interval = setInterval(() => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < revealCount) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [inView, reducedMotion, text]);

  return (
    <motion.span ref={ref} className={cn("font-mono", className)}>
      {display}
    </motion.span>
  );
}
