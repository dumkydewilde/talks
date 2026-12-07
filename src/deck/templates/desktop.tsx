// Retro desktop templates. All three share the wallpaper and taskbar from
// components/Desktop.tsx; `home` in frontmatter names the desktop slide (default "desktop").
// desktop:  the MDX body is a list of <DesktopIcon> shortcuts, laid out top-left down.
// window:   the MDX body sits in a window titled `title`; `align: center` centres it.
// shutdown: greyed-out desktop with a "turn off" dialog; the body is the message.

import * as React from "react";
import { Wallpaper, Taskbar, XpWindow, ShutdownButtons, DEFAULT_HOME } from "../components/Desktop";
import type { TemplateProps } from "./types";
import { TEMPLATES } from "./index";

const homeOf = (fm: TemplateProps["fm"]) => (fm.home as string | undefined) ?? DEFAULT_HOME;

export function Desktop({ fm, children }: TemplateProps) {
  return (
    <div className="xp">
      <Wallpaper />
      <nav className="xp-icons" aria-label="Sections">{children}</nav>
      <Taskbar home={homeOf(fm)} />
    </div>
  );
}

export function Window({ fm, children }: TemplateProps) {
  const title = (fm.title as string | undefined) ?? "Untitled";
  // `layout:` names another template (four-block, golden-split, ...) to render inside
  // the window. TEMPLATES is read at render time, so the import cycle with ./index is safe.
  const Inner = typeof fm.layout === "string" ? TEMPLATES[fm.layout]?.Component : undefined;
  const prose = fm.align === "center" ? "tmpl-center" : "tmpl-top";
  return (
    <div className="xp">
      <Wallpaper />
      <XpWindow title={title} home={homeOf(fm)} className="xp-window--main">
        {Inner
          ? <div className="xp-window__body xp-window__body--layout"><Inner fm={fm}>{children}</Inner></div>
          : <div className={`xp-window__body ${prose} prose stagger`}>{children}</div>}
      </XpWindow>
      <Taskbar home={homeOf(fm)} task={title} />
    </div>
  );
}

export function Shutdown({ fm, children }: TemplateProps) {
  const title = (fm.title as string | undefined) ?? "Turn off data warehouse";
  return (
    <div className="xp">
      <Wallpaper gray />
      <XpWindow title={title} home={homeOf(fm)} className="xp-shutdown">
        <div className="xp-window__body">{children}</div>
        <ShutdownButtons home={homeOf(fm)} />
        <div className="xp-shutdown__footer" />
      </XpWindow>
    </div>
  );
}
