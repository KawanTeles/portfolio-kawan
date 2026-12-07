"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

/** Formata a hora atual no fuso da cidade configurada em data/site.ts. Só preenche após montar, para não dar mismatch de SSR. */
function useLocalTime(timeZone: string) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone });
    function update() {
      setTime(formatter.format(new Date()));
    }
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}

export function Footer() {
  const year = new Date().getFullYear();
  const time = useLocalTime(site.timezone);

  return (
    <footer className="relative border-t border-line bg-surface/40 pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © {year} {site.name}. Todos os direitos reservados.
        </p>

        <div className="flex items-center gap-6">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-orange"
            >
              {s.label}
            </a>
          ))}
        </div>

        <p className="font-mono text-xs text-muted">
          {site.city}
          {time && `, ${time}`}
        </p>
      </div>
    </footer>
  );
}
