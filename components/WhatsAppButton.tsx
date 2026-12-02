"use client";

import Link from "next/link";
import { site } from "@/data/site";

/** Botão flutuante de WhatsApp com pulso em anel. */
export function WhatsAppButton() {
  const href = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      data-cursor-hover
      style={{ bottom: "calc(1.5rem + env(safe-area-inset-bottom))" }}
      className="group fixed right-6 z-40 flex h-14 w-14 items-center justify-center"
    >
      <span className="absolute inset-0 rounded-full border-2 border-orange animate-pulse-ring" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-orange text-[#0b0e11] transition-transform group-hover:scale-105">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.98.57 3.83 1.56 5.39L2 22l4.86-1.63a9.86 9.86 0 0 0 5.18 1.44c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 13.98c-.24.68-1.4 1.3-1.93 1.38-.49.08-1.1.11-1.78-.11-.41-.13-.93-.3-1.6-.6-2.82-1.22-4.65-4.08-4.79-4.27-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.35.24-.26.56-.33.75-.33.19 0 .37.002.53.01.17.008.4-.065.62.47.24.57.8 1.98.87 2.13.07.14.11.3.02.48-.08.17-.14.28-.27.43-.14.15-.28.33-.4.44-.14.13-.28.27-.12.54.16.27.72 1.19 1.55 1.93 1.07.95 1.98 1.25 2.26 1.39.28.14.44.12.6-.05.16-.17.72-.84.91-1.13.19-.29.38-.24.63-.14.26.1 1.63.77 1.91.91.28.14.47.21.54.33.07.12.07.68-.17 1.36Z" />
        </svg>
      </span>
    </Link>
  );
}
