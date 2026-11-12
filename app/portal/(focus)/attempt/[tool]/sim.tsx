"use client";

import { Lock, TrendingUp, TriangleAlert, Zap } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Sparkline } from "@/components/charts";
import { PlayerBar, QuestionMeta, Timer, useToolTimer } from "@/components/player";
import { useApp } from "@/components/providers";
import { Button, cn } from "@/components/ui";
import { SIM, tool } from "@/lib/data";

type K = "out" | "cost" | "mor" | "nps";
type Hist = Record<K, number[]>;

const fmt: Record<K, (v: number) => string> = {
  out: (v) => Math.round(v).toLocaleString("en-IN"),
  cost: (v) => "₹" + Math.round(v).toLocaleString("en-IN"),
  mor: (v) => String(Math.round(v)),
  nps: (v) => String(Math.round(v)),
};

function project(L: Record<string, number>, H: Hist, q: number): Record<K, number> {
  const last = (k: K) => H[k][H[k].length - 1];
  const shock = ({ 1: -0.06, 2: 0.04, 3: 0, 4: -0.03 } as Record<number, number>)[q] ?? 0;
  const out = last("out") * (1 + shock + L.shift * 0.018 + L.maint * 0.002 + L.out * 0.006 - Math.max(0, L.price) * 0.004);
  const cost = last("cost") * (1 + (q === 3 ? 0.05 : 0) + L.shift * 0.006 + L.maint * 0.0003 + L.train * 0.0004 + L.out * 0.004);
  const mor = Math.max(20, Math.min(95, last("mor") - L.shift * 1.6 + L.train * 0.9 + L.maint * 0.15 - (q === 4 ? 4 : 0)));
  const nps = Math.max(20, Math.min(95, last("nps") + (out - last("out")) / 60 - L.price * 1.4 + L.maint * 0.2 + (q === 2 && L.shift >= 2 ? 6 : 0)));
  return { out, cost, mor, nps };
}

