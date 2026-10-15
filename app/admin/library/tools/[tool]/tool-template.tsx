"use client";

import { Copy, Eye, Pencil, Plus, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { StageBadge } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Badge, Button, DescriptionList, IconButton, Input, Panel, PanelHeader, PageHeader, Section, SourceBadge, Table, Td, Th, ToolIcon, Tr } from "@/components/ui";
import { CASE, comp, INBASKET, INTRO, PLAYER_ROUTE, SELF_PACED, SJT, SOURCE_LABEL, tool, type CompetencyId, type ToolId } from "@/lib/data";
import { client, ENGAGEMENTS, TOOL_USAGE } from "@/lib/org";
import { DEFAULT_WEIGHTS, MATRIX_TOOLS } from "@/lib/scoring";

const ADAPTER_DETAIL: Record<string, string> = {
  vendor: "Licensed instrument scored by the publisher. Participants launch via link-out; the report is fetched or uploaded and key scales can be entered manually. Informs the narrative only.",
  det: "Scored automatically against an admin-defined key. Supports best/worst, weighted options and partial credit for ranking. Averaged per competency.",
  assr: "Assessors rate each competency on a 1–5 anchored scale. Scores stay in draft until submitted, and every edit is kept.",
  ai: "An LLM scores the transcript against the rubric, returning evidence quotes and a confidence level. Never final until an assessor accepts or overrides it.",
  mixed: "Keyed items (multiple choice, priorities) are scored automatically; free-text responses go to the assessor queue for rubric scoring.",
};

function contentSummary(id: ToolId): [string, string][] {
  switch (id) {
    case "sjt":
      return [["Context organisation", SJT.org], ["Scenarios", `${SJT.items.length} · 5 options each`], ["Response format", "Most / least effective"]];
    case "case":
      return [["Context organisation", CASE.org], ["Part A", `${CASE.items.length} scenario questions`], ["Part B", "Recommendation memo, 300–500 words"], ["Documents", "Overview, business, role, 2 exhibits"]];
    case "inbasket":
      return [["Scenario", "Evergreen Group · IRIS project"], ["Items", `${INBASKET.mails.length} emails, 3 with attachments`], ["Actions", `${INBASKET.actions.length} options + free-text instruction`]];
    case "sim":
      return [["Rounds", "Practice + 4 quarters"], ["Levers", "5 per quarter"], ["Outputs", "Output, cost, morale, client satisfaction"]];
    case "aibei":
      return [["Interviewer persona", "Sia"], ["Topics", "4, with adaptive follow-ups"], ["Modes", "Text or voice"]];
    case "airp":
      return [["Counterpart persona", "Suresh Menon, Skyline Builders"], ["Attempts", "2, final attempt scored"], ["Modes", "Voice or text"]];
    default:
      return [["Format", tool(id)!.mode], ["Items", `${tool(id)!.items} ${tool(id)!.unit}`]];
  }
}

