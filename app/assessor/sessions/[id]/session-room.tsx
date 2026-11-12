"use client";

import { Captions, Check, Mic, MicOff, MonitorUp, PhoneOff, Play, Video, VideoOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { mmss, useElapsed } from "@/components/player";
import { useApp } from "@/components/providers";
import { RubricBlock } from "@/components/rubric";
import { Avatar, Badge, Button, cn, Modal, PageHeader, Panel, Tabs, Textarea } from "@/components/ui";
import { COMPETENCIES, SESSIONS, type CompetencyId } from "@/lib/data";

type Guide = [string, string, string[], boolean][];
type Kit = { guideLabel: string; guide: Guide; notes: [string, string, string][]; comps: CompetencyId[]; transcript: string };

/* What the assessor works from depends on the kind of session. Competencies follow the weights matrix. */
const BEI: Kit = {
  guideLabel: "Interview guide",
  guide: [
    ["Leading People", "Tell me about a time you had to deal with someone in your team who was not performing.", ["What did you say to them?", "How did they react?", "What happened afterwards?"], true],
    ["Drive for Results", "Describe a target you were at risk of missing. What did you do?", ["What obstacles did you face?", "What was your personal contribution?"], false],
    ["Strategic Thinking", "Tell me about a time you changed a process because of where the business was heading.", ["How did you spot the need?", "Who did you involve?"], false],
    ["Adaptability & Change", "Describe a time a plan changed at the last minute.", ["How did you feel?", "What did you do first?"], false],
  ],
  notes: [
    ["03:10", "LP", "Situation: supervisor with rework up, missed briefings. Recent (Jun 2026)."],
    ["06:45", "LP", "Held private conversation, used data, asked open question about what changed."],
    ["11:20", "LP", "Agreed flexible shift for 4 weeks + weekly check-in. Rework back to baseline in 6 weeks."],
    ["15:02", "DR", "Moved to results example: monthly dispatch target during monsoon."],
  ],
  comps: ["LP", "DR", "ST", "AC"],
  transcript: "…so I sat down with him after the shift and showed him the rework numbers. I asked what had changed at home, and he told me his father had been unwell…",
};

const ROLE_PLAY: Kit = {
  guideLabel: "Observation guide",
  guide: [
    ["Leading People", "Does the participant explore what is behind the dip before giving direction?", ["Asks open questions and listens", "States the standard expected clearly", "Agrees specific actions and a follow-up"], true],
    ["Stakeholder Management", "How does the participant handle Ravi's pushback and keep the relationship intact?", ["Acknowledges his 8 years and his view", "Shares the data without blaming", "Stays firm on safety briefings"], false],
  ],
  notes: [
    ["01:40", "LP", "Opens with appreciation for his experience, then states the purpose of the meeting."],
    ["05:15", "LP", "Shares rework data (+18%). Asks what has changed for him; listens without interrupting."],
    ["09:30", "SM", "Ravi pushes back on the briefings. Holds the line on safety, offers to adjust his shift."],
  ],
  comps: ["LP", "SM"],
  transcript: "…Ravi, before we get to the numbers I want to understand what's changed for you over the last two months. You've run this shift well for eight years…",
};

function Tile({ initials, name, muted, speaking, tall }: { initials: string; name: string; muted?: boolean; speaking?: boolean; tall?: boolean }) {
  return (
    <div className={cn("relative grid place-items-center rounded-lg bg-zinc-900", tall && "row-span-2", speaking && "ring-2 ring-violet-400")}>
      <Avatar initials={initials} size={tall ? "xl" : "lg"} className="from-zinc-700 to-zinc-800 text-zinc-100 ring-white/10" />
      <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 text-[11.5px] text-white">
        {muted ? <MicOff className="size-3" /> : <Mic className="size-3" />} {name}
      </span>
    </div>
  );
}

const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((x) => x[0])
    .join("");

export function SessionRoom({ id }: { id: string }) {
  const s = SESSIONS.find((x) => x.id === id)!;
  const router = useRouter();
  const { toast } = useApp();
  const kit = s.tool.startsWith("Role Play") ? ROLE_PLAY : BEI;
  // "live" is the session in progress; anything else that isn't finished hasn't started yet.
  const [phase, setPhase] = useState<"waiting" | "live" | "done">(s.state === "done" ? "done" : s.state === "live" ? "live" : "waiting");
  const secs = useElapsed(s.state === "live" ? 1122 : 0, phase === "live");
  const waiting = phase === "waiting";
  const done = phase === "done";
  const [tab, setTab] = useState<"guide" | "notes" | "score">(done ? "score" : "guide");
  const [end, setEnd] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [captions, setCaptions] = useState(false);
  // Only a session that has run has notes and scores to show.
  const [sc, setSc] = useState<Record<string, number | null>>(() => Object.fromEntries(kit.comps.map((c, i) => [c, !waiting && i === 0 ? 4 : null])));
  const ini = initialsOf(s.p);
  // The second staff member, if any: "You + Rahul Khanna" or "You + Arjun Menon (role-player)".
  const partner = s.with.split(" + ")[1]?.replace(/\s*\(.*\)$/, "");
  const scored = kit.comps.filter((c) => sc[c] != null).length;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Sessions", href: "/assessor/sessions" }, { label: `${s.p} · ${s.tool}` }]}
        title={`${s.tool} · ${s.p}`}
        meta={
          <>
            {done ? <Badge tone="ok">Completed</Badge> : waiting ? <Badge tone={s.state === "warn" ? "warn" : "info"} dot>{s.st}</Badge> : <Badge tone="bad" dot>Recording</Badge>}
            <span>
              {s.day}, {s.t} IST
            </span>
            <span>{s.with}</span>
            <span className="font-mono text-xs">{s.pid}</span>
          </>
        }
      />
      <Panel className="grid overflow-hidden lg:h-[calc(100vh-250px)] lg:min-h-[580px] lg:grid-cols-[minmax(0,1.3fr)_minmax(360px,1fr)]">
        <div className="flex min-h-0 flex-col bg-zinc-950 p-3">
          <div className="mb-3 flex items-center gap-3 px-1 text-white">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-400">{done ? "Recording · 52:10" : waiting ? "Not started" : "Live"}</span>
            <span className="tabular ml-auto rounded bg-white/10 px-2 py-0.5 font-mono text-[12.5px]">{done ? "52:10" : waiting ? "00:00" : mmss(secs)}</span>
          </div>
          <div className="grid min-h-72 flex-1 grid-cols-[2fr_1fr] grid-rows-2 gap-2">
            <Tile initials={ini} name={waiting ? `${s.p} · not joined` : s.p} speaking={!waiting} muted={waiting} tall />
            <Tile initials="MI" name={sharing ? "You · sharing screen" : "You"} muted={!micOn} tall={!partner} />
            {partner && <Tile initials={initialsOf(partner)} name={partner} muted />}
          </div>
          {waiting && (
            <div className="flex justify-center py-3">
              <Button
                variant="secondary"
                icon={Play}
                onClick={() => {
                  setPhase("live");
                  toast("Session started. Recording is on.");
                }}
              >
                Start session
              </Button>
            </div>
          )}
          {phase === "live" && (
            <div className="flex justify-center gap-2 py-3">
              {(
                [
                  ["mic", micOn ? Mic : MicOff, micOn ? "Mute" : "Unmute", !micOn],
                  ["cam", camOn ? Video : VideoOff, camOn ? "Turn camera off" : "Turn camera on", !camOn],
                  ["share", MonitorUp, sharing ? "Stop sharing" : "Share screen", sharing],
                  ["cc", Captions, captions ? "Hide captions" : "Show captions", captions],
                ] as const
              ).map(([k, Icon, l, on]) => (
                <button
                  key={k}
                  title={l}
                  aria-label={l}
                  aria-pressed={on}
                  onClick={() => {
                    if (k === "mic") setMicOn((v) => !v);
                    if (k === "cam") setCamOn((v) => !v);
                    if (k === "share") setSharing((v) => !v);
                    if (k === "cc") setCaptions((v) => !v);
                  }}
                  className={cn("grid size-10 place-items-center rounded-full text-white", on ? (k === "mic" || k === "cam" ? "bg-red-600 hover:bg-red-500" : "bg-white text-zinc-950 hover:bg-zinc-200") : "bg-white/10 hover:bg-white/20")}
                >
                  <Icon className="size-4" />
                </button>
              ))}
              <button title="End session" aria-label="End session" onClick={() => setEnd(true)} className="grid h-10 w-14 place-items-center rounded-full bg-red-600 text-white hover:bg-red-500">
                <PhoneOff className="size-4" />
              </button>
            </div>
          )}
          <div className="mt-auto rounded-md bg-white/5 px-3 py-2.5 text-[13px] leading-relaxed text-zinc-300">
            <span className="font-mono text-[11px] uppercase tracking-wider text-violet-300">Transcript · </span>
            {waiting ? "The live transcript appears here once the session starts." : kit.transcript}
          </div>
        </div>

        <div className="flex min-h-0 flex-col">
          <div className="px-4 pt-2">
            <Tabs
              className="mb-0"
              value={tab}
              onChange={setTab}
              options={[
                { value: "guide", label: kit.guideLabel },
                { value: "notes", label: "Notes" },
                { value: "score", label: "Score" },
              ]}
            />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto bg-zinc-50/60 p-4">
            {tab === "guide" &&
              kit.guide.map(([c, q, probes, asked], i) => (
                <Panel key={c} className="p-4">
                  <div className="flex items-center gap-2">
                    {asked && !waiting ? (
                      <Badge tone="ok">
                        <Check className="size-3" /> Covered
                      </Badge>
                    ) : (
                      <span className="font-mono text-[11px] text-zinc-500">Q{i + 1}</span>
                    )}
                    <h4 className="text-[13.5px] font-semibold">{c}</h4>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed">{q}</p>
                  <ul className="mt-2 flex flex-col gap-1 text-[13px] text-zinc-500">
                    {probes.map((p) => (
                      <li key={p}>— {p}</li>
                    ))}
                  </ul>
                </Panel>
              ))}
            {tab === "notes" && (
              <>
                {waiting ? (
                  <p className="px-1 text-[13px] text-zinc-500">Notes you take during the session are stamped with the recording time.</p>
                ) : (
                  <Panel className="divide-y divide-zinc-100">
                    {kit.notes.map(([t, c, n]) => (
                      <div key={t} className="grid grid-cols-[48px_1fr] gap-3 px-4 py-2.5 text-[13.5px] leading-relaxed">
                        <span className="tabular pt-0.5 font-mono text-xs text-zinc-500">{t}</span>
                        <div>
                          <span className="mr-1.5 rounded bg-zinc-100 px-1 font-mono text-[11px] text-zinc-600">{c}</span>
                          {n}
                        </div>
                      </div>
                    ))}
                  </Panel>
                )}
                {!waiting && (
                  <>
                    <Textarea rows={3} aria-label="New note" placeholder="Type a note — it's stamped with the recording time" />
                    <div className="flex flex-wrap gap-1.5">
                      {COMPETENCIES.filter((c) => kit.comps.includes(c.id)).map((c) => (
                        <Button key={c.id} size="xs" title={c.name} onClick={() => toast(`Tagged ${c.name}`)}>
                          {c.id}
                        </Button>
                      ))}
                      <Button size="xs" variant="primary" className="ml-auto" onClick={() => toast(done ? "Note added" : `Note added at ${mmss(secs)}`)}>
                        Add note
                      </Button>
                    </div>
                  </>
                )}
              </>
            )}
            {tab === "score" &&
              (waiting ? (
                <p className="px-1 text-[13px] text-zinc-500">Scoring opens once the session has started.</p>
              ) : (
                <>
                  {kit.comps.map((c) => (
                    <RubricBlock key={c} cid={c} compact value={sc[c]} onChange={(v) => setSc((x) => ({ ...x, [c]: v }))} />
                  ))}
                  <Button variant="primary" disabled={scored < kit.comps.length} onClick={() => toast("Session scores submitted")}>
                    Submit scores
                  </Button>
                </>
              ))}
          </div>
        </div>
      </Panel>

      <Modal
        open={end}
        onClose={() => setEnd(false)}
        title="End the session?"
        description={`The recording and transcript attach to ${s.p}'s record. You can finish scoring afterwards.`}
        width={440}
        footer={
          <>
            <Button onClick={() => setEnd(false)}>Cancel</Button>
            <Button
              variant="primary"
              onClick={() => {
                router.push("/assessor/sessions");
                toast("Session ended. Recording saved.");
              }}
            >
              End session
            </Button>
          </>
        }
      >
        <p className="text-[13.5px] text-zinc-600">Participants are told when recording stops.</p>
      </Modal>
    </>
  );
}
