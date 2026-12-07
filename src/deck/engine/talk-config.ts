// The deck's talk.yaml, shared with slide components that read deck-wide settings,
// such as the desktop template's start menu. <Deck> provides it.
import { createContext } from "react";

export type TalkConfig = { title?: string; [key: string]: unknown };

export const TalkConfigContext = createContext<TalkConfig>({});

/** Slide order, labels and the current slide, for components that link to slides. */
export type DeckNav = { slides: { id: string; label: string }[]; current: number };

export const DeckNavContext = createContext<DeckNav>({ slides: [], current: 0 });
