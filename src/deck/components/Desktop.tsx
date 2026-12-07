// Retro desktop chrome for the `desktop`, `window` and `shutdown` templates: a drawn
// sky-and-hills wallpaper, a taskbar with a "quack" start button, and desktop icons
// that jump to a slide. Navigation is plain `#slide-id` links; <Deck> follows the hash.

import * as React from "react";
import { DuckfeetLogo } from "../engine/Slide";
import { Icon } from "./Icon";
import { paletteVar } from "../engine/tokens";

/** Slide id the start button and window close buttons return to. */
export const DEFAULT_HOME = "desktop";

const href = (id: string) => `#${encodeURIComponent(id)}`;

function Cloud({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="28" rx="100" ry="34" fill="#DDE6F4" />
      <ellipse cx="-38" cy="8" rx="52" ry="40" fill="#F3F6FB" />
      <ellipse cx="30" cy="-4" rx="62" ry="52" fill="#F3F6FB" />
      <ellipse cx="0" cy="22" rx="98" ry="30" fill="#F3F6FB" />
    </g>
  );
}

/** A yellow duck facing left, waterline at local y=0. `delay` offsets its bobbing. */
function Duck({ x, y, s, delay = 0 }: { x: number; y: number; s: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 6 Q-20 2 -6 6 Q8 10 22 6" fill="none" stroke="#E8F4FF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <g className="xp-duck" style={{ animationDelay: `${delay}s` }} stroke="#383838" strokeWidth="2" strokeLinejoin="round">
        <path d="M-26 2 C-30 -10 -22 -20 -6 -19 C8 -18 18 -14 26 -24 C30 -14 30 -4 24 2 Z" fill="#FFDE00" />
        <path d="M-4 -12 C6 -15 14 -11 16 -5 C8 -3 0 -5 -4 -12 Z" fill="#F2C200" strokeWidth="1.5" />
        <circle cx="-20" cy="-27" r="11" fill="#FFDE00" />
        <path d="M-30 -29 C-38 -30 -42 -26 -40 -23 C-36 -22 -32 -23 -29 -24 Z" fill="#FF9538" />
        <circle cx="-23" cy="-30" r="1.8" fill="#383838" stroke="none" />
      </g>
    </g>
  );
}

/** Pond in the bottom-right corner: reeds, a lily pad, two ducks and a duckling. */
function Pond() {
  return (
    <g>
      <ellipse cx="1280" cy="804" rx="178" ry="40" fill="#CDBB8E" />
      <ellipse cx="1280" cy="806" rx="168" ry="33" fill="url(#xp-water)" />
      <path d="M1170 812 Q1200 808 1230 812 M1330 820 Q1360 816 1390 820" stroke="#E8F4FF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M1404 814 a16 6 0 1 0 6 -5 l-8 4 z" fill="#6DB04A" />
      {[[1112, 802, 1106, 742], [1124, 806, 1126, 754], [1100, 806, 1090, 760]].map(([x1, y1, x2, y2]) => (
        <g key={x1}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2F6B22" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx={x2} cy={y2 + 8} rx="4.5" ry="11" fill="#7A4E2A" />
        </g>
      ))}
      <Duck x={1200} y={802} s={1.15} />
      <Duck x={1296} y={796} s={1.05} delay={-1.1} />
      <Duck x={1362} y={806} s={0.62} delay={-2.2} />
    </g>
  );
}

