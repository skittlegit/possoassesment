"use client";

import { Check, ChevronRight, Unlock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/components/providers";
import { Button, Callout, DescriptionList, PageHeader, Panel, PanelHeader, ToolIcon } from "@/components/ui";
import { ANANYA, TOOL_ROUTE, TOOLS, tool, type ToolId } from "@/lib/data";

export function Complete({ raw }: { raw: string }) {
  const id = raw as ToolId;
  const t = tool(id)!;
  const { tools } = useApp();
  const router = useRouter();
  const submitted = tools[id].status === "done";
  // This page only confirms a submission. Opened for a tool that hasn't been submitted, it sends you to that tool.
  useEffect(() => {
    if (!submitted) router.replace(TOOL_ROUTE(id));
  }, [submitted, id, router]);
  if (!submitted) return null;
  const doneCount = TOOLS.filter((x) => tools[x.id].status === "done").length;
  const next = TOOLS.find((x) => x.id !== id && (tools[x.id].status === "todo" || tools[x.id].status === "progress"));

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Assessments", href: "/portal/assessments" }, { label: t.name, href: TOOL_ROUTE(id) }, { label: "Submitted" }]}
        leading={
          <span className="grid size-11 place-items-center rounded-full bg-accent text-white">
            <Check className="size-5" strokeWidth={2.5} />
          </span>
        }
        title={`${t.name} submitted`}
        description={`We've received your responses. A confirmation is on its way to ${ANANYA.email}.`}
        actions={<Button href="/portal">Back to overview</Button>}
      />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Panel>
            <PanelHeader title="Your submission" />
            <div className="px-4 py-1">
              <DescriptionList
                items={[
                  ["Reference", <span key="r" className="font-mono text-[13px]">{`${ANANYA.id}-${id.toUpperCase()}-0930`}</span>],
                  ["Submitted", "Wed 30 Sep 2026"],
                  ["Progress", `${doneCount} of ${TOOLS.length} assessments complete`],
                ]}
              />
            </div>
          </Panel>
          {id === "case" && (
            <Callout tone="accent" icon={Unlock}>
              The in-basket exercise is now unlocked.
            </Callout>
          )}
        </div>
        {next && (
          <Panel>
            <PanelHeader title="Up next" />
            <Link href={TOOL_ROUTE(next.id)} className="group flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50">
              <ToolIcon name={next.icon} size="sm" />
              <div className="flex-1">
                <div className="text-[13.5px] font-medium">{next.name}</div>
                <div className="text-xs text-zinc-500">
                  {next.mode} · {next.dur} min
                </div>
              </div>
              <ChevronRight className="size-4 text-zinc-300 group-hover:text-zinc-900" />
            </Link>
          </Panel>
        )}
      </div>
    </>
  );
}
