"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CLICK_LOCK_MS = 800;

/**
 * Observa quais seções (por id) estão visíveis e retorna [idAtivo, selecionar].
 * `aliases` mapeia ids de seções sem link próprio no menu para o link mais
 * próximo (ex.: "transformacao" -> "servicos"), evitando que o indicador
 * fique preso na seção anterior enquanto o usuário rola por elas.
 * `selecionar(id)` marca a seção ativa na hora (usado no clique de um link) e
 * trava a detecção automática por um tempo, para o scroll suave do navegador
 * não "puxar" o indicador de volta para a seção anterior no meio do caminho.
 */
export function useActiveSection(
  ids: string[],
  aliases: Record<string, string> = {}
): [string, (id: string) => void] {
  const [active, setActive] = useState(ids[0] ?? "");
  const lockUntilRef = useRef(0);

  useEffect(() => {
    const observedIds = Array.from(new Set([...ids, ...Object.keys(aliases)]));
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntilRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible[0]) return;

        const targetId = aliases[visible[0].target.id] ?? visible[0].target.id;
        if (ids.includes(targetId)) setActive(targetId);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, aliases]);

  const selectSection = useCallback((id: string) => {
    setActive(id);
    lockUntilRef.current = Date.now() + CLICK_LOCK_MS;
  }, []);

  return [active, selectSection];
}