/** Sky, clouds, two rolling hills and a duck pond. Scales to cover any aspect ratio. */
export function Wallpaper({ gray = false }: { gray?: boolean }) {
  return (
    <svg className={`xp-wallpaper ${gray ? "xp-wallpaper--gray" : ""}`} viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="xp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3B78DF" />
          <stop offset="0.7" stopColor="#8DB8EF" />
        </linearGradient>
        <linearGradient id="xp-hill-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#93C35A" />
          <stop offset="1" stopColor="#5E9B3C" />
        </linearGradient>
        <linearGradient id="xp-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4F8C36" />
          <stop offset="1" stopColor="#3F7A2C" />
        </linearGradient>
        <linearGradient id="xp-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3B8FD9" />
          <stop offset="1" stopColor="#6FC2FF" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#xp-sky)" />
      <Cloud x={520} y={120} s={1.05} />
      <Cloud x={1050} y={55} s={1.35} />
      <Cloud x={820} y={265} s={0.72} />
      <Cloud x={1380} y={245} s={0.82} />
      <path d="M0 640 C200 540 400 490 560 495 C760 500 950 600 1180 615 C1350 625 1480 570 1600 520 L1600 900 L0 900 Z"
        fill="url(#xp-hill-back)" />
      <path d="M0 740 C250 690 450 675 600 676 C900 680 1300 720 1600 752 L1600 900 L0 900 Z"
        fill="url(#xp-hill-front)" />
      <Pond />
    </svg>
  );
}

function Clock() {
  const fmt = () => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const [now, setNow] = React.useState(fmt);
  React.useEffect(() => {
    const t = window.setInterval(() => setNow(fmt()), 15_000);
    return () => window.clearInterval(t);
  }, []);
  return <span className="xp-tray">{now}</span>;
}

/** Bottom taskbar. `task` names the open window, shown as a pressed task button. */
export function Taskbar({ home = DEFAULT_HOME, task }: { home?: string; task?: string }) {
  return (
    <div className="xp-taskbar">
      <a className="xp-start" href={href(home)} title="Back to the desktop">
        <DuckfeetLogo size={26} />
        <span>quack</span>
      </a>
      <div className="xp-tasks">{task && <span className="xp-task">{task}</span>}</div>
      <Clock />
    </div>
  );
}

/**
 * Desktop shortcut that jumps to a slide.
 * <DesktopIcon to="duckdb" label="DuckDB" icon="fa:database" color="sun" />
 * `icon` takes a duck icon name or `fa:<name>`; `image` takes a file in public/ instead.
 */
export function DesktopIcon({ to, label, icon, image, color = "white" }: {
  to: string; label: string; icon?: string; image?: string; color?: string;
}) {
  return (
    <a className="xp-icon" href={href(to)} title={label}>
      <span className="xp-icon__tile" style={{ background: paletteVar(color) }}>
        {image
          ? <img src={`${import.meta.env.BASE_URL}${image}`} alt="" />
          : icon && <Icon name={icon} size={icon.startsWith("fa:") ? 34 : 56} color="var(--ink)" />}
      </span>
      <span className="xp-icon__label">{label}</span>
    </a>
  );
}

/** Window frame with title bar. Minimise and close both return to `home`. */
export function XpWindow({ title, home = DEFAULT_HOME, className = "", children }: {
  title: string; home?: string; className?: string; children: React.ReactNode;
}) {
  return (
    <div className={`xp-window ${className}`} role="dialog" aria-label={title}>
      <div className="xp-window__bar">
        <DuckfeetLogo size={18} />
        <span className="xp-window__title">{title}</span>
        <a className="xp-btn" href={href(home)} aria-label="Minimise">
          <svg viewBox="0 0 10 10" aria-hidden="true"><rect x="2" y="7" width="5" height="1.6" fill="currentColor" /></svg>
        </a>
        <span className="xp-btn" aria-hidden="true">
          <svg viewBox="0 0 10 10"><rect x="1.8" y="1.8" width="6.4" height="6.4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
        </span>
        <a className="xp-btn xp-btn--close" href={href(home)} aria-label="Close">
          <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 2 L8 8 M8 2 L2 8" stroke="currentColor" strokeWidth="1.6" /></svg>
        </a>
      </div>
      {children}
    </div>
  );
}

/** Closing dialog buttons: Stand By, Turn Off, Quack (back to the desktop). */
export function ShutdownButtons({ home = DEFAULT_HOME }: { home?: string }) {
  return (
    <div className="xp-shutdown__buttons">
      <span className="xp-shutdown__btn"><span style={{ background: "#E8B21D" }}>☾</span>Stand By</span>
      <span className="xp-shutdown__btn"><span style={{ background: "#D9422B" }}>⏻</span>Turn Off</span>
      <a className="xp-shutdown__btn" href={href(home)}><span style={{ background: "#3C9E3C" }}>↻</span>Quack</a>
    </div>
  );
}

