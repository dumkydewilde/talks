// Retro desktop chrome for the `desktop`, `window` and `shutdown` templates: a drawn
// sky-and-hills wallpaper, a taskbar with a "quack" start button, and desktop icons
// that jump to a slide. Navigation is plain `#slide-id` links; <Deck> follows the hash.

import * as React from "react";
import { DuckfeetLogo } from "../engine/Slide";
import { QRCodeSVG } from "qrcode.react";
import { Icon } from "./Icon";
import { paletteVar } from "../engine/tokens";
import { TalkConfigContext, DeckNavContext, type DeckNav } from "../engine/talk-config";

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

/** A large cloud holding a "follow along" QR code for the talk's `slideUrl`. */
function QrCloud({ url, x, y }: { url: string; x: number; y: number }) {
  const href = url.startsWith("http") ? url : `https://${url}`;
  const q = 150;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="80" rx="190" ry="58" fill="#DDE6F4" />
      <ellipse cx="-100" cy="25" rx="95" ry="75" fill="#F3F6FB" />
      <ellipse cx="95" cy="15" rx="100" ry="85" fill="#F3F6FB" />
      <ellipse cx="0" cy="-20" rx="115" ry="112" fill="#F3F6FB" />
      <ellipse cx="0" cy="72" rx="185" ry="50" fill="#F3F6FB" />
      <QRCodeSVG value={href} size={q} x={-q / 2} y={-q / 2 - 20} bgColor="transparent" fgColor="#2F5FA8" level="M" />
      <text x="0" y={q / 2 + 14} textAnchor="middle" className="xp-qr-label">Follow along</text>
    </g>
  );
}

/**
 * A brand duck from public/desktop/ (copied verbatim from the MotherDuck illustration
 * library), floating with its waterline at local y=0. `w` is its width in wallpaper units.
 */
function Duck({ src, x, y, w, ratio, delay = 0 }: {
  src: string; x: number; y: number; w: number; ratio: number; delay?: number;
}) {
  const h = w / ratio;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="xp-duck" style={{ animationDelay: `${delay}s` }}>
        <image href={`${import.meta.env.BASE_URL}desktop/${src}`} x={-w / 2} y={-h * 0.92} width={w} height={h} />
      </g>
      <path d={`M${-w * 0.42} 2 Q${-w * 0.2} -2 0 2 Q${w * 0.2} 6 ${w * 0.42} 2`} fill="none" stroke="#E8F4FF"
        strokeWidth="2" strokeLinecap="round" opacity="0.85" />
    </g>
  );
}

/** Pond in the bottom-right corner: reeds, a lily pad, a mother duck and two ducklings. */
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
      <Duck src="duck-simple-white.svg" ratio={216 / 157} x={1215} y={806} w={104} />
      <Duck src="duck-simple-small-yellow.svg" ratio={101 / 74} x={1310} y={810} w={50} delay={-1.1} />
      <Duck src="duck-simple-small-yellow.svg" ratio={101 / 74} x={1374} y={806} w={46} delay={-2.2} />
    </g>
  );
}

/** Sky, clouds, two rolling hills and a duck pond. Scales to cover any aspect ratio. */
export function Wallpaper({ gray = false }: { gray?: boolean }) {
  const followUrl = React.useContext(TalkConfigContext).slideUrl as string | undefined;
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
      <Cloud x={820} y={265} s={0.72} />
      {followUrl && !gray ? <QrCloud url={followUrl} x={1260} y={190} /> : <Cloud x={1050} y={55} s={1.35} />}
      <Cloud x={1500} y={385} s={0.6} />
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
  const menu = React.useContext(TalkConfigContext).startMenu as StartMenuConfig | undefined;
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close on navigation, Escape, or a click anywhere outside the start button and menu.
  React.useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    window.addEventListener("hashchange", close);
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("hashchange", close);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const logo = <><DuckfeetLogo size={26} /><span>quack</span></>;
  return (
    <div className="xp-taskbar" ref={ref}>
      {menu ? (
        <button type="button" className={`xp-start ${open ? "xp-start--open" : ""}`} aria-expanded={open}
          aria-haspopup="menu" onClick={() => setOpen((o) => !o)}>{logo}</button>
      ) : (
        <a className="xp-start" href={href(home)} title="Back to the desktop">{logo}</a>
      )}
      {menu && open && <StartMenu menu={menu} home={home} onPick={() => setOpen(false)} />}
      <div className="xp-tasks">{task && <span className="xp-task">{task}</span>}</div>
      <Clock />
    </div>
  );
}