export function ToolTemplate({ id }: { id: ToolId }) {
  const t = tool(id)!;
  const { toast } = useApp();
  const intro = INTRO[id];
  const defaults = MATRIX_TOOLS.includes(id) ? (Object.entries(DEFAULT_WEIGHTS[id]) as [CompetencyId, number][]).filter(([, w]) => w > 0) : [];
  const usedIn = ENGAGEMENTS.slice(0, TOOL_USAGE[id] ?? 0);
  const [rules, setRules] = useState<string[]>(intro?.rules ?? []);
  const [draft, setDraft] = useState<string[] | null>(null);
  const [versions, setVersions] = useState([
    ["v2.0", "Junior Managers variant; new Scenario 6", "Priya Shah", "14 Aug 2026"],
    ["v1.1", "Reworded options for clarity after pilot", "Meera Iyer", "2 May 2026"],
    ["v1.0", "Initial release", "Priya Shah", "11 Jan 2026"],
  ]);
  const addVersion = (change: string) => setVersions((v) => [[`v2.${v.length - 2}`, change, "Priya Shah", "12 Oct 2026"], ...v]);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Library", href: "/admin/library" }, { label: "Tool templates", href: "/admin/library" }, { label: t.name }]}
        leading={<ToolIcon name={t.icon} size="lg" />}
        title={t.name}
        description={t.desc}
        meta={
          <>
            <Badge tone="ok" dot>
              Published
            </Badge>
            <span>{t.type}</span>
            <span className="font-mono text-xs">v{id === "inbasket" ? 3 : id === "case" ? 2 : 1}.0</span>
            <SourceBadge src={t.src} />
          </>
        }
        actions={
          draft ? (
            <>
              <Button onClick={() => setDraft(null)}>Cancel</Button>
              <Button
                variant="primary"
                onClick={() => {
                  setRules(draft.map((r) => r.trim()).filter(Boolean));
                  setDraft(null);
                  addVersion("Edited participant instructions (draft)");
                  toast("Saved as a draft version. Live engagements keep the current one.");
                }}
              >
                Save draft
              </Button>
            </>
          ) : (
            <>
              {SELF_PACED.includes(id) && (
                <Button icon={Eye} href={PLAYER_ROUTE(id)}>
                  Preview player
                </Button>
              )}
              <Button
                icon={Copy}
                onClick={() => {
                  addVersion("Duplicated from the current version (draft)");
                  toast("Duplicated as a new draft version");
                }}
              >
                Duplicate
              </Button>
              {intro && (
                <Button variant="primary" icon={Pencil} onClick={() => setDraft(rules)}>
                  Edit content
                </Button>
              )}
            </>
          )
        }
      />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          <Section title="Content">
            <Panel className="px-4 py-1">
              <DescriptionList items={[...contentSummary(id), ["Duration", `${t.dur} min`], ["Delivery", t.mode]]} />
            </Panel>
          </Section>
          {intro && (
            <Section title="Participant instructions" description="Shown on the tool's intro page">
              {draft ? (
                <Panel className="divide-y divide-zinc-100">
                  {draft.map((r, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 py-2">
                      <span className="font-mono text-xs text-zinc-400">{String(i + 1).padStart(2, "0")}</span>
                      <Input value={r} onChange={(e) => setDraft((d) => d!.map((x, k) => (k === i ? e.target.value : x)))} />
                      <IconButton icon={X} label="Remove line" onClick={() => setDraft((d) => d!.filter((_, k) => k !== i))} />
                    </div>
                  ))}
                  <div className="px-4 py-2.5">
                    <Button size="sm" variant="ghost" icon={Plus} onClick={() => setDraft((d) => [...d!, ""])}>
                      Add line
                    </Button>
                  </div>
                </Panel>
              ) : (
                <Panel className="p-4">
                  <ol className="flex flex-col gap-2.5 text-[13.5px] text-zinc-700">
                    {rules.map((r, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-xs text-zinc-400">{String(i + 1).padStart(2, "0")}</span>
                        {r}
                      </li>
                    ))}
                  </ol>
                </Panel>
              )}
            </Section>
          )}
          <Section title="Versions">
            <Panel>
              <Table>
                <thead>
                  <tr>
                    <Th>Version</Th>
                    <Th>Change</Th>
                    <Th>Author</Th>
                    <Th>Date</Th>
                  </tr>
                </thead>
                <tbody>
                  {versions.map(([v, c, a, d]) => (
                    <Tr key={v}>
                      <Td className="font-mono text-xs">
                        {v} {v === "v2.0" ? <Badge tone="accent">Current</Badge> : c.endsWith("(draft)") && <Badge tone="outline">Draft</Badge>}
                      </Td>
                      <Td>{c}</Td>
                      <Td className="text-zinc-600">{a}</Td>
                      <Td className="whitespace-nowrap text-zinc-500">{d}</Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </Panel>
          </Section>
        </div>
        <div className="flex flex-col gap-6">
          <Panel>
            <PanelHeader title="Scoring adapter" description={SOURCE_LABEL[t.src]} />
            <p className="p-4 text-[13.5px] leading-relaxed text-zinc-600">{ADAPTER_DETAIL[t.src]}</p>
          </Panel>
          <Panel>
            <PanelHeader title="Default competency weights" description="Copied into each engagement's matrix" />
            {defaults.length ? (
              <div className="divide-y divide-zinc-100">
                {defaults.map(([c, w]) => (
                  <div key={c} className="flex items-center px-4 py-2 text-[13px]">
                    <span className="flex-1">{comp(c).name}</span>
                    <span className="tabular font-mono text-xs">{w}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="p-4 text-[13px] text-zinc-500">Not part of the composite.</p>
            )}
          </Panel>
          <Panel>
            <PanelHeader title="Used in" description={`${usedIn.length} engagements`} />
            <div className="divide-y divide-zinc-100">
              {usedIn.map((e) => (
                <Link key={e.id} href={`/admin/engagements/${e.id}/battery`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-zinc-50">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-medium">{e.name}</div>
                    <div className="text-xs text-zinc-500">
                      {client(e.client)!.short} · {e.cohort}
                    </div>
                  </div>
                  <StageBadge stage={e.stage} />
                </Link>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