export function SimPlayer() {
  const practice = useSearchParams().get("practice") === "1";
  const router = useRouter();
  const { toast, completeTool } = useApp();
  const t = tool("sim")!;
  const secs = useToolTimer("sim", 2140, !practice);
  const [q, setQ] = useState(1);
  const [lev, setLev] = useState<Record<string, number>>(() => Object.fromEntries(SIM.levers.map((l) => [l.id, l.v])));
  const [hist, setHist] = useState<Hist>({ out: [4900, 5050, 5200], cost: [4460, 4410, 4380], mor: [60, 61, 62], nps: [61, 59, 58] });
  const [log, setLog] = useState<{ t: string; good: boolean }[]>([]);
  const P = useMemo(() => project(lev, hist, q), [lev, hist, q]);
  const budget = Math.min(100, Math.round(lev.maint * 1.8 + lev.shift * 7 + lev.train * 1.5 + lev.out * 1.2));
  const cur = practice ? 0 : q;

  const commit = () => {
    if (practice) {
      router.push("/portal/attempt/sim");
      toast("Practice done. The real simulation starts now.");
      return;
    }
    const nh = { ...hist } as Hist;
    (Object.keys(P) as K[]).forEach((k) => (nh[k] = [...hist[k], P[k]]));
    setHist(nh);
    setLog((l) => [{ t: `Q${q}: output ${fmt.out(P.out)} m³/wk · morale ${fmt.mor(P.mor)} · client ${fmt.nps(P.nps)}`, good: P.nps >= hist.nps[hist.nps.length - 1] }, ...l]);
    if (q >= 4) {
      completeTool("sim");
      router.push("/portal/assessments/sim/complete");
      return;
    }
    setQ(q + 1);
    toast(`Quarter ${q} locked in`);
  };

  return (
    <>
      <PlayerBar tool={t} progress={practice ? 0 : q - 1} of={4} label={practice ? "Practice round" : `Quarter ${q} of 4`} timer={<Timer secs={practice ? undefined : secs} total={2700} label={practice ? "Practice" : undefined} />} />
      <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-8">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {["Practice", "Q1", "Q2", "Q3", "Q4"].map((n, i) => (
            <span key={n} className={cn("flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11.5px]", i < cur ? "bg-zinc-100 text-zinc-500" : i === cur ? "bg-zinc-950 text-white" : "text-zinc-500 ring-1 ring-inset ring-zinc-200")}>
              {i < cur && <Lock className="size-3" />}
              {n}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 lg:grid-cols-4">
          {SIM.kpis.map((k) => {
            const id = k.id as K;
            const cv = hist[id][hist[id].length - 1];
            const pv = P[id];
            const d = ((pv - cv) / cv) * 100;
            const good = k.inv ? d < 0 : d > 0;
            return (
              <div key={k.id} className="bg-white p-4">
                <QuestionMeta>
                  {k.name} · {k.unit}
                </QuestionMeta>
                <div className="tabular mt-2 text-[26px] font-semibold tracking-tight">{fmt[id](cv)}</div>
                <div className={cn("tabular font-mono text-xs", Math.abs(d) < 0.3 ? "text-zinc-500" : good ? "text-emerald-700" : "text-red-600")}>
                  → {fmt[id](pv)} ({d > 0 ? "+" : ""}
                  {d.toFixed(1)}%)
                </div>
                <div className="mt-3">
                  <Sparkline values={[...hist[id], pv]} w={180} good={good} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-1 flex items-baseline">
              <h2 className="text-lg font-semibold tracking-tight">Decisions for {practice ? "the practice round" : `Quarter ${q}`}</h2>
              <span className="ml-auto text-[13px] text-zinc-500">Projections update live</span>
            </div>
            <div className="divide-y divide-zinc-100">
              {SIM.levers.map((l) => (
                <div key={l.id} className="grid grid-cols-[1fr_1.4fr_56px] items-center gap-5 py-4">
                  <div>
                    <div className="text-[14px] font-medium">{l.name}</div>
                    <div className="text-xs text-zinc-500">{l.unit}</div>
                  </div>
                  <input type="range" className="h-6" min={l.min} max={l.max} value={lev[l.id]} aria-label={l.name} onChange={(e) => setLev((s) => ({ ...s, [l.id]: +e.target.value }))} />
                  <span className="tabular text-right font-mono text-[15px] font-medium">
                    {l.id === "price" && lev[l.id] > 0 ? "+" : ""}
                    {lev[l.id]}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-zinc-100 pt-5">
              <div className="w-48">
                <div className="mb-1.5 flex text-[12.5px]">
                  <span className="text-zinc-500">Budget used</span>
                  <span className="tabular ml-auto font-mono">{budget}%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-zinc-100">
                  <div className={cn("h-full rounded-full", budget > 85 ? "bg-amber-500" : "bg-accent")} style={{ width: `${budget}%` }} />
                </div>
              </div>
              <Button variant="primary" size="lg" className="ml-auto" onClick={commit}>
                {practice ? "Finish practice" : `Lock in Q${q}`}
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="rounded-xl bg-zinc-950 p-5 text-white">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-amber-300">
                <Zap className="size-3.5" /> This quarter
              </div>
              <p className="mt-3 text-[16px] leading-relaxed">{SIM.events[practice ? 0 : q - 1]}</p>
            </div>
            <div>
              <h3 className="mb-3 font-semibold">Results so far</h3>
              {log.length === 0 && <p className="text-[13.5px] text-zinc-500">Quarter results appear here once you lock them in.</p>}
              <ol className="flex flex-col gap-3">
                {log.map((e, i) => (
                  <li key={i} className="flex gap-2.5 text-[13.5px] leading-relaxed">
                    {e.good ? <TrendingUp className="mt-0.5 size-4 shrink-0 text-emerald-600" /> : <TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber-600" />}
                    {e.t}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