/** A start menu entry: `to` jumps to a slide, `url` opens a new tab. */
type MenuItem = { label: string; detail?: string; icon?: string; to?: string; url?: string };

/** talk.yaml `startMenu:`. Without it, the start button just links to the desktop. */
type StartMenuConfig = {
  user?: string;
  avatar?: string;
  /** Left column, usually the deck's sections. */
  items?: MenuItem[];
  /** Right column, usually external links. */
  links?: MenuItem[];
  /** Slide id for the "Turn Off" button; omit to hide it. */
  turnOff?: string;
};

function MenuLink({ item, big, onPick }: { item: MenuItem; big?: boolean; onPick: () => void }) {
  const external = !item.to && Boolean(item.url);
  return (
    <a className={`xp-menu__item ${big ? "xp-menu__item--big" : ""}`} role="menuitem" onClick={onPick}
      href={item.to ? href(item.to) : item.url} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {item.icon && <span className="xp-menu__icon"><Icon name={item.icon} size={big ? 26 : 18} color="var(--ink)" /></span>}
      <span>
        <span className="xp-menu__label">{item.label}</span>
        {big && item.detail && <span className="xp-menu__detail">{item.detail}</span>}
      </span>
    </a>
  );
}

/**
 * The slides behind each section item: from its `to` slide up to the next section's,
 * leaving out the desktop and the turn-off slide.
 */
function sectionSlides(items: MenuItem[], slides: DeckNav["slides"], skip: Set<string>) {
  const starts = items.map((it) => (it.to ? slides.findIndex((s) => s.id === it.to) : -1));
  return items.map((_, i) => {
    if (starts[i] < 0) return [];
    const next = starts.slice(i + 1).find((s) => s > starts[i]) ?? slides.length;
    return slides.slice(starts[i], next).filter((s) => !skip.has(s.id));
  });
}

