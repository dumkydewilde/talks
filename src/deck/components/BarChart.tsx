// Vertical bar chart: one bar per row on a linear scale, with the value printed above
// each bar and the label (plus an optional second line, like a year) below it.
//
//   <BarChart rows={[{ label: "Dec", sub: "2025", value: 0.06, text: "0.06×" }, …]}
//             color="sky" highlight="garden" />
//
// Rows with `highlight: true` use the `highlight` color instead of `color`.
import * as React from "react";
import { paletteVar } from "../engine/tokens";

export type BarRow = { label: string; value: number; text?: string; sub?: string; highlight?: boolean };

export function BarChart({ rows, color = "sky", highlight = "garden", vh = 42, caption }: {
  rows: BarRow[];
  /** Bar color (palette name or CSS color). */
  color?: string;
  /** Color for rows with `highlight: true`. */
  highlight?: string;
  /** Height of the tallest bar, in viewport-height units. */
  vh?: number;
  /** Small source line under the chart. */
  caption?: string;
}) {
  const max = Math.max(...rows.map((r) => r.value), 0) || 1;
  return (
    <figure className="bar-chart" data-anim="fade-up">
      <div className="bar-chart__plot" style={{ gridTemplateColumns: `repeat(${rows.length}, minmax(0, 1fr))`, height: `${vh}vh` }}>
        {rows.map((r, i) => (
          <div key={i} className="bar-chart__col">
            <span className="bar-chart__value">{r.text ?? r.value}</span>
            <span
              className="bar-chart__bar"
              style={{ height: `${(r.value / max) * 100}%`, background: paletteVar(r.highlight ? highlight : color) }}
            />
          </div>
        ))}
      </div>
      <div className="bar-chart__axis" style={{ gridTemplateColumns: `repeat(${rows.length}, minmax(0, 1fr))` }}>
        {rows.map((r, i) => (
          <span key={i} className="bar-chart__label">
            {r.label}
            {r.sub && <strong>{r.sub}</strong>}
          </span>
        ))}
      </div>
      {caption && <figcaption className="bar-chart__caption">{caption}</figcaption>}
    </figure>
  );
}

export const BAR_CHART_CSS = `
/* ── Bar chart ── */
.bar-chart { width: 100%; margin: 0; display: flex; flex-direction: column; flex-shrink: 0; }
.bar-chart__plot { display: grid; column-gap: clamp(8px, 1.2vw, 22px); align-items: end; border-bottom: 2px solid var(--ink); }
.bar-chart__col { height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 6px; }
.bar-chart__bar { display: block; width: 100%; min-height: 3px; border: 2px solid var(--ink); border-bottom: 0; }
.bar-chart__value { font-family: var(--aeonik); font-size: clamp(12px, 1.1vw, 20px); color: var(--ink); white-space: nowrap; }
.bar-chart__axis { display: grid; column-gap: clamp(8px, 1.2vw, 22px); padding-top: 8px; }
.bar-chart__label { display: flex; flex-direction: column; align-items: center; font-family: var(--inter); font-size: clamp(11px, 1vw, 17px); color: var(--ink); }
.bar-chart__label strong { font-weight: 600; }
.bar-chart__caption { margin-top: clamp(10px, 1.2vw, 20px); font-family: var(--inter); font-weight: 300; font-size: clamp(11px, 0.85vw, 15px); color: var(--muted); text-align: left; }
`;
