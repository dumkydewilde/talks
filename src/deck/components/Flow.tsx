// Numbered workflow diagram: a row of step cards joined by arrows, with an optional
// loop arrow drawn under the row from one step back to an earlier one.
//
// <Flow loopFrom={5} loopTo={3} loopLabel="Change a theme, classify again">
//   <Step title="Load" tag="Flight · Python" color="sky">Split conversations into turns</Step>
//   ...
// </Flow>

import * as React from "react";
import { paletteVar } from "../engine/tokens";

type StepProps = {
  title: string;
  /** Who or what does this step, shown as a small mono tag. */
  tag?: string;
  color?: string;
  children?: React.ReactNode;
  /** Set by <Flow>. */
  n?: number;
};

export function Step({ title, tag, color = "white", children, n }: StepProps) {
  return (
    <div className="flow-step" style={{ background: paletteVar(color) }}>
      <div className="flow-step__n">{String(n ?? 0).padStart(2, "0")}</div>
      <div className="flow-step__title">{title}</div>
      {tag && <div className="flow-step__tag">{tag}</div>}
      {children && <div className="flow-step__desc">{children}</div>}
    </div>
  );
}

export function Flow({ loopFrom, loopTo, loopLabel, children }: {
  /** 1-based step numbers for the loop arrow, which points from loopFrom back to loopTo. */
  loopFrom?: number; loopTo?: number; loopLabel?: string; children: React.ReactNode;
}) {
  const steps = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement<StepProps>[];
  const n = steps.length;
  const loop = loopFrom && loopTo && loopTo < loopFrom;
  return (
    <div className="flow" data-anim="fade-up" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
      {steps.map((s, i) => (
        <div key={i} className="flow-cell" style={{ gridColumn: i + 1, gridRow: 1 }}>
          {React.cloneElement(s, { n: i + 1 })}
          {i < n - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
        </div>
      ))}
      {loop && (
        <div className="flow-loop" style={{ gridColumn: `${loopTo} / ${loopFrom + 1}`, gridRow: 2 }}>
          <div className="flow-loop__line" aria-hidden="true" style={{ marginInline: `calc(100% / ${2 * (loopFrom - loopTo + 1)})` }} />
          {loopLabel && <div className="flow-loop__label">↺ {loopLabel}</div>}
        </div>
      )}
    </div>
  );
}

export const FLOW_CSS = `
/* ── Flow diagram ── */
.flow { display: grid; column-gap: clamp(18px, 2vw, 34px); row-gap: 0; width: 100%; flex-shrink: 0; }
.flow-cell { position: relative; display: flex; }
.flow-step { flex: 1; display: flex; flex-direction: column; gap: 4px; padding: clamp(10px, 1vw, 16px);
  border: 2px solid var(--ink); box-shadow: -5px 5px 0 var(--ink); color: var(--ink); min-width: 0; }
.flow-step__n { font-family: var(--aeonik); font-size: clamp(11px, 0.85vw, 14px); letter-spacing: 0.12em; }
.flow-step__title { font-family: var(--aeonik); font-size: clamp(14px, 1.25vw, 22px); text-transform: uppercase; line-height: 1.1; }
.flow-step__tag { font-family: var(--mono); font-size: clamp(10px, 0.75vw, 13px); align-self: flex-start;
  background: var(--ink); color: var(--sand); padding: 1px 6px; }
.flow-step__desc { font-family: var(--inter); font-weight: 300; font-size: clamp(11px, 0.85vw, 15px); line-height: 1.4; margin-top: 4px; }
.flow-arrow { position: absolute; right: calc(-1 * clamp(18px, 2vw, 34px)); top: 50%; width: clamp(18px, 2vw, 34px);
  transform: translateY(-50%); text-align: center; font-size: clamp(16px, 1.4vw, 24px); color: var(--ink); }
.flow-loop { display: flex; flex-direction: column; align-items: center; }
.flow-loop__line { position: relative; align-self: stretch; height: clamp(20px, 2.4vh, 30px); margin-top: 10px;
  border: 2px dashed var(--ink); border-top: 0; }
.flow-loop__line::after { content: ""; position: absolute; left: -7px; top: -2px; border: 6px solid transparent;
  border-bottom: 9px solid var(--ink); transform: translateY(-100%); }
.flow-loop__label { font-family: var(--aeonik); font-size: clamp(11px, 0.85vw, 14px); letter-spacing: 0.06em; margin-top: 6px; text-align: center; }
`;