/** A section as a folder; hovering or clicking it opens its slides beside the menu. */
function Folder({ item, slides, currentId, open, onOpen, onPick }: {
  item: MenuItem; slides: DeckNav["slides"]; currentId?: string; open: boolean; onOpen: () => void; onPick: () => void;
}) {
  const here = slides.some((s) => s.id === currentId);
  return (
    <div className={`xp-folder ${open ? "xp-folder--open" : ""}`} onMouseEnter={onOpen}>
      <button type="button" className="xp-menu__item xp-menu__item--big" aria-haspopup="menu" aria-expanded={open} onClick={onOpen}>
        <span className="xp-folder__icon"><Icon name={open ? "fa:folder-open" : "fa:folder"} size={26} color="#E8B21D" /></span>
        <span>
          <span className="xp-menu__label">{item.label}</span>
          {item.detail && <span className="xp-menu__detail">{item.detail}</span>}
        </span>
        <span className={`xp-folder__arrow ${here ? "xp-folder__arrow--here" : ""}`} aria-hidden="true">▶</span>
      </button>
      {open && (
        <div className="xp-flyout" role="menu" aria-label={item.label}>
          {slides.map((s) => (
            <a key={s.id} role="menuitem" href={href(s.id)} onClick={onPick}
              className={`xp-flyout__link ${s.id === currentId ? "xp-flyout__link--here" : ""}`}>
              <span className="xp-flyout__doc" aria-hidden="true" />{s.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function StartMenu({ menu, home, onPick }: { menu: StartMenuConfig; home: string; onPick: () => void }) {
  const nav = React.useContext(DeckNavContext);
  const [folder, setFolder] = React.useState<number | null>(null);
  const items = menu.items ?? [];
  const groups = sectionSlides(items, nav.slides, new Set([home, menu.turnOff ?? ""]));
  const currentId = nav.slides[nav.current]?.id;
  return (
    <div className="xp-menu" role="menu">
      <div className="xp-menu__head">
        {menu.avatar && <img src={`${import.meta.env.BASE_URL}${menu.avatar}`} alt="" />}
        <span>{menu.user}</span>
      </div>
      <div className="xp-menu__cols">
        <div className="xp-menu__left">
          {items.map((it, i) => it.to
            ? <Folder key={it.label} item={it} slides={groups[i]} currentId={currentId} open={folder === i}
                onOpen={() => setFolder(i)} onPick={onPick} />
            : <MenuLink key={it.label} item={it} big onPick={onPick} />)}
        </div>
        <div className="xp-menu__right">{menu.links?.map((it) => <MenuLink key={it.label} item={it} onPick={onPick} />)}</div>
      </div>
      <div className="xp-menu__foot">
        <a href={href(home)} onClick={onPick}><span className="xp-menu__power" style={{ background: "#E8B21D" }}>⇦</span>Log Off</a>
        {menu.turnOff && <a href={href(menu.turnOff)} onClick={onPick}><span className="xp-menu__power" style={{ background: "#D9422B" }}>⏻</span>Turn Off</a>}
      </div>
    </div>
  );
}

/**
 * Desktop shortcut that jumps to a slide, or with `url` opens a web page in a new tab.
 * <DesktopIcon to="duckdb" label="DuckDB" icon="fa:database" color="sun" />
 * <DesktopIcon url="https://motherduck.com/try/" label="Try MotherDuck" icon="fa:globe" />
 * `icon` takes a duck icon name or `fa:<name>`; `image` takes a file in public/ instead.
 * External shortcuts get the little XP shortcut arrow in the corner of the tile.
 */
export function DesktopIcon({ to, url, label, icon, image, color = "white" }: {
  to?: string; url?: string; label: string; icon?: string; image?: string; color?: string;
}) {
  const external = !to && Boolean(url);
  return (
    <a className="xp-icon" href={to ? href(to) : url} title={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      <span className="xp-icon__tile" style={{ background: paletteVar(color) }}>
        {image
          ? <img src={`${import.meta.env.BASE_URL}${image}`} alt="" />
          : icon && <Icon name={icon} size={icon.startsWith("fa:") ? 34 : 56} color="var(--ink)" />}
        {external && (
          <svg className="xp-icon__shortcut" viewBox="0 0 12 12" aria-hidden="true">
            <rect x="0.5" y="0.5" width="11" height="11" fill="#fff" stroke="var(--ink)" />
            <path d="M3 9 C3 5.5 4.5 4 7.5 4 M5.8 2.2 L7.8 4 L5.8 5.8" fill="none" stroke="#1F5FBF" strokeWidth="1.5" />
          </svg>
        )}
      </span>
      <span className="xp-icon__label">{label}</span>
    </a>
  );
}

// Maximised or not, shared by every window so it carries across slides. The `xp-max`
// class on <html> does the resizing in CSS.
let maximised = false;
const maxListeners = new Set<() => void>();
function setMaximised(v: boolean) {
  maximised = v;
  document.documentElement.classList.toggle("xp-max", v);
  maxListeners.forEach((l) => l());
}
function useMaximised() {
  return React.useSyncExternalStore(
    (cb) => { maxListeners.add(cb); return () => { maxListeners.delete(cb); }; },
    () => maximised,
    () => false,
  );
}

/** Window frame with title bar. Minimise and close return to `home`; maximise fills the screen. */
export function XpWindow({ title, home = DEFAULT_HOME, className = "", children }: {
  title: string; home?: string; className?: string; children: React.ReactNode;
}) {
  const max = useMaximised();
  const toggle = () => setMaximised(!max);
  return (
    <div className={`xp-window ${className}`} role="dialog" aria-label={title}>
      <div className="xp-window__bar" onDoubleClick={toggle}>
        <DuckfeetLogo size={18} />
        <span className="xp-window__title">{title}</span>
        <a className="xp-btn" href={href(home)} aria-label="Minimise">
          <svg viewBox="0 0 10 10" aria-hidden="true"><rect x="2" y="7" width="5" height="1.6" fill="currentColor" /></svg>
        </a>
        <button type="button" className="xp-btn" aria-label={max ? "Restore" : "Maximise"} aria-pressed={max} onClick={toggle}>
          {max ? (
            <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3.4 1.4h5.2v5.2M1.4 3.4h5.2v5.2H1.4z" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
          ) : (
            <svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1.8" y="1.8" width="6.4" height="6.4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
          )}
        </button>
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
.xp-window__body .faq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 4vw; text-align: left; }
.xp-window__body .faq-grid h4 { margin-top: 1.4em; }
.xp-qr-label { font: 700 22px var(--mono); fill: #2F5FA8; letter-spacing: 0.04em; text-transform: uppercase; }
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

/* The desktop stays put between slides: no fade, slide-up or staggered entry. */
.slide:has(.xp) { transition: none; transform: none; }
.slide.active .xp [data-anim], .slide.active .xp .stagger > * { animation: none; }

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
button.xp-start { border: 0; cursor: pointer; font: inherit; }
.xp-start--open { filter: brightness(0.88); box-shadow: inset 2px 2px 4px rgba(0,0,0,0.4); }

.xp-menu { position: absolute; left: 0; bottom: var(--xp-bar); width: min(460px, 92vw); z-index: 4;
  display: flex; flex-direction: column; font-family: var(--xp-chrome); color: var(--ink);
  border: 2px solid #0831D9; border-radius: 8px 8px 0 0; box-shadow: 4px 4px 14px rgba(0,0,0,0.45); }
.xp-menu__head { border-radius: 6px 6px 0 0; }
.xp-menu__head { display: flex; align-items: center; gap: 12px; padding: 10px 12px;
  background: linear-gradient(180deg, #1868CE 0%, #0E60CB 50%, #1D5BC6 100%); color: #fff;
  font-weight: 700; font-size: 18px; text-shadow: 1px 1px 2px rgba(0,0,0,0.5); }
.xp-menu__head img { width: 48px; height: 48px; object-fit: cover; border: 2px solid #fff; border-radius: 4px; }
.xp-menu__cols { display: grid; grid-template-columns: 1.15fr 1fr; border-top: 2px solid #F59B3A; }
.xp-menu__left, .xp-menu__right { display: flex; flex-direction: column; padding: 6px; gap: 2px; }
.xp-menu__left { background: #fff; }
.xp-menu__right { background: #D3E5FA; border-left: 1px solid #95BDEE; }
.xp-menu__item { display: flex; align-items: center; gap: 10px; padding: 5px 6px; border-radius: 2px;
  color: inherit; text-decoration: none; font-size: 14px; }
.xp-menu__item--big { padding: 7px 6px; }
.xp-menu__item:hover, .xp-menu__item:focus-visible { background: #316AC5; color: #fff; outline: none; }
.xp-menu__item:hover .xp-menu__detail, .xp-menu__item:focus-visible .xp-menu__detail { color: #D3E5FA; }
.xp-menu__item:hover svg, .xp-menu__item:focus-visible svg { color: var(--ink); }
.xp-menu__icon { flex: none; display: grid; place-items: center; width: 34px; height: 34px;
  background: var(--sand); border: 1.5px solid var(--ink); border-radius: 6px; }
.xp-menu__item:not(.xp-menu__item--big) .xp-menu__icon { width: 26px; height: 26px; }
.xp-menu__icon img { width: 100%; height: 100%; object-fit: contain; }
.xp-menu__label { display: block; }
.xp-menu__item--big .xp-menu__label { font-weight: 700; }
.xp-menu__detail { display: block; font-size: 12px; color: #6B6B6B; }
.xp-menu__foot { display: flex; justify-content: flex-end; gap: 18px; padding: 8px 12px;
  background: linear-gradient(180deg, #1868CE 0%, #0E60CB 50%, #1D5BC6 100%); }
.xp-menu__foot a { display: flex; align-items: center; gap: 6px; color: #fff; text-decoration: none; font-size: 14px; }
.xp-menu__foot a:hover { text-decoration: underline; }
.xp-menu__power { display: grid; place-items: center; width: 24px; height: 24px; border: 1.5px solid #fff; border-radius: 4px; font-size: 13px; }

button.xp-menu__item { width: 100%; border: 0; background: none; font: inherit; text-align: left; cursor: pointer; }
.xp-folder { position: relative; }
.xp-folder--open > .xp-menu__item { background: #316AC5; color: #fff; }
.xp-folder--open > .xp-menu__item .xp-menu__detail { color: #D3E5FA; }
.xp-folder__icon { flex: none; display: grid; place-items: center; width: 34px; height: 34px; }
.xp-folder__arrow { margin-left: auto; font-size: 10px; opacity: 0.6; }
.xp-folder__arrow--here { opacity: 1; color: #F59B3A; }
.xp-flyout { position: absolute; left: calc(100% + 4px); top: -6px; z-index: 5; min-width: 300px; padding: 4px;
  display: flex; flex-direction: column; background: #fff; border: 1px solid #7F9DB9; box-shadow: 3px 3px 8px rgba(0,0,0,0.35); }
.xp-flyout__link { display: flex; align-items: center; gap: 10px; padding: 6px 10px; color: var(--ink); text-decoration: none; font-size: 14px; white-space: nowrap; }
.xp-flyout__link:hover, .xp-flyout__link:focus-visible { background: #316AC5; color: #fff; outline: none; }
.xp-flyout__link--here { font-weight: 700; }
.xp-flyout__doc { flex: none; width: 13px; height: 16px; background: #fff; border: 1.5px solid var(--ink); border-radius: 1px 5px 1px 1px; }
.xp-flyout__link--here .xp-flyout__doc { background: #F59B3A; }
.xp-tasks { flex: 1; display: flex; align-items: center; padding: 0 10px; min-width: 0; }
.xp-task { max-width: 26ch; padding: 4px 14px; border-radius: 3px; font-size: calc(var(--xp-bar) * 0.32);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  background: #1E4FC0; box-shadow: inset 1px 1px 3px rgba(0,0,0,0.45); }
.xp-tray { display: flex; align-items: center; padding: 0 18px; font-size: calc(var(--xp-bar) * 0.34);
  background: linear-gradient(180deg, #1C9AEF 0%, #128BE0 50%, #0F78C9 100%);
  border-left: 1px solid #0B4FA8; box-shadow: inset 1px 0 1px rgba(255,255,255,0.3); }

.xp-icons { position: absolute; top: 3vh; left: 1.6vw; bottom: calc(var(--xp-bar) + 2vh); z-index: 2;
  display: flex; flex-direction: column; flex-wrap: wrap; gap: 1.2vh 1.4vw; align-content: flex-start; }
.xp-icon { display: flex; flex-direction: column; align-items: center; gap: 6px; width: clamp(96px, 8.5vw, 140px);
  padding: 4px; text-decoration: none; color: #fff; border-radius: 4px; }
.xp-icon__tile { display: grid; place-items: center; width: clamp(52px, 4.2vw, 76px); aspect-ratio: 1;
  border: 2px solid var(--ink); border-radius: 12px; box-shadow: 3px 3px 0 rgba(0,0,0,0.28); overflow: hidden; }
.xp-icon__tile img { width: 100%; height: 100%; object-fit: cover; }
.xp-icon__tile { position: relative; flex-shrink: 0; }
.xp-icon__shortcut { position: absolute; left: 3px; bottom: 3px; width: 32%; height: 32%; }
.xp-icon__label { font-family: var(--xp-chrome); font-size: clamp(14px, 1.15vw, 20px); text-align: center; line-height: 1.2;
  padding: 1px 4px; text-shadow: 1px 1px 2px rgba(0,0,0,0.85), 0 0 4px rgba(0,0,0,0.4); }
.xp-icon:hover .xp-icon__label, .xp-icon:focus-visible .xp-icon__label { background: #316AC5; text-shadow: none; }
.xp-icon:hover .xp-icon__tile, .xp-icon:focus-visible .xp-icon__tile { filter: brightness(0.9) saturate(1.2); }
.xp-icon:focus-visible { outline: 1px dotted #fff; }

.xp-window { position: absolute; z-index: 2; display: flex; flex-direction: column;
  border: 3px solid #0831D9; border-top: 0; border-radius: 9px 9px 0 0; background: var(--sand); color: var(--ink);
  box-shadow: 6px 8px 24px rgba(0,0,0,0.35); overflow: hidden; }
.xp-max .xp-window--main { top: 0; left: 0; right: 0; bottom: var(--xp-bar); border-radius: 0; box-shadow: none; }
button.xp-btn { padding: 0; cursor: pointer; }
button.xp-btn:hover { filter: brightness(1.15); }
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
.xp-window__body--layout { display: flex; flex-direction: column; justify-content: center; }
.xp-window__body--layout:has(> .split-frame) { padding: 0; }

.xp-shutdown { top: 50%; left: 50%; width: min(560px, 80vw); transform: translate(-50%, -50%);
  border: 0; border-radius: 6px; background: #5A7EDC; color: #fff; text-align: center; }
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
