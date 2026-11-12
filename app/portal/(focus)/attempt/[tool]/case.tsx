"use client";

import { ArrowLeft, ArrowRight, Bold, Heading, Italic, List, ListOrdered, Paperclip, Trash2, Undo2, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BarChart } from "@/components/charts";
import { OptionButton, PlayerBar, QNav, QuestionMeta, SubmitDialog, Timer, useToolTimer } from "@/components/player";
import { useApp } from "@/components/providers";
import { Button, cn, IconButton, Segmented } from "@/components/ui";
import { CASE, tool } from "@/lib/data";

type DocTab = "overview" | "business" | "role" | "exhibits";

const MEMO = `<h3>Recommendation: recovering RMX output after the mixer breakdown</h3><p><b>Situation.</b> Losing one mixer at Kolkata RMX-1 cuts our weekly capacity by about 30%, putting the 1,000 m³ committed to Kolkata Metro and Skyline Builders at risk.</p><p><b>Priorities for the next 7 days</b></p><ul><li>Shift Metro volume to Howrah RMX-2, which has 26% spare capacity, and add a night shift there.</li><li>Outsource up to 10% of Skyline's volume to a vetted partner plant, with our QA engineer on site.</li><li>Agree a 36-hour repair plan with maintenance; pre-order the gearbox part today.</li></ul><p><b>Protecting the relationship.</b> I will call both clients' site heads today with a revised pour schedule rather than wait for them to find out.</p>`;