export const DESKTOP_CSS = `
/* ── Retro desktop templates (desktop / window / shutdown) ── */
.xp { --xp-bar: clamp(34px, 4.6vh, 52px); --xp-chrome: 'Trebuchet MS', Tahoma, var(--inter);
  position: absolute; inset: 0; overflow: hidden; }
.xp-wallpaper { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.xp-wallpaper--gray { filter: grayscale(1) brightness(0.62); }
.xp-duck { transform-box: fill-box; transform-origin: 50% 100%; animation: xp-bob 3.3s ease-in-out infinite; }
@keyframes xp-bob { 50% { transform: translateY(-2.5px) rotate(-3deg); } }
@media (prefers-reduced-motion: reduce) { .xp-duck { animation: none; } }

/* Deck chrome: the click-to-advance zones would cover icons, the start button and
   window controls, so they stand down here. Arrow keys and clickers still work. */
.deck:has(> .slide.active .xp) > .nav-zone { pointer-events: none; }
.deck:has(> .slide.active .xp) > .progress,
.deck:has(> .slide.active .xp) > .slide-counter { display: none; }
.deck:has(> .slide.active .xp) > .fullscreen-toggle { bottom: calc(clamp(34px, 4.6vh, 52px) + 12px); }

.xp-taskbar { position: absolute; left: 0; right: 0; bottom: 0; height: var(--xp-bar); z-index: 3;
  display: flex; align-items: stretch;
  background: linear-gradient(180deg, #3F8CF3 0%, #245EDB 12%, #2257D5 85%, #1941A5 100%);
  font-family: var(--xp-chrome); color: #fff; }
.xp-start { display: flex; align-items: center; gap: 8px; padding: 0 26px 0 14px;
  border-radius: 0 14px 14px 0; text-decoration: none; color: #fff;
  background: linear-gradient(180deg, #5EC85E 0%, #3C9E3C 45%, #2F8A2F 100%);
  box-shadow: inset -2px 0 3px rgba(0,0,0,0.25), 2px 0 4px rgba(0,0,0,0.2); }
.xp-start span { font-style: italic; font-weight: 700; font-size: calc(var(--xp-bar) * 0.5);
  text-shadow: 1px 1px 2px rgba(0,0,0,0.5); letter-spacing: 0.01em; }
.xp-start:hover { filter: brightness(1.08); }
.xp-tasks { flex: 1; display: flex; align-items: center; padding: 0 10px; min-width: 0; }
.xp-task { max-width: 26ch; padding: 4px 14px; border-radius: 3px; font-size: calc(var(--xp-bar) * 0.32);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  background: #1E4FC0; box-shadow: inset 1px 1px 3px rgba(0,0,0,0.45); }
.xp-tray { display: flex; align-items: center; padding: 0 18px; font-size: calc(var(--xp-bar) * 0.34);
  background: linear-gradient(180deg, #1C9AEF 0%, #128BE0 50%, #0F78C9 100%);
  border-left: 1px solid #0B4FA8; box-shadow: inset 1px 0 1px rgba(255,255,255,0.3); }

.xp-icons { position: absolute; top: 3vh; left: 1.6vw; bottom: calc(var(--xp-bar) + 2vh); z-index: 2;
  display: grid; grid-auto-flow: column; grid-template-rows: repeat(auto-fill, minmax(96px, 11.5vh));
  gap: 0.4vh 1.4vw; align-content: start; }
.xp-icon { display: flex; flex-direction: column; align-items: center; gap: 6px; width: clamp(96px, 8.5vw, 140px);
  padding: 4px; text-decoration: none; color: #fff; border-radius: 4px; }
.xp-icon__tile { display: grid; place-items: center; width: clamp(52px, 4.2vw, 76px); aspect-ratio: 1;
  border: 2px solid var(--ink); border-radius: 12px; box-shadow: 3px 3px 0 rgba(0,0,0,0.28); overflow: hidden; }
.xp-icon__tile img { width: 100%; height: 100%; object-fit: cover; }
.xp-icon__label { font-family: var(--xp-chrome); font-size: clamp(14px, 1.15vw, 20px); text-align: center; line-height: 1.2;
  padding: 1px 4px; text-shadow: 1px 1px 2px rgba(0,0,0,0.85), 0 0 4px rgba(0,0,0,0.4); }
.xp-icon:hover .xp-icon__label, .xp-icon:focus-visible .xp-icon__label { background: #316AC5; text-shadow: none; }
.xp-icon:hover .xp-icon__tile, .xp-icon:focus-visible .xp-icon__tile { filter: brightness(0.9) saturate(1.2); }
.xp-icon:focus-visible { outline: 1px dotted #fff; }

.xp-window { position: absolute; z-index: 2; display: flex; flex-direction: column;
  border: 3px solid #0831D9; border-top: 0; border-radius: 9px 9px 0 0; background: var(--sand); color: var(--ink);
  box-shadow: 6px 8px 24px rgba(0,0,0,0.35); overflow: hidden; }
.slide.active .xp-window { animation: xp-open 0.28s cubic-bezier(0.2,0.8,0.2,1) both; }
@keyframes xp-open { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: none; } }
.xp-window--main { top: 3vh; left: 4vw; right: 4vw; bottom: calc(var(--xp-bar) + 3vh); }
.xp-window__bar { flex: none; display: flex; align-items: center; gap: 8px; height: clamp(30px, 3.6vh, 42px); padding: 0 6px 0 10px;
  background: linear-gradient(180deg, #0997FF 0%, #0053EE 10%, #0050EE 50%, #06F 88%, #0055E5 100%); color: #fff; }
.xp-window__title { flex: 1; font-family: var(--xp-chrome); font-weight: 700; font-size: clamp(14px, 1.2vw, 20px);
  text-shadow: 1px 1px 1px #0A1883; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.xp-btn { display: grid; place-items: center; width: clamp(22px, 2.6vh, 30px); aspect-ratio: 1; color: #fff;
  border: 1px solid #fff; border-radius: 3px; background: linear-gradient(180deg, #3C8CFF, #1C5FE6); }
.xp-btn svg { width: 60%; height: 60%; }
.xp-btn--close { background: linear-gradient(180deg, #E8846A, #C8381C); }
a.xp-btn:hover { filter: brightness(1.15); }
.xp-window__body { flex: 1; min-height: 0; overflow: auto; padding: clamp(24px, 3.4vw, 64px) clamp(28px, 5vw, 96px); }
.xp-window__body.tmpl-center { justify-content: center; }

.xp-shutdown { top: 50%; left: 50%; width: min(560px, 80vw); transform: translate(-50%, -50%);
  border: 0; border-radius: 6px; background: #5A7EDC; color: #fff; text-align: center; }
.slide.active .xp-shutdown { animation: none; }
.xp-shutdown .xp-window__bar { background: #0B3BB5; height: 56px; padding: 0 18px; }
.xp-shutdown .xp-window__title { font-size: 22px; }
.xp-shutdown .xp-window__body { padding: 28px 32px 0; font-family: var(--xp-chrome); font-weight: 700;
  font-size: clamp(18px, 1.5vw, 24px); line-height: 1.35; }
.xp-shutdown .xp-window__body .body-md { color: #fff; font-family: inherit; font-weight: inherit; font-size: inherit; }
.xp-shutdown__buttons { display: flex; justify-content: center; gap: 40px; padding: 24px 0 32px; }
.xp-shutdown__btn { display: flex; flex-direction: column; align-items: center; gap: 6px; color: #fff; text-decoration: none;
  font-family: var(--xp-chrome); font-size: 15px; font-weight: 700; }
.xp-shutdown__btn > span { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 6px;
  border: 2px solid #fff; font-size: 24px; box-shadow: 2px 2px 0 rgba(0,0,0,0.3); }
.xp-shutdown__footer { height: 40px; background: #0B3BB5; }
`;
