"use client";

export const TOAST_EVENT = "site:toast";

export type ToastPayload = { title: string; detail: string };

/** Dispara um toast de notificação a partir de qualquer componente cliente. */
export function fireToast(payload: ToastPayload) {
  window.dispatchEvent(new CustomEvent<ToastPayload>(TOAST_EVENT, { detail: payload }));
}
