"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/motion";
import { CHAT_PLAYING_EVENT, type ChatPlayingPayload } from "@/lib/chatPlaybackBus";

const MOBILE_FPS_FLOOR = 45;

type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  heat: number; // 0-1, aumenta perto do mouse
  hue: "orange" | "amber";
};

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const ORANGE = [255, 106, 26];
const AMBER = [255, 176, 32];
const STEEL = [79, 140, 255];

/**
 * Fundo animado fixo: faíscas laranja/âmbar subindo + constelação de pontos azul-aço conectados.
 * Canvas puro (sem libs), pausa quando a aba fica oculta, estático com prefers-reduced-motion.
 */
export function EmbersBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const isMobile = () => window.innerWidth < 768 || isCoarsePointer;

    let embers: Ember[] = [];
    let nodes: Node[] = [];
    let rafId = 0;
    let running = true;
    let chatPlaying = false;
    let lastFrameTs = 0;
    let fpsSamples: number[] = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeEmber(): Ember {
      const maxLife = 260 + Math.random() * 220;
      return {
        x: Math.random() * width,
        y: height + Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.35 + Math.random() * 0.55),
        size: 1 + Math.random() * 2.2,
        life: 0,
        maxLife,
        heat: 0,
        hue: Math.random() > 0.5 ? "orange" : "amber",
      };
    }

    function makeNode(): Node {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
      };
    }

    function init() {
      const emberCount = isMobile() ? 15 : 60;
      const nodeCount = isMobile() ? 10 : 25;
      embers = Array.from({ length: emberCount }, () => {
        const e = makeEmber();
        e.y = Math.random() * height;
        e.life = Math.random() * e.maxLife;
        return e;
      });
      nodes = Array.from({ length: nodeCount }, makeNode);
    }

    function drawStaticFrame() {
      ctx!.clearRect(0, 0, width, height);
      nodes.forEach((n) => {
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, 1.4, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${STEEL[0]},${STEEL[1]},${STEEL[2]},0.5)`;
        ctx!.fill();
      });
      if (!isMobile()) {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx!.beginPath();
              ctx!.moveTo(nodes[i].x, nodes[i].y);
              ctx!.lineTo(nodes[j].x, nodes[j].y);
              ctx!.strokeStyle = `rgba(${STEEL[0]},${STEEL[1]},${STEEL[2]},${0.12 * (1 - dist / 120)})`;
              ctx!.lineWidth = 1;
              ctx!.stroke();
            }
          }
        }
      }
    }

    function step(now: number) {
      if (!running) return;

      if (lastFrameTs) {
        const delta = now - lastFrameTs;
        if (delta > 0) {
          fpsSamples.push(1000 / delta);
          if (fpsSamples.length > 30) fpsSamples.shift();
        }
      }
      lastFrameTs = now;

      if (chatPlaying && isMobile() && fpsSamples.length >= 15) {
        const avgFps = fpsSamples.reduce((a, b) => a + b, 0) / fpsSamples.length;
        if (avgFps < MOBILE_FPS_FLOOR) {
          rafId = 0; // "pausado"; retomado pelo listener de chat:playing quando a conversa terminar
          return;
        }
      }

      ctx!.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      // Constelação de aço
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      });

      if (!isMobile()) {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx!.beginPath();
              ctx!.moveTo(nodes[i].x, nodes[i].y);
              ctx!.lineTo(nodes[j].x, nodes[j].y);
              ctx!.strokeStyle = `rgba(${STEEL[0]},${STEEL[1]},${STEEL[2]},${0.14 * (1 - dist / 120)})`;
              ctx!.lineWidth = 1;
              ctx!.stroke();
            }
          }
        }
      }

      nodes.forEach((n) => {
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${STEEL[0]},${STEEL[1]},${STEEL[2]},0.55)`;
        ctx!.fill();
      });

      // Faíscas
      embers.forEach((e, idx) => {
        const dx = mouse.x - e.x;
        const dy = mouse.y - e.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const attractRadius = 160;

        if (dist < attractRadius) {
          const force = (1 - dist / attractRadius) * 0.04;
          e.vx += (dx / (dist || 1)) * force;
          e.heat = Math.min(1, e.heat + 0.05);
        } else {
          e.heat = Math.max(0, e.heat - 0.02);
        }

        e.x += e.vx + Math.sin(e.life * 0.03) * 0.15;
        e.y += e.vy;
        e.life++;
        e.vx *= 0.98;

        const lifeRatio = e.life / e.maxLife;
        const fade = lifeRatio < 0.15 ? lifeRatio / 0.15 : lifeRatio > 0.75 ? Math.max(0, 1 - (lifeRatio - 0.75) / 0.25) : 1;

        if (e.life >= e.maxLife || e.y < -20) {
          embers[idx] = makeEmber();
          return;
        }

        const color = e.hue === "orange" ? ORANGE : AMBER;
        const glow = 1 + e.heat * 1.8;
        const alpha = fade * (0.35 + e.heat * 0.5);

        ctx!.beginPath();
        ctx!.arc(e.x, e.y, e.size * glow, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${alpha})`;
        ctx!.shadowColor = `rgba(${color[0]},${color[1]},${color[2]},${alpha})`;
        ctx!.shadowBlur = 6 + e.heat * 10;
        ctx!.fill();
        ctx!.shadowBlur = 0;
      });

      rafId = requestAnimationFrame(step);
    }

    resize();
    init();

    if (reducedMotion) {
      drawStaticFrame();
    } else {
      rafId = requestAnimationFrame(step);
    }

    function handleResize() {
      resize();
      init();
      if (reducedMotion) drawStaticFrame();
    }

    function handleMouseMove(e: MouseEvent) {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    }

    function handleVisibility() {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!reducedMotion) {
        running = true;
        if (rafId === 0) rafId = requestAnimationFrame(step);
      }
    }

    function handleChatPlaying(e: Event) {
      chatPlaying = (e as CustomEvent<ChatPlayingPayload>).detail.playing;
      if (!chatPlaying && running && rafId === 0 && !reducedMotion) {
        fpsSamples = [];
        rafId = requestAnimationFrame(step);
      }
    }

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener(CHAT_PLAYING_EVENT, handleChatPlaying);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener(CHAT_PLAYING_EVENT, handleChatPlaying);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
    />
  );
}
