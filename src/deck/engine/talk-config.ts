// The deck's talk.yaml, shared with slide components that read deck-wide settings,
// such as the desktop template's start menu. <Deck> provides it.
import { createContext } from "react";

export type TalkConfig = { title?: string; [key: string]: unknown };

export const TalkConfigContext = createContext<TalkConfig>({});
