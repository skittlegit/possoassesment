import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Metrics, PageHeader, Panel, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Beyond the brief" };

/* [feature, what it does, requirement it extends (null = not in the brief at all), where to see it] */
type Extra = [string, string, string | null, string?];

const AREAS: { id: string; name: string; note: string; items: Extra[] }[] = [
  {
    id: "participant",
    name: "Participant portal",
    note: "Beyond the shared shell and the per-tool features in §2.",
    items: [
      ["Passwordless sign-in", "A one-time code is sent to the work email on the client's own subdomain, with a note on how to resume after losing connection.", "§2 Login", "/portal/sign-in"],
      ["Welcome and setup check", "On first visit, the browser, camera and microphone are checked before any tool opens.", null, "/portal/welcome"],
      ["Consent before starting", "Three agreements up front: how responses are used, recording and AI-assisted scoring, and an integrity declaration. Each is time-stamped and can be reviewed later.", "§2.1.3 Consent capture", "/portal/welcome"],
      ["Profile and privacy", "Contact details, language, email/SMS/calendar preferences, the consent history, and a request for a copy of your data.", null, "/portal/profile"],
      ["Accessibility adjustments", "Participants can ask for extra time, screen-reader support or breaks. Requests go to the programme team in confidence.", null, "/portal/profile"],
      ["Results page before release", "Shows the steps before results are released, what the report will contain, and the expected release date.", "§3.3 Results availability", "/portal/results"],
      ["Schedule and calendar feed", "A month view of live sessions and key dates, plus a calendar subscription.", "§2.1.3–4 Calendar invites", "/portal/schedule"],
      ["How each tool is scored", "Every tool's intro page explains how it's scored before the participant begins. Locked tools can still be previewed.", null, "/portal/assessments/sjt"],
      ["Organisation background in the SJT", "Background on the fictional organisation can be opened at any point during the test.", "§2.1.5 SJT", "/portal/attempt/sjt"],
      ["Role-play preparation", "Private prep notes that stay visible during the session, a device check, add to calendar and copy the meeting link.", "§2.1.3 Role play", "/portal/assessments/roleplay"],
      ["Practice feedback", "Raven's practice puzzles explain why an answer is right or wrong. Puzzles can be skipped and revisited before submitting.", "§2.1.1 Practice question", "/portal/attempt/ravens"],
      ["In-basket briefing", "A briefing and timeline come first, and the clock starts only when the inbox opens. An item counts as done only once it has a priority and an action.", "§2.1.6 In-basket", "/portal/attempt/inbasket"],
      ["Simulation projections", "Projected output, cost, morale and client satisfaction update live before each quarter is locked in.", "§2.1.7 Simulation", "/portal/attempt/sim"],
      ["AI interview captions and clarifications", "Live captions while speaking. At review, a short clarification can be added to any answer, and assessors see it next to the answer.", "§2.1.8 AI-led BEI", "/portal/attempt/aibei"],
      ["Rater approval and nudges", "Raters the participant nominates are approved by the programme team before they're invited, and the participant can remind raters who haven't responded.", "§2.1.10 360° feedback", "/portal/assessments/f360"],
    ],
  },
  {
    id: "admin",
    name: "Admin console",
    note: "Beyond §3.",
    items: [
      ["New-engagement wizard", "Five steps from client to invitations. Start from a saved template or a blank engagement, and save a draft at any point.", "§3.4 Battery templates", "/admin/engagements/new"],
      ["Needs-a-nudge list", "Participants who are overdue or less than 70% through their battery, with one button to remind them all.", "§3.2 Status tracking", "/admin/engagements/deloitte-jmac-c3"],
      ["Bulk roster actions", "Select participants to remind, tag (for example high-potential), export, extend a deadline by 48 hours, or resend an invitation. From a profile, message or remind one person.", "§3.2 Participant management", "/admin/engagements/deloitte-jmac-c3/participants"],
      ["Email preview and test send", "Templates render with a real participant's details, a test can be sent to yourself, and each template shows how many were delivered, opened and clicked.", "§3.3 Email templates", "/admin/engagements/deloitte-jmac-c3/communications"],
      ["SMS as a second channel", "SMS templates beside email, SMS reminders when setting up an engagement, and an opt-in for participants.", "§3.3 Communications", "/admin/engagements/deloitte-jmac-c3/communications"],
      ["Live composite preview", "While you edit weights, a participant's composite updates live. A coverage check asks for at least three tools of different types per competency. Publishing recalculates every composite.", "§3.5 Weight matrix", "/admin/engagements/deloitte-jmac-c3/weights"],
      ["Versioned library", "Every tool template, framework and report template has versions. Batteries pin each tool to a version, and drafts don't affect live engagements until they're published and adopted.", "§2.1.2 Case versions", "/admin/library"],
      ["Template defaults and cross-links", "Each tool template carries default competency weights that are copied into new engagements, a player preview, and a list of where it's used. Each competency lists the tools that measure it.", "§3.5 Competency library", "/admin/library/tools/case"],
      ["Missing-tool policy", "If a participant misses a tool, choose whether to re-weight the remaining tools or hold the score.", "§3.6 Scoring rules", "/admin/engagements/deloitte-jmac-c3/scoring"],
      ["Fairness check", "An adverse-impact screen that compares scores across cohort tags.", null, "/admin/engagements/deloitte-jmac-c3/analytics"],
      ["Written insights", "Analytics include generated findings, such as which service lines lead on a competency, plus a count of who is ready now.", "§3.8 Group insights", "/admin/engagements/deloitte-jmac-c3/analytics"],
      ["Report variants", "Full report, participant feedback version, manager one-pager, cohort insights deck, and a ranked graduate shortlist with tie-breakers.", "§3.7 Report templates", "/admin/library/reports"],
      ["Release per participant", "Each report is released on its own to the participant and their manager.", "§3.7 Reports", "/admin/participants/P-1241/report"],
      ["Team and workload", "Consultants, assessors and role-players with their open scoring items, live sessions this week, tool certifications and availability (available or on leave). Open work can be reassigned.", null, "/admin/team"],
      ["Access management", "Role changes go for approval. Admins can also reset someone's 2-step verification or resend an invite.", "§3.1 Roles and permissions", "/admin/clients/deloitte/access"],
      ["Branding preview and sign-in method", "Preview the participant sign-in page as you brand it. Choose an email code, optionally with the client's SSO, and turn the \"Powered by\" line on or off.", "§3.1 Branded instances", "/admin/clients/deloitte/branding"],
      ["Residency, anonymisation and agreements", "Data region, anonymisation after retention that keeps aggregates for benchmarking, and switches for what client viewers and participants can see or export. Also a record of the DPA, AI-use disclosure and privacy notice.", "§3.1 Retention and access", "/admin/clients/deloitte/data"],
      ["Staff security", "2-step verification for staff, Microsoft Entra single sign-on, recording links that expire, and sign-out after inactivity.", null, "/admin/settings"],
      ["Staff notification preferences", "Choose which emails you get: calibration flags, overdue participants, every submission, and a preview of the weekly client digest.", "§5 Notifications", "/admin/settings"],
      ["AI governance", "Assessor approval for every AI score, which can't be turned off. Also AI disclosure to participants, stored evidence quotes and confidence, and a low-confidence threshold.", "§5 AI enablement", "/admin/settings"],
    ],
  },
  {
    id: "assessor",
    name: "Assessor workspace",
    note: "Beyond §4.",
    items: [
      ["Evidence highlights", "Passages in the response are highlighted and labelled with a competency, and assessor notes sit beside them.", "§4.1 Annotate", "/assessor/queue/q-1041"],
      ["Overrides need a reason", "An override replaces the AI score in the composite. The original AI score and the reason stay in the audit log.", "§2.1.8 Assessor override", "/assessor/queue/q-1042"],
      ["Time-stamped, tagged notes", "Notes in the live session room are stamped with the recording time and can be tagged to a competency. A transcript runs alongside.", "§4.2 Live sessions", "/assessor/sessions/s-2201"],
      ["AI-drafted narratives", "Competency narratives are drafted from tagged evidence, and the assessor edits them before saving.", "§4.4 Narratives", "/assessor/participants/P-1241"],
      ["Calibration context", "A flag shows the participant's other scores on the same competency. The panel agrees a rating with a rationale, or returns it to the assessors with a comment.", "§4.5 Calibration", "/assessor/calibration/f-301"],
    ],
  },
];

