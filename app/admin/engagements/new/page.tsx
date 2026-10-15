"use client";

import { Check, Download, FileSpreadsheet, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Badge, Button, cn, Field, Input, PageHeader, Panel, Select, SettingRow, SourceBadge, Textarea, ToggleSetting, ToolIcon, UploadButton } from "@/components/ui";
import { TOOLS } from "@/lib/data";
import { CLIENTS } from "@/lib/org";

const STEPS = [
  ["Details", "Client, name and framework"],
  ["Battery", "Tools and phases"],
  ["Participants", "Import the cohort"],
  ["Schedule & comms", "Window, reminders, invites"],
  ["Review", "Check and create"],
];

export default function NewEngagement() {
  const router = useRouter();
  const { toast } = useApp();
  const [step, setStep] = useState(0);
  const [file, setFile] = useState("sagar_wave2_nominees.csv");
  const [picked, setPicked] = useState<string[]>(TOOLS.filter((t) => t.id !== "f360").map((t) => t.id));

  return (
    <>
      <PageHeader crumbs={[{ label: "Engagements", href: "/admin/engagements" }, { label: "New engagement" }]} title="New engagement" description="Set up a client project in five steps. You can save a draft at any point." />
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[240px_1fr]">
        <ol className="flex flex-col gap-1 lg:sticky lg:top-36">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <button onClick={() => setStep(i)} className={cn("flex w-full gap-3 rounded-lg px-2.5 py-2.5 text-left transition", i === step ? "bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] ring-1 ring-zinc-200" : "hover:bg-zinc-100/60")}>
                <span className={cn("grid size-6 shrink-0 place-items-center rounded-full font-mono text-[11px] font-medium", i < step ? "bg-zinc-900 text-white" : i === step ? "bg-accent text-white" : "bg-zinc-100 text-zinc-500")}>
                  {i < step ? <Check className="size-3" strokeWidth={3} /> : i + 1}
                </span>
                <span>
                  <span className={cn("block text-[13.5px] font-medium", i > step && "text-zinc-500")}>{t}</span>
                  <span className="block text-xs text-zinc-500">{d}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="min-w-0">
          <Panel className="p-6">
            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Client">
                  <Select defaultValue="sagar">
                    {CLIENTS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Start from">
                  <Select>
                    <option>Template · Junior Managers AC v3</option>
                    <option>Template · Senior Leadership DC</option>
                    <option>Template · Graduate campus</option>
                    <option>Blank engagement</option>
                  </Select>
                </Field>
                <Field label="Engagement name" className="sm:col-span-2">
                  <Input defaultValue="Mid-Manager Promotion Centre" />
                </Field>
                <Field label="Cohort / batch">
                  <Input defaultValue="Wave 2" />
                </Field>
                <Field label="Role level">
                  <Select>
                    <option>Mid-managers</option>
                    <option>Junior managers</option>
                    <option>Senior leaders</option>
                    <option>Graduates</option>
                  </Select>
                </Field>
                <Field label="Competency framework" className="sm:col-span-2" hint="Weights are set per tool in the engagement's matrix after creation.">
                  <Select>
                    <option>PossoBuild Core Leadership (6 competencies)</option>
                    <option>Client framework · upload…</option>
                  </Select>
                </Field>
                <Field label="Purpose" className="sm:col-span-2">
                  <Textarea rows={3} defaultValue="Promotion readiness for mid-managers nominated by business units. Reports go to the BU head and HRBP." />
                </Field>
              </div>
            )}

            {step === 1 && (
              <>
                <p className="mb-4 text-[13.5px] text-zinc-500">Pick the tools for this battery. Order, unlock rules and timings can be refined in the battery builder.</p>
                <div className="grid gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 md:grid-cols-2">
                  {TOOLS.map((t) => {
                    const on = picked.includes(t.id);
                    return (
                      <label key={t.id} className="flex cursor-pointer items-center gap-3 bg-white px-3.5 py-3 hover:bg-zinc-50 md:odd:last:col-span-2">
                        <input type="checkbox" checked={on} onChange={() => setPicked((p) => (on ? p.filter((x) => x !== t.id) : [...p, t.id]))} className="size-4" />
                        <ToolIcon name={t.icon} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="text-[13.5px] font-medium">{t.name}</div>
                          <div className="text-xs text-zinc-500">
                            {t.mode} · {t.dur} min
                          </div>
                        </div>
                        <SourceBadge src={t.src} />
                      </label>
                    );
                  })}
                </div>
                <div className="mt-3 font-mono text-xs text-zinc-500">
                  {picked.length} tools · {TOOLS.filter((t) => picked.includes(t.id)).reduce((a, t) => a + t.dur, 0)} min per participant
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50/50 px-6 py-10 text-center">
                  <Upload className="mx-auto size-5 text-zinc-400" />
                  <p className="mt-2 font-medium">Drop a CSV or Excel file</p>
                  <p className="text-[13px] text-zinc-500">Name, email, function, location, level, manager email (for 360)</p>
                  <div className="mt-4 flex justify-center gap-2">
                    <Button size="sm" icon={Download} onClick={() => toast("participant_template.csv downloaded")}>
                      Download template
                    </Button>
                    <UploadButton size="sm" variant="primary" icon={Upload} accept=".csv,.xlsx" onFile={(f) => setFile(f)}>
                      Choose file
                    </UploadButton>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-lg border border-zinc-200 px-3.5 py-3">
                  <FileSpreadsheet className="size-5 text-emerald-600" />
                  <div className="flex-1">
                    <div className="text-[13.5px] font-medium">{file}</div>
                    <div className="text-xs text-zinc-500">40 rows · 7 columns · 2 need fixing</div>
                  </div>
                  <Badge tone="warn">Review</Badge>
                </div>
              </>
            )}

            {step === 3 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Window opens">
                  <Input type="date" defaultValue="2026-11-02" />
                </Field>
                <Field label="Window closes">
                  <Input type="date" defaultValue="2026-11-16" />
                </Field>
                <Field label="Reports due to client">
                  <Input type="date" defaultValue="2026-11-27" />
                </Field>
                <Field label="Lead assessor">
                  <Select>
                    <option>Meera Iyer</option>
                    <option>Rahul Khanna</option>
                    <option>Farah Siddiqui</option>
                  </Select>
                </Field>
                <div className="sm:col-span-2">
                  <SettingRow title="Invitation" description="Sent when the window opens, from the client's branded address">
                    <Badge tone="outline">2 Nov, 09:00</Badge>
                  </SettingRow>
                  <ToggleSetting title="Reminder 3 days before close" description="Only to participants who haven't finished" initial />
                  <ToggleSetting title="Reminder 1 day before close" initial />
                  <ToggleSetting title="SMS reminders" description="Requires mobile numbers in the import" initial={false} />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="flex flex-col gap-3 text-[13.5px]">
                {[
                  ["Client", "Sagar Logistics"],
                  ["Engagement", "Mid-Manager Promotion Centre · Wave 2"],
                  ["Battery", `${picked.length} tools in 3 phases`],
                  ["Participants", "38 ready · 2 need fixing"],
                  ["Window", "2 Nov – 16 Nov 2026 · reports due 27 Nov"],
                  ["Lead assessor", "Meera Iyer"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[140px_1fr] border-b border-zinc-100 pb-3 last:border-0">
                    <span className="text-zinc-500">{k}</span>
                    {v}
                  </div>
                ))}
              </div>
            )}
          </Panel>
          <div className="mt-4 flex items-center gap-2">
            <Button onClick={() => toast("Draft saved")}>Save draft</Button>
            <div className="ml-auto flex gap-2">
              {step > 0 && <Button onClick={() => setStep(step - 1)}>Back</Button>}
              {step < STEPS.length - 1 ? (
                <Button variant="primary" onClick={() => setStep(step + 1)}>
                  Continue
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={() => {
                    toast("Engagement created");
                    router.push("/admin/engagements/sagar-mmpc");
                  }}
                >
                  Create engagement
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
