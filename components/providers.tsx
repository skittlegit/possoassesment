"use client";

import { CheckCircle2 } from "lucide-react";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { TOOLS, type ToolId, type ToolStatus } from "@/lib/data";
import { DEFAULT_WEIGHTS, type Weights } from "@/lib/scoring";

type ToolState = Record<ToolId, { status: ToolStatus; when: string }>;

type Store = {
  tools: ToolState;
  completeTool: (id: ToolId) => void;
  setTool: (id: ToolId, status: ToolStatus, when: string) => void;
  branding: boolean;
  setBranding: (v: boolean) => void;
  weights: Weights;
  setWeight: (tool: string, comp: string, v: number) => void;
  resetWeights: () => void;
  calibrated: boolean;
  setCalibrated: (v: boolean) => void;
  toast: (msg: string) => void;
};

const Ctx = createContext<Store | null>(null);

const initialTools = () => Object.fromEntries(TOOLS.map((t) => [t.id, { status: t.status, when: t.when }])) as ToolState;

export function AppProvider({ children }: { children: ReactNode }) {
  const [tools, setTools] = useState<ToolState>(initialTools);
  const [branding, setBranding] = useState(true);
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [calibrated, setCalibrated] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);
  const nextId = useRef(0);

  const toast = useCallback((msg: string) => {
    const id = ++nextId.current;
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const setTool = useCallback((id: ToolId, status: ToolStatus, when: string) => {
    setTools((t) => ({ ...t, [id]: { status, when } }));
  }, []);

  const completeTool = useCallback((id: ToolId) => {
    setTools((t) => {
      const next = { ...t, [id]: { status: "done" as const, when: "Completed 30 Sep" } };
      if (id === "case" && t.inbasket.status === "locked") next.inbasket = { status: "todo", when: "Available now" };
      return next;
    });
  }, []);

  const setWeight = useCallback((tool: string, comp: string, v: number) => {
    setWeights((w) => ({ ...w, [tool]: { ...w[tool], [comp]: v } }));
  }, []);

  const value = useMemo<Store>(
    () => ({
      tools,
      completeTool,
      setTool,
      branding,
      setBranding,
      weights,
      setWeight,
      resetWeights: () => setWeights(DEFAULT_WEIGHTS),
      calibrated,
      setCalibrated,
      toast,
    }),
    [tools, completeTool, setTool, branding, weights, setWeight, calibrated, toast],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[100] flex flex-col items-center gap-2 px-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-[13px] text-white shadow-[0_12px_32px_rgba(0,0,0,0.25)]"
            style={{ animation: "rise .18s ease-out" }}
          >
            <CheckCircle2 className="size-4 text-emerald-400" />
            {t.msg}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}