const total = AREAS.reduce((n, a) => n + a.items.length, 0);
const fresh = AREAS.reduce((n, a) => n + a.items.filter(([, , ext]) => !ext).length, 0);

export default function Extras() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-8 lg:px-8">
      <PageHeader
        title="Beyond the brief"
        description="Features in this build that the functional requirements didn't ask for, or that go further than they asked. Each one links to where you can see it in the demo."
      />
      <Metrics
        className="mb-6"
        items={[
          { label: "Extras", value: total },
          { label: "Not in the brief", value: fresh },
          { label: "Extend a requirement", value: total - fresh },
        ]}
      />
      <nav className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
        {AREAS.map((a) => (
          <a key={a.id} href={`#${a.id}`} className="-my-1 py-1 text-zinc-500 hover:text-zinc-950">
            {a.name} <span className="tabular text-zinc-500">{a.items.length}</span>
          </a>
        ))}
        <span className="flex items-center gap-2 text-xs text-zinc-500 sm:ml-auto">
          <Badge tone="accent">New</Badge> not in the brief
          <Badge tone="outline">§ ref</Badge> goes further than that section
        </span>
      </nav>
      {AREAS.map((a) => (
        <div key={a.id} id={a.id} className="scroll-mt-20">
          <Section title={a.name} description={a.note}>
            <Panel className="divide-y divide-zinc-100">
              {a.items.map(([name, detail, ext, href]) => (
                <div key={name} className="grid gap-x-6 gap-y-2 px-4 py-3.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-medium">{name}</div>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-500">{detail}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {ext ? <Badge tone="outline">{ext}</Badge> : <Badge tone="accent">New</Badge>}
                    {href && (
                      <Link href={href} className="group -my-1 flex items-center gap-1 py-1 text-[13px] font-medium text-zinc-600 hover:text-zinc-950 sm:ml-auto">
                        Open
                        <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </Panel>
          </Section>
        </div>
      ))}
    </div>
  );
}
