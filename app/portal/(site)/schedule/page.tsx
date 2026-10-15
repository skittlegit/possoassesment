"use client";

import { CalendarPlus, Video } from "lucide-react";
import { useApp } from "@/components/providers";
import { Badge, Button, cn, PageHeader, Panel, PanelHeader, Section, Table, Td, Th, ToolIcon, Tr } from "@/components/ui";

const MONTH = Array.from({ length: 31 }, (_, i) => i + 1);

export default function Schedule() {
  const { tools, toast } = useApp();
  const beiBooked = tools.bei.status === "scheduled";
  const marks: Record<number, string | undefined> = { 6: "session", 10: "close", 16: "results", ...(beiBooked ? {} : { 5: "deadline" }) };

  return (
    <>
      <PageHeader
        title="Schedule"
        description="Live sessions and key dates. Reminders arrive 24 hours and 1 hour before each session."
        actions={
          <Button icon={CalendarPlus} onClick={() => toast("Calendar feed added")}>
            Subscribe to calendar
          </Button>
        }
      />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          <Section title="Sessions">
            <Panel>
              <Table minWidth={620}>
                <thead>
                  <tr>
                    <Th>Session</Th>
                    <Th>When</Th>
                    <Th>Status</Th>
                    <Th className="w-28" />
                  </tr>
                </thead>
                <tbody>
                  <Tr href="/portal/assessments/roleplay">
                    <Td>
                      <div className="flex items-center gap-2.5">
                        <ToolIcon name="users" size="sm" />
                        <div>
                          <div className="font-medium">Role play: team conversation</div>
                          <div className="text-xs text-zinc-500">Microsoft Teams · prep room 10:45</div>
                        </div>
                      </div>
                    </Td>
                    <Td className="whitespace-nowrap">Tue 6 Oct, 11:00</Td>
                    <Td>
                      <Badge tone="info" dot>
                        Booked
                      </Badge>
                    </Td>
                    <Td className="text-right">
                      <Button size="sm" variant="primary" icon={Video} onClick={() => toast("The join link opens at 10:55")}>
                        Join
                      </Button>
                    </Td>
                  </Tr>
                  <Tr href="/portal/assessments/bei">
                    <Td>
                      <div className="flex items-center gap-2.5">
                        <ToolIcon name="video" size="sm" />
                        <div>
                          <div className="font-medium">Behavioural Event Interview</div>
                          <div className="text-xs text-zinc-500">60 min with a trained assessor</div>
                        </div>
                      </div>
                    </Td>
                    <Td className="whitespace-nowrap">{beiBooked ? tools.bei.when : <span className="text-zinc-400">Book by Mon 5 Oct</span>}</Td>
                    <Td>{beiBooked ? <Badge tone="info" dot>Booked</Badge> : <Badge tone="warn" dot>Not booked</Badge>}</Td>
                    <Td className="text-right">
                      <Button size="sm" variant={beiBooked ? "secondary" : "primary"} href="/portal/assessments/bei">
                        {beiBooked ? "Details" : "Book"}
                      </Button>
                    </Td>
                  </Tr>
                  <Tr href="/portal/assessments/aibei">
                    <Td>
                      <div className="flex items-center gap-2.5">
                        <ToolIcon name="message" size="sm" />
                        <div>
                          <div className="font-medium">AI-led interview & role play</div>
                          <div className="text-xs text-zinc-500">No booking needed</div>
                        </div>
                      </div>
                    </Td>
                    <Td className="text-zinc-500">Any time before 10 Oct</Td>
                    <Td>
                      <Badge tone="outline">Self-scheduled</Badge>
                    </Td>
                    <Td className="text-right">
                      <Button size="sm" href="/portal/assessments/aibei">
                        Open
                      </Button>
                    </Td>
                  </Tr>
                </tbody>
              </Table>
            </Panel>
          </Section>
        </div>

        <Panel>
          <PanelHeader title="October 2026" />
          <div className="p-4">
            <div className="grid grid-cols-7 gap-1 text-center text-[12.5px]">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <div key={i} className="pb-1 font-mono text-[10.5px] text-zinc-400">
                  {d}
                </div>
              ))}
              {[0, 1, 2].map((i) => (
                <div key={`e${i}`} />
              ))}
              {MONTH.map((d) => {
                const m = marks[d];
                return (
                  <div
                    key={d}
                    className={cn(
                      "tabular grid h-8 place-items-center rounded-md",
                      m === "session" && "bg-accent font-medium text-white",
                      m === "close" && "bg-zinc-900 font-medium text-white",
                      m === "results" && "font-medium text-accent ring-1 ring-inset ring-accent",
                      m === "deadline" && "bg-amber-100 font-medium text-amber-800",
                      !m && "text-zinc-600",
                    )}
                  >
                    {d}
                  </div>
                );
              })}
            </div>
            <ul className="mt-4 flex flex-col gap-1.5 border-t border-zinc-100 pt-3 text-xs text-zinc-600">
              <li className="flex items-center gap-2">
                <span className="size-2.5 rounded-sm bg-accent" /> Live session
              </li>
              {!beiBooked && (
                <li className="flex items-center gap-2">
                  <span className="size-2.5 rounded-sm bg-amber-200" /> Last day to book your BEI
                </li>
              )}
              <li className="flex items-center gap-2">
                <span className="size-2.5 rounded-sm bg-zinc-900" /> Window closes
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2.5 rounded-sm ring-1 ring-inset ring-accent" /> Results released
              </li>
            </ul>
          </div>
        </Panel>
      </div>
    </>
  );
}