export function CasePlayer() {
  const t = tool("case")!;
  const secs = useToolTimer("case", 2851);
  const { toast } = useApp();
  const [tab, setTab] = useState<DocTab>("overview");
  const [part, setPart] = useState<"A" | "B">("A");
  const [files, setFiles] = useState<[string, string][]>([["recovery_plan_capacity.xlsx", "48 KB · 10:42"]]);
  const fileInput = useRef<HTMLInputElement>(null);
  const [cur, setCur] = useState(0);
  const [ans, setAns] = useState<Record<number, number>>({});
  const [words, setWords] = useState(0);
  const [submit, setSubmit] = useState(false);
  const memo = useRef<HTMLDivElement>(null);
  const done = Object.keys(ans).length;
  const it = CASE.items[cur];

  const countWords = () => setWords((memo.current?.innerText.trim().match(/\S+/g) ?? []).length);
  useEffect(() => {
    if (part === "B" && memo.current && !memo.current.innerHTML) {
      memo.current.innerHTML = MEMO;
      countWords();
    }
  }, [part]);
  const exec = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    memo.current?.focus();
  };

  return (
    <>
      <PlayerBar tool={t} progress={done + (part === "B" ? 1 : 0)} of={7} label={`Part ${part} · ${done}/6 answered`} timer={<Timer secs={secs} total={3600} />} proctored />
      <div className="grid flex-1 lg:h-[calc(100vh-58px)] lg:grid-cols-2">
        <div className="flex min-h-0 flex-col border-zinc-100 bg-zinc-50/70 lg:border-r">
          <div className="flex items-center gap-1 border-b border-zinc-100 px-5 py-2">
            <QuestionMeta>Case pack</QuestionMeta>
            <div className="ml-auto">
              <Segmented
                value={tab}
                onChange={setTab}
                options={[
                  { value: "overview", label: "Company" },
                  { value: "business", label: "Business" },
                  { value: "role", label: "Your role" },
                  { value: "exhibits", label: "Exhibits" },
                ]}
              />
            </div>
          </div>
          <article className="min-h-0 flex-1 overflow-auto px-8 py-8 text-[15px] leading-[1.8] text-zinc-700 [&_h2]:mb-3 [&_h2]:text-[22px] [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-zinc-950 [&_h4]:mb-1.5 [&_h4]:mt-6 [&_h4]:font-semibold [&_h4]:text-zinc-950 [&_p]:mb-3">
            {tab === "overview" && (
              <>
                <h2>{CASE.org}</h2>
                <p>{CASE.intro}</p>
                <p>{CASE.people}</p>
                <div className="my-6 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200">
                  {[
                    ["27 MMTPA", "capacity"],
                    ["6th", "largest in India"],
                    ["4,500", "employees"],
                  ].map(([v, l]) => (
                    <div key={l} className="bg-white px-4 py-3">
                      <div className="text-lg font-semibold text-zinc-950">{v}</div>
                      <div className="text-xs text-zinc-500">{l}</div>
                    </div>
                  ))}
                </div>
                <h4>Core values</h4>
                <ol className="list-decimal space-y-1.5 pl-5">
                  {CASE.values.map(([k, v]) => (
                    <li key={k}>
                      <b className="text-zinc-950">{k}.</b> {v}
                    </li>
                  ))}
                </ol>
              </>
            )}
            {tab === "business" && (
              <>
                <h2>Business and portfolio</h2>
                <p>{CASE.scale}</p>
                <p>{CASE.history}</p>
                <h4>Portfolio</h4>
                <ul className="list-disc space-y-1.5 pl-5">
                  {CASE.portfolio.map(([k, v]) => (
                    <li key={k}>
                      <b className="text-zinc-950">{k}.</b> {v}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {tab === "role" && (
              <>
                <h2>Your role</h2>
                <p>{CASE.role}</p>
                <h4>Your plants</h4>
                <table className="w-full text-[14px]">
                  <thead className="text-left font-mono text-[11px] uppercase tracking-wide text-zinc-500">
                    <tr className="border-b border-zinc-200">
                      <th className="py-2 font-medium">Plant</th>
                      <th className="py-2 text-right font-medium">Mixers</th>
                      <th className="py-2 text-right font-medium">m³ / week</th>
                      <th className="py-2 text-right font-medium">Utilisation</th>
                    </tr>
                  </thead>
                  <tbody className="tabular">
                    <tr className="border-b border-zinc-100">
                      <td className="py-2">Kolkata RMX-1</td>
                      <td className="text-right">4</td>
                      <td className="text-right">3,200</td>
                      <td className="text-right">86%</td>
                    </tr>
                    <tr>
                      <td className="py-2">Howrah RMX-2</td>
                      <td className="text-right">3</td>
                      <td className="text-right">2,400</td>
                      <td className="text-right">74%</td>
                    </tr>
                  </tbody>
                </table>
                <h4>Key clients this quarter</h4>
                <ul className="list-disc pl-5">
                  <li>Kolkata Metro Rail, Line 4: 600 m³ committed</li>
                  <li>Skyline Builders, Tower B: 400 m³ committed</li>
                </ul>
              </>
            )}
            {tab === "exhibits" && (
              <>
                <h2>Exhibit A · Weekly output (m³)</h2>
                <BarChart
                  data={[
                    ["W1", 5100],
                    ["W2", 5250],
                    ["W3", 4980],
                    ["W4", 5320],
                    ["W5", 3720],
                    ["W6", 5010],
                  ]}
                  highlight={4}
                />
                <p className="text-[13px] text-zinc-500">W5 is the week of the mixer breakdown.</p>
                <h2 className="mt-8">Exhibit B · Downtime causes</h2>
                <table className="w-full text-[14px]">
                  <tbody className="tabular">
                    {[
                      ["Mechanical failure", "46%"],
                      ["Raw material delays", "22%"],
                      ["Power outages", "18%"],
                      ["Planned maintenance", "14%"],
                    ].map(([k, v]) => (
                      <tr key={k} className="border-b border-zinc-100 last:border-0">
                        <td className="py-2">{k}</td>
                        <td className="py-2 text-right font-semibold text-zinc-950">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </article>
        </div>

        <div className="flex min-h-0 flex-col">
          <div className="flex items-center gap-3 border-b border-zinc-100 px-6 py-2">
            <Segmented
              value={part}
              onChange={setPart}
              options={[
                { value: "A", label: "Part A · Scenarios" },
                { value: "B", label: "Part B · Memo" },
              ]}
            />
            {part === "A" && (
              <div className="ml-auto">
                <QNav count={6} current={cur} answered={(i) => ans[i] != null} onPick={setCur} />
              </div>
            )}
          </div>
          <div className="min-h-0 flex-1 overflow-auto px-6 py-8 pb-24 sm:px-10">
            {part === "A" ? (
              <div className="mx-auto max-w-2xl">
                <QuestionMeta>
                  {it.s} · {cur + 1} of 6
                </QuestionMeta>
                <p className="mt-4 text-[17px] leading-[1.65] text-zinc-800">{it.h}</p>
                <h2 className="mt-6 text-[19px] font-semibold tracking-tight">{it.q}</h2>
                <div className="mt-5 flex flex-col gap-2">
                  {it.o.map((o, i) => (
                    <OptionButton key={i} k={"ABCDE"[i]} on={ans[cur] === i} onClick={() => setAns((s) => ({ ...s, [cur]: i }))}>
                      {o}
                    </OptionButton>
                  ))}
                </div>
                <div className="mt-8 flex">
                  <Button icon={ArrowLeft} disabled={cur === 0} onClick={() => setCur(cur - 1)}>
                    Previous
                  </Button>
                  {cur < 5 ? (
                    <Button variant="primary" className="ml-auto" iconRight={ArrowRight} onClick={() => setCur(cur + 1)}>
                      Next
                    </Button>
                  ) : (
                    <Button variant="primary" className="ml-auto" iconRight={ArrowRight} onClick={() => setPart("B")}>
                      Continue to Part B
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-2xl">
                <QuestionMeta>Part B · Recommendation memo</QuestionMeta>
                <p className="mt-4 text-[15px] leading-relaxed text-zinc-700">{CASE.memo}</p>
                <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 focus-within:border-accent focus-within:ring-3 focus-within:ring-accent-ring">
                  <div className="flex items-center gap-0.5 border-b border-zinc-100 px-2 py-1">
                    <IconButton icon={Heading} label="Heading" onClick={() => exec("formatBlock", "h3")} />
                    <IconButton icon={Bold} label="Bold" onClick={() => exec("bold")} />
                    <IconButton icon={Italic} label="Italic" onClick={() => exec("italic")} />
                    <span className="mx-1 h-4 w-px bg-zinc-200" />
                    <IconButton icon={List} label="Bullets" onClick={() => exec("insertUnorderedList")} />
                    <IconButton icon={ListOrdered} label="Numbers" onClick={() => exec("insertOrderedList")} />
                    <span className="mx-1 h-4 w-px bg-zinc-200" />
                    <IconButton icon={Undo2} label="Undo" onClick={() => exec("undo")} />
                    <span className={cn("tabular ml-auto px-2 font-mono text-xs", words >= 300 && words <= 500 ? "text-emerald-700" : "text-zinc-500")}>{words} / 300–500 words</span>
                  </div>
                  <div
                    ref={memo}
                    role="textbox"
                    aria-multiline="true"
                    aria-label="Recommendation memo"
                    contentEditable
                    suppressContentEditableWarning
                    onInput={countWords}
                    className="min-h-80 px-5 py-4 text-[15px] leading-[1.75] outline-none [&_h3]:mb-2 [&_h3]:text-[16px] [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2.5 [&_ul]:mb-2.5 [&_ul]:list-disc [&_ul]:pl-5"
                  />
                </div>
                <div className="mt-6 flex flex-col gap-2">
                  {files.map(([n, meta]) => (
                    <div key={n} className="flex items-center gap-3 rounded-lg border border-zinc-200 px-3.5 py-2.5">
                      <Paperclip className="size-4 text-zinc-400" />
                      <div className="flex-1">
                        <div className="text-[13.5px] font-medium">{n}</div>
                        <div className="font-mono text-[11px] text-zinc-500">{meta}</div>
                      </div>
                      <IconButton
                        icon={Trash2}
                        label="Remove"
                        onClick={() => {
                          setFiles((f) => f.filter(([x]) => x !== n));
                          toast("File removed");
                        }}
                      />
                    </div>
                  ))}
                </div>
                <input
                  ref={fileInput}
                  type="file"
                  accept=".pdf,.xlsx,.docx"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    if (!f) return;
                    if (f.size > 10 * 1024 * 1024) return toast(`${f.name} is over 10 MB. Choose a smaller file.`);
                    // Uploading a file with the same name replaces the earlier copy.
                    setFiles((x) => [...x.filter(([n]) => n !== f.name), [f.name, `${Math.max(1, Math.round(f.size / 1024))} KB · just now`]]);
                  }}
                />
                <button type="button" onClick={() => fileInput.current?.click()} className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-300 py-3.5 text-[13px] text-zinc-500 hover:border-zinc-400">
                  <Upload className="size-4" /> Add a supporting file (PDF, XLSX, DOCX · 10 MB)
                </button>
                <div className="mt-8 flex">
                  <Button icon={ArrowLeft} onClick={() => setPart("A")}>
                    Part A
                  </Button>
                  <Button variant="primary" className="ml-auto" onClick={() => setSubmit(true)}>
                    Review & submit
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <SubmitDialog open={submit} onClose={() => setSubmit(false)} id="case" unanswered={6 - done} noun="Part A questions" />
    </>
  );
}
