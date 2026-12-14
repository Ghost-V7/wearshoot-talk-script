"use client";

import { createContext, useContext } from "react";

export type Theme = "light" | "dark";

export interface DeckControls {
  theme: Theme;
  setTheme: (t: Theme) => void;
  next: () => void;
}

export const DeckContext = createContext<DeckControls | null>(null);

export function useDeck(): DeckControls {
  const ctx = useContext(DeckContext);
  if (!ctx) throw new Error("useDeck must be used inside the deck");
  return ctx;
}
