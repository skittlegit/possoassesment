"use client";

import { ArrowUp, Check, Info, MessageSquare, Mic, MicOff, RotateCcw, Sparkles, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AI_FOLLOW, AIBEI, AIRP, RP_FOLLOW, tool, type ChatMsg } from "@/lib/data";
import { mmss, PlayerBar, useElapsed } from "./player";
import { useApp } from "./providers";
import { Button, Callout, cn, Modal, Segmented, Textarea } from "./ui";

function Elapsed({ start }: { start: number }) {
  const secs = useElapsed(start);
  return <span className="tabular rounded-full bg-zinc-100 px-3 py-1.5 font-mono text-[13px] font-medium">{mmss(secs)}</span>;
}

const TOPICS = ["Leading change", "Delivering under pressure", "Developing others", "Working with stakeholders"];

export function AiChat({ kind }: { kind: "aibei" | "airp" }) {
  const rp = kind === "airp";
  const t = tool(kind)!;
  const router = useRouter();
  const { completeTool } = useApp();
  const [mode, setMode] = useState<"chat" | "voice">(rp ? "voice" : "chat");
  const [msgs, setMsgs] = useState<ChatMsg[]>(rp ? AIRP : AIBEI);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [end, setEnd] = useState(false);
  const [restart, setRestart] = useState(false);
  const [muted, setMuted] = useState(false);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [noting, setNoting] = useState<number | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [attempt, setAttempt] = useState(1);
  const followIdx = useRef(0);
  const run = useRef(0);
  const scroller = useRef<HTMLDivElement>(null);
  const agent = rp ? "Suresh Menon" : "Sia";

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const send = (forced?: string) => {
    const txt = forced ?? draft.trim();
    if (!txt) return;
    setMsgs((m) => [...m, { who: "me", t: txt }]);
    setDraft("");
    setTyping(true);
    const fol = rp ? RP_FOLLOW : AI_FOLLOW;
    const reply = fol[followIdx.current++ % fol.length];
    const started = run.current;
    setTimeout(() => {
      // A reply that was on its way when the participant restarted belongs to the old attempt.
      if (started !== run.current) return;
      setTyping(false);
      setMsgs((m) => [...m, { who: "ai", t: reply }]);
    }, 1300);
  };

  const mine = msgs.filter((m) => m.who === "me").slice(-3);
  const lastAi = [...msgs].reverse().find((m) => m.who === "ai");

  return (
    <>
      <PlayerBar
        tool={t}
        progress={rp ? attempt : 1.5}
        of={rp ? 2 : 4}
        label={rp ? `Attempt ${attempt} of 2` : "Topic 2 of 4"}
        recording
        timer={<Elapsed key={attempt} start={rp ? (attempt === 1 ? 252 : 0) : 760} />}
        extra={
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { value: "chat", label: <><MessageSquare className="size-3.5" /> Text</> },
              { value: "voice", label: <><Mic className="size-3.5" /> Voice</> },
            ]}
          />
        }
      />
      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_280px]">
        <div className="flex min-h-[520px] min-w-0 flex-col lg:h-[calc(100vh-140px)]">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-accent text-white">{rp ? <UserRound className="size-[18px]" /> : <Sparkles className="size-[18px]" />}</span>
            <div>
              <div className="flex items-center gap-2 font-semibold">
                {agent}
                <span className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-white">AI</span>
              </div>
              <div className="text-[12.5px] text-zinc-500">{rp ? "Head of Procurement, Skyline Builders · played by an AI" : "AI interviewer · follow-ups adapt to your answers"}</div>
            </div>
          </div>

          {mode === "voice" ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-7 rounded-2xl border border-zinc-200 bg-gradient-to-b from-white to-zinc-50 p-5 text-center sm:p-8">
              <div className="relative grid size-40 place-items-center">
                <span className="absolute inset-0 rounded-full bg-accent-soft" style={{ animation: "pulse-dot 2.4s infinite" }} />
                <span className="absolute inset-5 rounded-full bg-accent/20" />
                <span className="relative size-20 rounded-full bg-accent" />
              </div>
              <div className="flex h-8 items-center gap-[3px]">
                {Array.from({ length: 28 }, (_, i) => (
                  <i key={i} className="w-[3px] rounded-full bg-zinc-900" style={{ height: Math.round(6 + Math.abs(Math.sin(i * 1.7)) * 24), animation: `wave 1s ease-in-out ${(i % 7) * 90}ms infinite` }} />
                ))}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">{typing ? `${agent} is speaking` : muted ? "Microphone off" : "Listening"}</div>
              {lastAi && <p className="max-w-lg text-[17px] leading-relaxed text-zinc-800">&ldquo;{lastAi.t}&rdquo;</p>}
              <div className="flex flex-wrap justify-center gap-2">
                <Button size="lg" variant={muted ? "danger" : "secondary"} icon={muted ? Mic : MicOff} onClick={() => setMuted(!muted)}>
                  {muted ? "Unmute" : "Mute"}
                </Button>
                <Button size="lg" variant="primary" icon={Check} onClick={() => send("(Spoken answer, transcribed)")}>
                  I&apos;ve finished my answer
                </Button>
              </div>
              <p className="text-xs text-zinc-500">Live captions on. Your audio is transcribed as you speak.</p>
            </div>
          ) : (
            <>
              <div ref={scroller} role="log" aria-label="Conversation" className="flex flex-1 flex-col gap-4 overflow-auto pb-4 pr-1">
                {msgs.map((m, i) =>
                  m.who === "ai" ? (
                    <div key={i} className="max-w-[85%] text-[15px] leading-relaxed text-zinc-800">
                      {m.t}
                    </div>
                  ) : (
                    <div key={i} className="max-w-[78%] self-end rounded-2xl rounded-br-md bg-zinc-100 px-4 py-2.5 text-[14.5px] leading-relaxed text-zinc-900">
                      {m.t}
                    </div>
                  ),
                )}
                {typing && (
                  <div className="flex gap-1 py-2">
                    {[0, 1, 2].map((i) => (
                      <i key={i} className="size-1.5 rounded-full bg-zinc-400" style={{ animation: `pulse-dot 1.2s ${i * 200}ms infinite` }} />
                    ))}
                  </div>
                )}
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-2 shadow-[0_4px_16px_rgba(0,0,0,0.04)] focus-within:border-accent focus-within:ring-3 focus-within:ring-accent-ring">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  rows={2}
                  placeholder="Type your answer…"
                  aria-label="Your answer"
                  className="w-full resize-none bg-transparent px-2 py-1 text-[14.5px] outline-none placeholder:text-zinc-400"
                />
                <div className="flex items-center">
                  <span className="px-2 text-xs text-zinc-500">Enter to send · Shift+Enter for a new line</span>
                  <button onClick={() => send()} disabled={!draft.trim()} className="ml-auto grid size-8 place-items-center rounded-full bg-primary text-white transition disabled:opacity-30" aria-label="Send">
                    <ArrowUp className="size-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <aside className="flex flex-col gap-6 lg:pt-14">
          {rp ? (
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Your brief</div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-600">Skyline Builders is a top-5 client. Three deliveries this month were 60–120 minutes late after a mixer breakdown.</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-600">
                <b className="text-zinc-900">Goal:</b> keep the account and agree a practical recovery plan, without promising what you can&apos;t deliver.
              </p>
            </div>
          ) : (
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Topics</div>
              <ol className="mt-3 flex flex-col gap-2.5 text-[13.5px]">
                {TOPICS.map((x, i) => (
                  <li key={x} className={cn("flex items-center gap-2.5", i === 1 ? "font-medium text-zinc-950" : i === 0 ? "text-zinc-500 line-through" : "text-zinc-500")}>
                    <span className={cn("grid size-5 place-items-center rounded-full text-[11px]", i === 0 ? "bg-zinc-900 text-white" : i === 1 ? "bg-accent text-white" : "border border-zinc-300")}>{i === 0 ? <Check className="size-3" strokeWidth={3} /> : null}</span>
                    {x}
                  </li>
                ))}
              </ol>
            </div>
          )}
          <Callout icon={Info}>{rp ? "Only your final attempt is scored. A trained assessor reviews the AI's assessment." : "Sia may ask “what did you do?” a few times. It wants your part in the story. An assessor reviews every AI score."}</Callout>
          <div className="flex flex-col gap-2">
            {rp &&
              (attempt === 1 ? (
                <Button block icon={RotateCcw} onClick={() => setRestart(true)}>
                  Restart (1 attempt left)
                </Button>
              ) : (
                <p className="text-center text-xs text-zinc-500">This is your final attempt.</p>
              ))}
            <Button variant="primary" block onClick={() => setEnd(true)}>
              {rp ? "End conversation" : "End interview"}
            </Button>
          </div>
        </aside>
      </div>

      <Modal
        open={end}
        onClose={() => setEnd(false)}
        title={rp ? "End the conversation?" : "Review before you submit"}
        description={rp ? "You can't continue this attempt after you end it." : "Here is what you said. You can add a short clarification to any answer."}
        width={580}
        footer={
          <>
            <Button onClick={() => setEnd(false)}>Keep going</Button>
            <Button
              variant="primary"
              onClick={() => {
                completeTool(kind);
                router.push(`/portal/assessments/${kind}/complete`);
              }}
            >
              Submit
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-2.5">
          {mine.map((m, i) => (
            <div key={i} className="rounded-lg border border-zinc-200 p-3.5">
              <div className="mb-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">Answer {i + 1}</div>
              <p className="text-[13.5px] leading-relaxed">{m.t}</p>
              {notes[i] && noting !== i && <p className="mt-2 border-l-2 border-accent pl-2.5 text-[13px] text-zinc-600">{notes[i]}</p>}
              {!rp &&
                (noting === i ? (
                  <div className="mt-2 flex flex-col gap-2">
                    <Textarea rows={2} autoFocus value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} placeholder="Add anything you wish you'd said. Assessors see it alongside your answer." />
                    <div className="flex gap-2">
                      <Button
                        size="xs"
                        variant="primary"
                        onClick={() => {
                          setNotes((x) => ({ ...x, [i]: noteDraft.trim() }));
                          setNoting(null);
                        }}
                      >
                        Save
                      </Button>
                      <Button size="xs" variant="ghost" onClick={() => setNoting(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setNoteDraft(notes[i] ?? "");
                      setNoting(i);
                    }}
                    className="mt-2 text-xs font-medium text-accent hover:underline">
                    {notes[i] ? "Edit clarification" : "+ Add a clarification"}
                  </button>
                ))}
            </div>
          ))}
        </div>
      </Modal>
      <Modal
        open={restart}
        onClose={() => setRestart(false)}
        title="Restart this attempt?"
        description="This uses your second and final attempt. Only your final attempt is scored."
        width={440}
        footer={
          <>
            <Button onClick={() => setRestart(false)}>Cancel</Button>
            <Button
              variant="primary"
              onClick={() => {
                setMsgs(AIRP.slice(0, 1));
                setDraft("");
                setTyping(false);
                followIdx.current = 0;
                run.current++;
                setAttempt(2);
                setRestart(false);
              }}
            >
              Restart
            </Button>
          </>
        }
      >
        <p className="text-[13.5px] text-zinc-600">You&apos;ll start a fresh conversation with Suresh.</p>
      </Modal>
    </>
  );
}
