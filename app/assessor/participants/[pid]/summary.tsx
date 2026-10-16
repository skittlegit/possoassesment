"use client";

import { Download, Eye, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, Field, PageHeader, Panel, PanelHeader, ScorePill, Section, SourceBadge, Table, Td, Textarea, Th, Tr } from "@/components/ui";
import { COMPETENCIES } from "@/lib/data";
import { member } from "@/lib/org";
import { ANANYA_SCORES, band, composite, f2, MATRIX_NAMES, MATRIX_TOOLS } from "@/lib/scoring";

const NARR: Record<string, string> = {
  ST: "Consistently connects operational choices to longer-term reliability goals; the condition-monitoring proposal was the strongest in the cohort.",
  DM: "Makes timely, data-led calls under pressure. Occasionally commits before testing assumptions with the team.",
  DR: "A clear strength. Sets concrete targets, finds workarounds and follows through; 360 raters echo this strongly.",
  LP: "Direct in addressing performance but tends to solve problems for people rather than coach them.",
  SM: "Builds credibility with clients by surfacing bad news early. Can be more structured when negotiating with senior stakeholders.",
  AC: "Comfortable with change and pragmatic about making new systems work on the shop floor.",
};

export function Summary({ pid }: { pid: string }) {
  const m = member(pid)!;
  const router = useRouter();
  const { toast, weights } = useApp();
  const isAnanya = pid === "P-1241";
  const cmp = isAnanya ? composite(ANANYA_SCORES, weights) : { ...m.comps, overall: m.overall };
  const b = band(cmp.overall);
  const first = m.name.split(" ")[0];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Participants", href: "/assessor/participants" }, { label: m.name }]}
        leading={<Avatar initials={m.initials} size="xl" />}
        title={m.name}
        meta={
          <>
            <span className="font-mono text-xs">{m.id}</span>
            <span>{isAnanya ? "Assistant Manager, Consulting" : m.fn}</span>
            <span>{m.loc}</span>
            {isAnanya && <Badge tone="warn">1 calibration flag</Badge>}
          </>
        }
        actions={
          <div className="text-right">
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Provisional overall</div>
            <div className="tabular text-3xl font-semibold tracking-tight">{f2(cmp.overall)}</div>
            <Badge tone={b.tone}>{b.label}</Badge>
          </div>
        }
      />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          {isAnanya && (
            <Section title="Scores by tool">
              <Panel>
                <Table minWidth={820} matrix>
                  <thead>
                    <tr>
                      <Th>Competency</Th>
                      {MATRIX_TOOLS.map((t) => (
                        <Th key={t} className="text-center">
                          {MATRIX_NAMES[t]}
                        </Th>
                      ))}
                      <Th className="text-right">Composite</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPETENCIES.map((c) => (
                      <Tr key={c.id}>
                        <Td className="whitespace-nowrap font-medium">{c.name}</Td>
                        {MATRIX_TOOLS.map((t) => (
                          <Td key={t} className="text-center">
                            {ANANYA_SCORES[t]?.[c.id] != null ? <ScorePill v={ANANYA_SCORES[t]![c.id]} /> : <span className="text-zinc-200">·</span>}
                          </Td>
                        ))}
                        <Td className="tabular text-right font-semibold">{f2(cmp[c.id])}</Td>
                      </Tr>
                    ))}
                  </tbody>
                </Table>
              </Panel>
            </Section>
          )}
          <Section
            title="Competency narratives"
            description="Shown in the individual report"
            actions={
              <Button size="sm" icon={Sparkles} onClick={() => toast("Draft generated from tagged evidence. Review before saving.")}>
                Draft from evidence
              </Button>
            }
          >
            <Panel className="flex flex-col gap-4 p-4">
              {COMPETENCIES.map((c) => (
                <Field
                  key={c.id}
                  label={
                    <span className="flex items-center">
                      {c.name}
                      <ScorePill v={cmp[c.id] ?? null} digits={2} className="ml-auto" />
                    </span>
                  }
                >
                  <Textarea rows={2} defaultValue={NARR[c.id].replace("the condition", `${first}'s condition`)} />
                </Field>
              ))}
            </Panel>
          </Section>
        </div>
        <div className="flex flex-col gap-6 xl:sticky xl:top-36">
          <Panel>
            <PanelHeader title="Executive summary" />
            <div className="p-4">
              <Textarea
                rows={9}
                defaultValue={`${first} is a results-oriented leader who combines sharp analysis with a practical, hands-on style. Across the case study, simulation and 360 ${first} stands out for linking day-to-day decisions to the bigger picture and for driving outcomes under pressure.

The main development area is Leading People: issues are addressed promptly, but the style tends to direct rather than coach.`}
              />
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-wide text-zinc-500">Strengths</span>
                <Badge tone="ok">Drive for Results</Badge>
                <Badge tone="ok">Strategic Thinking</Badge>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-wide text-zinc-500">Develop</span>
                <Badge tone="warn">Leading People</Badge>
              </div>
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="Vendor reports" actions={<SourceBadge src="vendor" />} />
            {[
              ["SOSIE · Personality & Values", "High Achievement and Independence. Informs narrative only."],
              ["Raven's APM-III", "78th percentile vs. Indian managerial norm group."],
            ].map(([t, d]) => (
              <button key={t} onClick={() => toast(`${t.split(" ·")[0]} report downloaded (PDF)`)} className="flex w-full items-center gap-3 border-b border-zinc-100 px-4 py-3 text-left last:border-0 hover:bg-zinc-50">
                <div className="flex-1">
                  <div className="text-[13.5px] font-medium">{t}</div>
                  <div className="text-xs text-zinc-500">{d}</div>
                </div>
                <Download className="size-4 text-zinc-400" />
              </button>
            ))}
          </Panel>
          <div className="flex flex-col gap-2">
            <Button
              variant="primary"
              block
              onClick={() => {
                toast("Sent to the calibration panel for sign-off");
                router.push("/assessor/calibration");
              }}
            >
              Submit for sign-off
            </Button>
            <Button block icon={Eye} href={`/admin/participants/${pid}/report`}>
              Preview report
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
