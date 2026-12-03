"use client";

export const CHAT_PLAYING_EVENT = "site:chat-playing";

export type ChatPlayingPayload = { playing: boolean };

/**
 * Avisa o fundo animado (EmbersBg) que a conversa do chat de atendimento está
 * tocando, para ele poder aliviar o processamento no celular enquanto isso.
 */
export function setChatPlaying(playing: boolean) {
  window.dispatchEvent(new CustomEvent<ChatPlayingPayload>(CHAT_PLAYING_EVENT, { detail: { playing } }));
}
