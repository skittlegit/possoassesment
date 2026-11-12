import { cn } from "@/lib/cn";

/* Small, dependency-free charts. Single-series marks use series-1; magnitude uses one blue ramp. */

const S1 = "var(--color-series-1)";

export function seqColor(t: number) {
  const x = Math.max(0, Math.min(1, t));
  const a = [238, 245, 252];
  const b = [16, 63, 128];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * x)).join(",")})`;
}

export function BarChart({ data, highlight, height = 180 }: { data: [string, number][]; highlight?: number; height?: number }) {
  const W = 520;
  const H = height;
  const pad = 26;
  const mx = Math.max(...data.map((d) => d[1])) * 1.12;
  const slot = (W - pad * 2) / data.length;
  const bw = Math.min(44, slot * 0.55);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="my-3 w-full" role="img" aria-label="Bar chart">
      {[0, 0.5, 1].map((f) => (
        <line key={f} x1={pad} x2={W - 6} y1={H - pad - (H - pad * 2) * f} y2={H - pad - (H - pad * 2) * f} stroke="#e2e8f0" strokeWidth={1} />
      ))}
      {data.map(([l, v], i) => {
        const h = ((H - pad * 2) * v) / mx;
        const x = pad + slot * i + (slot - bw) / 2;
        return (
          <g key={l}>
            <title>{`${l}: ${v.toLocaleString("en-IN")}`}</title>
            <rect x={x} y={H - pad - h} width={bw} height={h} rx={4} fill={i === highlight ? "var(--color-series-2)" : S1} />
            <text x={x + bw / 2} y={H - 8} textAnchor="middle" fontSize={11} fill="#64748b">
              {l}
            </text>
            <text x={x + bw / 2} y={H - pad - h - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill="#0f172a">
              {v.toLocaleString("en-IN")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* Horizontal bars on a 0–max scale with an optional benchmark tick. */
export function HBars({ rows, max = 5, labelWidth = 170, valueFmt = (v: number) => v.toFixed(2) }: { rows: { label: string; value: number | null; bench?: number | null }[]; max?: number; labelWidth?: number; valueFmt?: (v: number) => string }) {
  return (
    <div className="flex flex-col gap-2.5">
      {rows.map((r) => (
        <div key={r.label} className="grid items-center gap-3 text-[13px]" style={{ gridTemplateColumns: `minmax(0, ${labelWidth}px) minmax(72px, 1fr) 44px` }}>
          <span className="truncate text-slate-700">{r.label}</span>
          <span className="relative h-2.5 rounded-full bg-slate-100" title={`${r.label}: ${r.value == null ? "—" : valueFmt(r.value)}${r.bench != null ? ` · benchmark ${valueFmt(r.bench)}` : ""}`}>
            {r.value != null && <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(r.value / max) * 100}%`, background: S1 }} />}
            {r.bench != null && <span className="absolute -inset-y-1 w-0.5 rounded bg-slate-900" style={{ left: `${(r.bench / max) * 100}%` }} />}
          </span>
          <span className="tabular text-right font-semibold">{r.value == null ? "—" : valueFmt(r.value)}</span>
        </div>
      ))}
    </div>
  );
}

export function Histogram({ values, bins = [2, 2.5, 3, 3.5, 4, 4.5, 5] }: { values: number[]; bins?: number[] }) {
  const counts = bins.slice(0, -1).map((b, i) => values.filter((v) => v >= b && (i === bins.length - 2 ? v <= bins[i + 1] : v < bins[i + 1])).length);
  const W = 520;
  const H = 200;
  const p = 28;
  const mx = Math.max(...counts) + 1;
  const bw = (W - p * 2) / counts.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Score distribution">
      {[0, 0.5, 1].map((f) => (
        <g key={f}>
          <line x1={p} x2={W - 6} y1={H - p - (H - p * 2) * f} y2={H - p - (H - p * 2) * f} stroke="#e2e8f0" />
          <text x={p - 8} y={H - p - (H - p * 2) * f + 4} textAnchor="end" fontSize={11} fill="#94a3b8">
            {Math.round(mx * f)}
          </text>
        </g>
      ))}
      {counts.map((c, i) => {
        const h = ((H - p * 2) * c) / mx;
        const x = p + i * bw + 2;
        return (
          <g key={i}>
            <title>{`${bins[i]}–${bins[i + 1]}: ${c} participants`}</title>
            <rect x={x} y={H - p - h} width={bw - 4} height={Math.max(h, 0)} rx={4} fill={S1} />
            {c > 0 && (
              <text x={x + (bw - 4) / 2} y={H - p - h - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill="#0f172a">
                {c}
              </text>
            )}
            <text x={x + (bw - 4) / 2} y={H - 9} textAnchor="middle" fontSize={11} fill="#64748b">
              {bins[i]}–{bins[i + 1]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* Completion bars: complete / in progress / not started. */
export function StackedBars({ rows }: { rows: [string, number, number, number][] }) {
  const parts: [string, string][] = [
    ["Complete", "var(--color-series-1)"],
    ["In progress", "#93c5fd"],
    ["Not started", "#e2e8f0"],
  ];
  return (
    <div>
      <div className="flex flex-col gap-2">
        {rows.map(([l, a, b, c]) => {
          const t = a + b + c;
          return (
            <div key={l} className="grid grid-cols-[110px_1fr_40px] items-center gap-3 text-[13px]">
              <span className="truncate text-slate-700">{l}</span>
              <span className="flex h-2.5 gap-0.5">
                {[a, b, c].map((v, i) =>
                  v ? <span key={i} title={`${l}: ${v} ${parts[i][0].toLowerCase()}`} className="rounded-sm" style={{ flex: v, background: parts[i][1] }} /> : null,
                )}
              </span>
              <span className="tabular text-right font-semibold">{Math.round((a / t) * 100)}%</span>
            </div>
          );
        })}
      </div>
      <Legend items={parts} className="mt-4" />
    </div>
  );
}

export function Legend({ items, className }: { items: [string, string][]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-4 text-xs text-slate-500", className)}>
      {items.map(([l, c]) => (
        <span key={l} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: c }} />
          {l}
        </span>
      ))}
    </div>
  );
}

export function Sparkline({ values, w = 160, h = 32, good = true }: { values: number[]; w?: number; h?: number; good?: boolean }) {
  const mn = Math.min(...values);
  const mx = Math.max(...values);
  const rg = mx - mn || 1;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * (w - 6) + 3, h - 3 - ((v - mn) / rg) * (h - 6)]);
  const last = pts[pts.length - 1];
  const color = good ? "#059669" : "#e11d48";
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block h-auto max-w-full">
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r={3} fill={color} />
    </svg>
  );
}
