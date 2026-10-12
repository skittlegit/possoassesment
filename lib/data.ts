/* Mock data. The primary story is Deloitte India's Junior Managers Assessment Centre, Cohort 3. */

export const ENG = {
  client: "Deloitte India",
  clientShort: "Deloitte",
  name: "Junior Managers Assessment Centre",
  cohort: "Cohort 3",
  level: "Junior Managers",
  window: "28 Sep – 10 Oct 2026",
  deadline: "Sat 10 Oct",
  participants: 24,
  domain: "deloitte.assess.possobuild.ai",
};

export type CompetencyId = "ST" | "DM" | "DR" | "LP" | "SM" | "AC";

export type Competency = {
  id: CompetencyId;
  name: string;
  def: string;
  indicators: string[];
};

export const COMPETENCIES: Competency[] = [
  {
    id: "ST",
    name: "Strategic Thinking",
    def: "Sees the bigger picture, anticipates trends and links day-to-day decisions to long-term business direction.",
    indicators: ["Connects team goals to business strategy", "Anticipates market and technology shifts", "Weighs long-term impact over short-term convenience"],
  },
  {
    id: "DM",
    name: "Decision Making",
    def: "Makes sound, timely decisions by analysing information, weighing risks and committing to a course of action.",
    indicators: ["Structures problems before acting", "Balances speed with accuracy", "Owns the decision and its consequences"],
  },
  {
    id: "DR",
    name: "Drive for Results",
    def: "Sets stretching targets, removes obstacles and follows through until outcomes are delivered.",
    indicators: ["Holds self and team to measurable outcomes", "Finds workarounds when plans break", "Tracks progress and course-corrects early"],
  },
  {
    id: "LP",
    name: "Leading People",
    def: "Builds capability and commitment in the team through clear direction, coaching and fair accountability.",
    indicators: ["Delegates with clear expectations", "Coaches rather than directs", "Addresses performance issues early and fairly"],
  },
  {
    id: "SM",
    name: "Stakeholder Management",
    def: "Builds trust with clients, peers and senior leaders, and manages competing expectations transparently.",
    indicators: ["Tailors message to the audience", "Surfaces bad news early with options", "Negotiates without damaging the relationship"],
  },
  {
    id: "AC",
    name: "Adaptability & Change",
    def: "Stays effective through ambiguity, embraces new ways of working and helps others through change.",
    indicators: ["Responds constructively to setbacks", "Experiments with new approaches", "Helps the team adopt change"],
  },
];

export const comp = (id: CompetencyId) => COMPETENCIES.find((c) => c.id === id)!;

export const ANCHORS: Record<number, string> = {
  1: "Rarely demonstrated. Behaviour is absent or counter-productive, even with guidance.",
  2: "Emerging. Shows the behaviour inconsistently, mostly when prompted.",
  3: "Meets the bar. Demonstrates the behaviour reliably in familiar situations.",
  4: "Strong. Demonstrates the behaviour proactively, including in complex situations.",
  5: "Role model. Consistently exemplary; raises the bar for others.",
};

/* ---------------- Tools ---------------- */

export type ToolId = "sosie" | "ravens" | "sjt" | "case" | "inbasket" | "sim" | "aibei" | "airp" | "roleplay" | "bei" | "f360";
export type ToolStatus = "done" | "progress" | "todo" | "locked" | "scheduled" | "book";
export type ScoringSource = "vendor" | "det" | "assr" | "ai" | "mixed";
export type ToolIconName = "user" | "grid" | "compass" | "file" | "inbox" | "sliders" | "message" | "mic" | "users" | "video" | "target";

export type Tool = {
  id: ToolId;
  type: string;
  name: string;
  short: string;
  icon: ToolIconName;
  mode: string;
  dur: number;
  items: number;
  unit: string;
  src: ScoringSource;
  phase: 1 | 2 | 3;
  desc: string;
  status: ToolStatus;
  when: string;
  live?: boolean;
  ai?: boolean;
};

export const TOOLS: Tool[] = [
  { id: "sosie", type: "Psychometric", name: "Personality & Values (SOSIE)", short: "SOSIE", icon: "user", mode: "Self-paced", dur: 30, items: 98, unit: "statements", src: "vendor", phase: 1, desc: "Understand your values, motivations and interpersonal style.", status: "done", when: "Completed 28 Sep" },
  { id: "ravens", type: "Cognitive", name: "Raven's APM-III", short: "Raven's APM", icon: "grid", mode: "Self-paced, timed", dur: 40, items: 23, unit: "puzzles", src: "vendor", phase: 1, desc: "Abstract reasoning and analytical problem-solving.", status: "done", when: "Completed 29 Sep" },
  { id: "sjt", type: "Situational Judgement", name: "Situational Judgement Test", short: "SJT", icon: "compass", mode: "Self-paced", dur: 60, items: 6, unit: "scenarios", src: "det", phase: 1, desc: "Workplace scenarios at Voltis PowerTech. Choose the most and least effective response for each.", status: "progress", when: "2 of 6 answered" },
  { id: "case", type: "Case Study", name: "Business Case Study", short: "Case Study", icon: "file", mode: "Self-paced, timed", dur: 60, items: 7, unit: "questions + memo", src: "mixed", phase: 1, desc: "Strategic decision-making at Everstone Cement: six scenario questions and a short recommendation memo.", status: "todo", when: "Available now" },
  { id: "inbasket", type: "In-Basket", name: "In-Basket Exercise", short: "In-Basket", icon: "inbox", mode: "Self-paced, timed", dur: 60, items: 10, unit: "inbox items", src: "mixed", phase: 1, desc: "Step into Rajeev Sharma's inbox at Evergreen Group. Prioritise and act on 10 items before you fly out.", status: "locked", when: "Unlocks after the case study" },
  { id: "sim", type: "Simulation", name: "Business Simulation", short: "Simulation", icon: "sliders", mode: "Self-paced, interactive", dur: 45, items: 4, unit: "quarters", src: "det", phase: 1, desc: "Run Everstone's RMX plant for four quarters. Your decisions move output, cost, morale and client satisfaction.", status: "todo", when: "Available now" },
  { id: "aibei", type: "AI-Led BEI", name: "AI-Led Behavioural Interview", short: "AI-Led BEI", icon: "message", mode: "AI-conducted, chat or voice", dur: 35, items: 4, unit: "topics", src: "ai", phase: 2, desc: "A conversation with Sia, an AI interviewer, about real situations you have handled.", status: "todo", when: "Available now", ai: true },
  { id: "airp", type: "AI-Led Role Play", name: "AI Role Play: Client Escalation", short: "AI Role Play", icon: "mic", mode: "AI-conducted, voice or text", dur: 25, items: 1, unit: "conversation", src: "ai", phase: 2, desc: "Handle an upset client, Suresh Menon of Skyline Builders, played by an AI counterpart.", status: "todo", when: "2 attempts available", ai: true },
  { id: "roleplay", type: "Role Play", name: "Role Play: Team Conversation", short: "Role Play", icon: "users", mode: "Live, with a role-player", dur: 45, items: 1, unit: "session", src: "assr", phase: 2, desc: "A live conversation with a team member whose performance has dipped. 15 minutes to prepare.", status: "scheduled", when: "Tue 6 Oct, 11:00", live: true },
  { id: "bei", type: "BEI", name: "Behavioural Event Interview", short: "BEI", icon: "video", mode: "Live, with an assessor", dur: 60, items: 1, unit: "session", src: "assr", phase: 2, desc: "A structured interview with a trained assessor about past experiences.", status: "book", when: "Book a slot by 5 Oct", live: true },
  { id: "f360", type: "360° Feedback", name: "360° Feedback", short: "360°", icon: "target", mode: "Multi-rater", dur: 20, items: 32, unit: "questions", src: "det", phase: 3, desc: "Feedback from your manager, peers and direct reports, plus your own self-assessment.", status: "progress", when: "4 of 7 raters done" },
];

export const tool = (id: string) => TOOLS.find((t) => t.id === id);

export const PHASES: Record<number, { name: string; note: string }> = {
  1: { name: "Online assessments", note: "Complete in any order, one sitting each" },
  2: { name: "Interviews & conversations", note: "Live sessions and AI-led conversations" },
  3: { name: "Feedback", note: "Nominate raters and complete your self-assessment" },
};

export const SOURCE_LABEL: Record<ScoringSource, string> = {
  vendor: "Vendor-scored",
  det: "Auto-scored",
  assr: "Assessor-scored",
  ai: "AI + assessor review",
  mixed: "Auto + assessor",
};

/* Where each tool opens for the participant */
export const TOOL_ROUTE = (id: ToolId) => `/portal/assessments/${id}`;

export const SELF_PACED: ToolId[] = ["sosie", "ravens", "sjt", "case", "inbasket", "sim", "aibei", "airp"];
export const PLAYER_ROUTE = (id: ToolId) => `/portal/attempt/${id}`;

export const INTRO: Partial<Record<ToolId, { rules: string[]; practice?: boolean; org?: string; proctored?: boolean; untimed?: boolean }>> = {
  sosie: { untimed: true, rules: ["There are no right or wrong answers. Answer as you usually are at work.", "Go with your first instinct; most people spend 10–15 seconds per statement.", "This questionnaire is untimed. You can save and come back later.", "Some items ask you to choose between two statements or rank four options."] },
  ravens: { practice: true, rules: ["Each puzzle is a pattern with one piece missing. Pick the piece that completes it.", "Puzzles get harder as you go. You can skip and come back.", "The timer runs for 40 minutes and submits automatically.", "Start with two untimed practice puzzles."] },
  sjt: { practice: true, org: "Voltis PowerTech", rules: ["Read each scenario and choose the most and least effective response.", "Consider the context of the fictitious organisation, Voltis PowerTech.", "Total time allotted: 60 minutes.", "You can flag a question and return to it before submitting."] },
  case: { org: "Everstone Cement", proctored: true, rules: ["Read each scenario and choose the most effective response.", "Consider the context of the fictitious organisation, Everstone Cement Company.", "60 minutes in total. Part A has six scenario questions; Part B is a short written recommendation.", "The case documents stay open beside your answers. Your work saves automatically."] },
  inbasket: { org: "Evergreen Group", rules: ["This is an individual exercise. Time allowed is 60 minutes.", "For each item, set a priority: High (act now), Medium or Low.", "Choose the best action for each item and add a short instruction where it helps.", "Items you have not actioned are shown clearly before you submit."] },
  sim: { practice: true, org: "Everstone Cement", rules: ["You will run Everstone's RMX plant for four quarters.", "Each quarter, set five levers and watch projected output, cost, morale and client satisfaction.", "An event happens each quarter. Read it before you decide.", "Start with a practice round that does not count."] },
  aibei: { rules: ["Sia, an AI interviewer, will ask about four real situations from your work.", "Answer by text or voice. Sia asks follow-up questions based on what you say.", "Describe what you did, not what the team did. Specific examples work best.", "A trained assessor reviews every AI score before it counts."] },
  airp: { rules: ["You will speak with an AI counterpart playing an upset client.", "Read the brief first. You can talk by voice or type.", "The conversation lasts up to 15 minutes. End it when you reach an outcome.", "You have 2 attempts. Only your final attempt is scored."] },
};

/* ---------------- People ---------------- */

export const ANANYA = {
  id: "P-1241",
  name: "Ananya Rao",
  first: "Ananya",
  initials: "AR",
  role: "Assistant Manager, Consulting",
  fn: "Consulting",
  loc: "Hyderabad",
  email: "ananya.rao@deloitte.com",
};

export const ASSESSORS = [
  { name: "Meera Iyer", role: "Lead Assessor", initials: "MI" },
  { name: "Rahul Khanna", role: "Assessor", initials: "RK" },
  { name: "Farah Siddiqui", role: "Assessor", initials: "FS" },
  { name: "Arjun Menon", role: "Role-player", initials: "AM" },
];

export const ADMIN = { name: "Priya Shah", role: "Engagement Manager", initials: "PS" };

/* ---------------- Tool content ---------------- */

export const SOSIE_Q = [
  { t: "I prefer to set my own goals rather than have them set for me.", type: "likert" as const },
  { t: "I enjoy taking charge when a group has no clear direction.", type: "likert" as const },
  { t: "Which of these is more like you?", type: "forced" as const, a: "I plan my work in detail before I start", b: "I start quickly and adjust as I go" },
  { t: "I find it easy to stay calm when plans change at the last minute.", type: "likert" as const },
  { t: "Rank what matters most to you at work.", type: "rank" as const, opts: ["Recognition for results", "Stability and security", "Freedom to decide how I work", "Helping others succeed"] },
];

export const SJT = {
  org: "Voltis PowerTech",
  overview:
    "Headquartered in Mumbai, Voltis PowerTech is a mid-tier electrical manufacturer with a 24-year legacy in the energy sector. It designs, produces and distributes transformers, switchgear, energy-storage systems and renewable-energy components, with a workforce of more than 10,000.",
  role: "You are Zaid Kapoor, Manufacturing Team Leader at Voltis PowerTech, India. You lead nine technicians and engineers and report to the Production Head, Yash Jain.",
  expertise: ["Industrial transformers for reliable power distribution", "Advanced switchgear for safe energy control", "Energy-storage systems that reduce grid dependency", "Renewable components for solar and wind"],
  challenges: ["Competitors' smart solutions outpace Voltis' conventional offerings", "Revenue has declined an average of 11% a year since 2018", "A widening skills gap across production and R&D teams"],
  items: [
    {
      s: "Your team is building a new energy-management system for a critical client. Management insists on completing production within 6 months using existing methods. You know that adding IoT-enabled features would position the product better for long-term success, even if it extends the timeline by 3 months.",
      q: "What approach would you take?",
      o: [
        "Deliver a revised version with the most critical changes first, and plan the remaining updates for a later phase so the client feels heard without overburdening the team.",
        "Agree to the original 6-month timeline, but propose adding IoT features in later product upgrades to stay competitive.",
        "Complete production within 6 months using current methods, and push internally for IoT integration in a future version after delivery.",
        "Focus solely on delivering within the 6-month timeframe, following management's instructions and prioritising efficiency over innovation.",
        "Tell the client that IoT features cannot be achieved within 6 months and propose a simplified product.",
      ],
    },
    {
      s: "Two of your senior technicians disagree openly on the shop floor about the calibration method for a switchgear batch. Junior team members have started taking sides and output has slowed.",
      q: "What would you do?",
      o: [
        "Pause the line briefly, hear both technicians together, and agree a method based on test data.",
        "Decide the method yourself immediately so production can resume.",
        "Ask the Production Head to settle the disagreement.",
        "Let both methods run in parallel and compare defect rates at the end of the week.",
        "Speak to each technician separately later and ask them to keep disagreements off the floor.",
      ],
    },
    {
      s: "Yash Jain asks you to cut overtime by 20% next month. Your team is already behind on a delivery for a key utility client.",
      q: "What would you do?",
      o: [
        "Re-plan the schedule with the team, drop low-value work, and share the delivery risk with Yash along with options.",
        "Cut overtime as asked and accept the delivery will be late.",
        "Keep overtime unchanged and explain later that the client came first.",
        "Ask the client for a two-week extension without telling Yash.",
        "Move two engineers from R&D support to production without consulting anyone.",
      ],
    },
    {
      s: "A new digital work-order system is rolling out. Several experienced technicians say it slows them down and are quietly continuing with paper forms.",
      q: "What would you do?",
      o: [
        "Ask the most resistant technician to co-lead a short pilot and fix the biggest friction points with IT.",
        "Mandate the new system and track compliance weekly.",
        "Allow paper forms until the system is improved.",
        "Escalate the resistance to HR.",
        "Run a single training session for the full team and move on.",
      ],
    },
    {
      s: "A client audit is tomorrow. You discover a documentation gap on one batch that was shipped last month. The product itself passed all tests.",
      q: "What would you do?",
      o: [
        "Inform the Quality lead today, reconstruct the record from test data, and disclose the gap transparently.",
        "Complete the missing documentation from memory before the audit.",
        "Say nothing unless the auditor asks about that batch.",
        "Ask the team member responsible to fix it overnight.",
        "Request that the audit be postponed.",
      ],
    },
    {
      s: "One of your best engineers, Neha, has applied for a role in another department. Losing her would hurt your team's delivery this quarter.",
      q: "What would you do?",
      o: [
        "Have an open conversation about her goals, support the move, and plan a handover that protects delivery.",
        "Ask HR to delay the transfer until the quarter ends.",
        "Offer her a bigger project to persuade her to stay.",
        "Tell her the team cannot manage without her.",
        "Say nothing and let the process run its course.",
      ],
    },
  ],
};

export const CASE = {
  org: "Everstone Cement Company",
  intro:
    "Everstone Cement Company is a joint venture (76:24) between the Everstone Group of Industries and Messe Manufacturing Company, Argentina. The joint venture happened 1.5 years ago, and since then Messe has played a key part in Everstone's day-to-day functioning.",
  people: "Everstone has around 3,000 employees and 1,500 contract employees across plants and offices in India. Its vision is to be the most reliable company and a great place to work.",
  values: [
    ["Customer-centricity", "Customers are the reason we exist. We will deliver what we promise and will not promise what we cannot deliver."],
    ["Reliability", "Our products and services must be reliable, and in all our actions we want to be seen as a reliable company."],
    ["Ownership", "Every employee works like an owner of their process and leaves a stamp of personal quality on it."],
  ],
  scale: "Everstone is the sixth-largest cement player in India and the largest in East India, with a consolidated capacity of 27 MMTPA.",
  history:
    "Everstone started operations in 1985 with a greenfield plant in East India. It now runs 9 plants across seven states, with waste-heat recovery, solar and captive power that together generate 47.74% of its power needs.",
  portfolio: [
    ["Cement", "Ordinary Portland, Portland Slag, Portland Pozzolana and Composite cement under brands such as Concretax and Supramax."],
    ["Ready-Mix Concrete (RMX)", "Nearly 45 plants pan-India under Concretax, QuickMix and Z-Con, supplying landmark projects and metro rail."],
    ["Modern Building Materials", "Construction chemicals, tile adhesives, wall putty and dry-mix mortar, sold as Zero X and Quickmix."],
  ],
  role: "You are the Executive Manager, Manufacturing for Ready-Mix Concrete. You oversee production and delivery across two plants, ensuring efficiency, safety and compliance.",
  items: [
    {
      s: "Scenario 1",
      h: "A change in internal reporting requires your team to switch to a new performance-tracking tool. The deadline is one week away, but the team is unfamiliar with the software. Daily production reports must continue without delay.",
      q: "How would you make sure your team adapts to the change effectively?",
      o: [
        "Allow the team to learn informally through trial and error.",
        "Familiarise yourself with the tool and give the team basic training. Adjust task priorities temporarily.",
        "Assess the impact, arrange training sessions and provide resources. Re-prioritise tasks to keep disruption minimal.",
        "Ignore the new process and make only superficial adjustments.",
        "Let the team adjust at their own pace, delaying some reporting tasks.",
      ],
    },
    {
      s: "Scenario 2",
      h: "A key mixer at the RMX plant breaks down during peak hours, cutting output capacity by 30%. Repairs will take at least 48 hours. The company has committed 1,000 m³ of concrete to two major clients this week.",
      q: "How would you make sure production targets are achieved?",
      o: [
        "Reallocate workloads to operational mixers, expedite repairs with maintenance, share a plan with the team and consider outsourcing 10% of production.",
        "Take no action and miss the weekly targets.",
        "Wait for repairs before resuming production.",
        "Devise a temporary workaround for partial production and plan additional shifts to recover the shortfall.",
        "Pause operations to avoid wear on other equipment and wait for instructions.",
      ],
    },
    {
      s: "Scenario 3",
      h: "Messe's operations head proposes adopting their Argentinian batching standard across both plants within a month. Your supervisors feel the standard ignores local aggregate quality.",
      q: "What is your best course of action?",
      o: [
        "Run a two-week pilot at one plant, compare quality data with Messe's team, and adapt the standard before rollout.",
        "Adopt the standard immediately as the JV partner requested it.",
        "Reject the proposal, citing local conditions.",
        "Ask supervisors to implement it and report problems later.",
        "Escalate the disagreement to the CEO.",
      ],
    },
    {
      s: "Scenario 4",
      h: "A metro rail client complains that two recent deliveries arrived 90 minutes late, delaying a pour. They threaten to move 20% of volume to a competitor.",
      q: "What would you do first?",
      o: [
        "Call the client's site head the same day, acknowledge the delay, and share the root cause and a dated fix.",
        "Offer a price discount on the next order.",
        "Ask the logistics team to write an explanation letter.",
        "Wait for the monthly review meeting.",
        "Blame the traffic situation and move on.",
      ],
    },
    {
      s: "Scenario 5",
      h: "Your best shift supervisor has been missing safety briefings. Output on his shift is the highest across both plants.",
      q: "How would you handle this?",
      o: [
        "Speak to him privately, restate that safety is non-negotiable, understand the blocker and agree a clear expectation.",
        "Overlook it as his results are excellent.",
        "Issue a written warning without discussion.",
        "Ask another supervisor to run his briefings.",
        "Raise it in the next team meeting so everyone hears it.",
      ],
    },
    {
      s: "Scenario 6",
      h: "Finance asks every plant to cut discretionary spend by 15% this quarter. You had planned a preventive-maintenance overhaul that would reduce breakdowns next year.",
      q: "What would you do?",
      o: [
        "Build a short business case on breakdown costs avoided, propose phasing the overhaul, and find the 15% elsewhere.",
        "Cancel the overhaul to meet the target.",
        "Go ahead with the overhaul and exceed the budget.",
        "Cut training spend entirely instead.",
        "Ask Finance to exempt your plants without a proposal.",
      ],
    },
  ],
  memo: "Write a one-page recommendation to the Head of RMX on how your two plants should recover from the mixer breakdown and protect client commitments over the next quarter. Include priorities, risks and how you will bring your team along.",
};

export const INBASKET = {
  profile:
    "You are Mr. Rajeev Sharma, President – Special Projects for the Evergreen group of companies. You and your team act as the internal consulting unit for large, complex projects. You report directly to the MD & CEO.",
  scenario: [
    "On Tuesday 16 September, Mr. Sanjit Kumar, President of the IRIS city development project in Krakozhia, was suddenly taken ill and rushed to hospital.",
    "On the night of 17 September, the MD called to say Sanjit will be unable to return for some time. You will lead the project from Saturday 20 September and handle the critical items in Sanjit's inbox.",
    "You have 120 minutes before you leave for the airport for a week-long conference in Barcelona, where you cannot be contacted.",
    "You will be back in the office on Monday 29 September.",
  ],
  actions: ["Handle personally now", "Delegate with instructions", "Schedule a meeting after 29 Sep", "Request more information", "Forward for information only", "No action needed"],
  team: ["Anita Desai, Project Director", "Kiran Rao, Finance Controller", "Vivek Nanda, Head of Procurement", "Sunil Paul, HR Business Partner", "Rekha Iyer, Executive Assistant"],
  mails: [
    { id: 1, from: "Ramakrishna Arun", role: "MD & CEO, Evergreen", time: "17 Sep, 22:40", sub: "Taking over IRIS – what I need by Monday", body: ["Rajeev,", "Thank you for stepping in at such short notice. The Krakozhia government delegation visits the IRIS site on 24 September. I need a named lead to host them and a one-page status note in my inbox before you leave.", "The board is anxious about the 6-week slippage on Phase 2. Please tell me who will own the recovery plan while you are away.", "Arun"], att: null },
    { id: 2, from: "Kiran Rao", role: "Finance Controller", time: "17 Sep, 18:05", sub: "URGENT: Contractor payment of 4.2 Cr due 19 Sep", body: ["Sanjit had asked me to hold the milestone payment to Bhavani Constructions because of quality issues on the podium slab. The contract says we must pay by 19 September or face a 2% penalty and possible work stoppage.", "I need a decision: release, part-release against a bank guarantee, or hold and dispute formally."], att: "Bhavani_QA_report.pdf" },
    { id: 3, from: "Rekha Iyer", role: "Executive Assistant", time: "18 Sep, 08:10", sub: "Your diary for 20–29 Sep", body: ["I have moved your internal reviews. Two items still clash: the IRIS steering committee (23 Sep) and the Krakozhia delegation visit (24 Sep) both need a senior Evergreen host.", "Also, the Barcelona organisers want your final slides by tonight."], att: null },
    { id: 4, from: "Anita Desai", role: "Project Director, IRIS", time: "17 Sep, 16:30", sub: "Phase 2 recovery options", body: ["We are six weeks behind on Phase 2. I have three options: add a second shift (cost +8%), re-sequence the utility works (saves 3 weeks, needs municipal approval), or accept the delay and renegotiate milestones.", "I can lead whichever you choose, but I need authority to sign variations up to 50 lakh."], att: "Phase2_options.xlsx" },
    { id: 5, from: "Sunil Paul", role: "HR Business Partner", time: "17 Sep, 12:15", sub: "Site engineer grievance", body: ["Twelve site engineers have written jointly about unpaid overtime for August. They say they will stop weekend work from this Saturday unless it is resolved.", "Sanjit was due to meet them this week."], att: null },
    { id: 6, from: "Vivek Nanda", role: "Head of Procurement", time: "16 Sep, 19:20", sub: "Steel price lock – offer expires 22 Sep", body: ["Our supplier has offered to lock steel prices for six months at today's rate if we sign by 22 September. Prices are forecast to rise 6–9%.", "Sanjit had not decided. The commitment is about 18 Cr."], att: "Steel_offer.pdf" },
    { id: 7, from: "Krakozhia Liaison Office", role: "Government of Krakozhia", time: "18 Sep, 07:55", sub: "Delegation visit – protocol requirements", body: ["Please confirm the name and designation of the Evergreen host for the 24 September visit, the site safety briefing arrangements and the list of attendees by 20 September."], att: null },
    { id: 8, from: "Corporate Communications", role: "Evergreen", time: "17 Sep, 15:00", sub: "Press query on Sanjit Kumar's health", body: ["A business daily has asked whether IRIS leadership is changing. We need an approved holding statement today."], att: null },
    { id: 9, from: "Facilities", role: "Evergreen HQ", time: "16 Sep, 11:00", sub: "Parking allocation for Special Projects", body: ["Please confirm whether your team needs two additional parking spaces from October."], att: null },
    { id: 10, from: "Alumni Association", role: "IIT Kharagpur", time: "15 Sep, 09:30", sub: "Invitation: Annual alumni dinner, 27 Sep", body: ["We would be delighted if you could attend our annual dinner and say a few words."], att: null },
  ],
};

export const SIM = {
  kpis: [
    { id: "out", name: "Output", unit: "m³ / week", v: 5200, inv: false },
    { id: "cost", name: "Cost per m³", unit: "₹", v: 4380, inv: true },
    { id: "mor", name: "Team morale", unit: "/ 100", v: 62, inv: false },
    { id: "nps", name: "Client satisfaction", unit: "/ 100", v: 58, inv: false },
  ],
  levers: [
    { id: "maint", name: "Preventive maintenance", unit: "% of budget", min: 0, max: 30, v: 10 },
    { id: "shift", name: "Extra shifts", unit: "per week", min: 0, max: 6, v: 1 },
    { id: "train", name: "Operator training", unit: "hours / person", min: 0, max: 20, v: 4 },
    { id: "out", name: "Outsourced volume", unit: "% of demand", min: 0, max: 25, v: 0 },
    { id: "price", name: "Price change", unit: "%", min: -5, max: 8, v: 0 },
  ],
  events: [
    "A key mixer breaks down; capacity drops 30% for two days.",
    "A metro client doubles its order if you can hold delivery times.",
    "Cement input costs rise 6%.",
    "Two senior operators are poached by a competitor.",
  ],
};

export type ChatMsg = { who: "ai" | "me"; t: string };

export const AIBEI: ChatMsg[] = [
  { who: "ai", t: "Hi Ananya, I'm Sia. Thanks for making time today. We'll talk about four real situations from your work, and I'll ask follow-up questions as we go. There are no trick questions. Ready?" },
  { who: "me", t: "Yes, ready." },
  { who: "ai", t: "Great. Tell me about a time you had to get your team to change the way they worked, when not everyone was on board." },
  { who: "me", t: "Last year we moved our batching plant from manual logs to a digital dispatch system. Two senior operators refused to use it and kept filling paper sheets, which created duplicate records." },
  { who: "ai", t: "That sounds frustrating. What did you personally do about the two operators?" },
  { who: "me", t: "I sat with each of them on a night shift to see where the system slowed them down. The tablet in the control room was too far from the panel. We moved it and I asked one of them to train the new joiners." },
  { who: "ai", t: "Moving the tablet is a practical fix. What changed as a result, and how did you know?" },
];

export const AIRP: ChatMsg[] = [
  { who: "ai", t: "Ananya, I'll be direct. This is the third late delivery this month. My slab pour on Tower B was delayed two hours yesterday. My MD is asking me why we still work with Everstone." },
  { who: "me", t: "Mr. Menon, I understand, and I'm sorry about Tower B. A two-hour delay on a pour is serious. Can I take you through what happened and what we are changing from tomorrow?" },
  { who: "ai", t: "I've heard explanations before. What I need is a guarantee. Can you guarantee this won't happen again?" },
];

export const AI_FOLLOW = [
  "Thanks, that's helpful. What was the hardest part for you personally, and how did you handle it?",
  "If you faced the same situation again, what would you do differently?",
  "Let's move to the next topic. Tell me about a time you had to deliver results under a tight deadline with limited resources.",
];

export const RP_FOLLOW = [
  "Fine. But what exactly changes tomorrow? Give me something concrete I can take to my MD.",
  "And if a mixer breaks down again? I can't have my crew standing around.",
  "Alright. Send me that in writing today, and I want a weekly call for the next month.",
];

/* ---------------- Assessor ---------------- */

export type QueueItem = { id: string; p: string; pid: string; tool: ToolId; kind: "case" | "inbasket" | "ai"; what: string; due: string; st: string; tone: "warn" | "info" | "bad" | "neutral" };

export const QUEUE: QueueItem[] = [
  { id: "q-1041", p: "Ananya Rao", pid: "P-1241", tool: "case", kind: "case", what: "Case study memo", due: "Today", st: "Ready to score", tone: "warn" },
  { id: "q-1042", p: "Ananya Rao", pid: "P-1241", tool: "aibei", kind: "ai", what: "AI-led BEI review", due: "Today", st: "AI scored · needs review", tone: "info" },
  { id: "q-1043", p: "Ananya Rao", pid: "P-1241", tool: "inbasket", kind: "inbasket", what: "In-basket open responses", due: "13 Oct", st: "Ready to score", tone: "warn" },
  { id: "q-1044", p: "Rohan Mehta", pid: "P-1242", tool: "case", kind: "case", what: "Case study memo", due: "13 Oct", st: "Ready to score", tone: "warn" },
  { id: "q-1045", p: "Kavya Nair", pid: "P-1243", tool: "airp", kind: "ai", what: "AI role play review", due: "13 Oct", st: "Low AI confidence", tone: "bad" },
  { id: "q-1046", p: "Vikram Singh", pid: "P-1244", tool: "inbasket", kind: "inbasket", what: "In-basket open responses", due: "14 Oct", st: "In progress", tone: "neutral" },
  { id: "q-1047", p: "Ishita Bose", pid: "P-1247", tool: "case", kind: "case", what: "Case study memo", due: "14 Oct", st: "Ready to score", tone: "warn" },
];

export type Session = { id: string; day: string; t: string; p: string; pid: string; tool: string; with: string; st: string; state: "live" | "upcoming" | "done" | "warn"; client: string };

export const SESSIONS: Session[] = [
  { id: "s-2201", day: "Today", t: "10:30", p: "Manoj Kumar", pid: "P-1262", tool: "BEI (live)", with: "You + Rahul Khanna", st: "Starts in 25 min", state: "live", client: "Deloitte" },
  { id: "s-2202", day: "Today", t: "14:00", p: "Aisha Fernandes", pid: "P-1263", tool: "Role Play", with: "You + Arjun Menon (role-player)", st: "Scheduled", state: "upcoming", client: "Deloitte" },
  { id: "s-2203", day: "Today", t: "16:30", p: "Rahul Bhat", pid: "P-1264", tool: "BEI (live)", with: "You", st: "Overdue on online tools", state: "warn", client: "Deloitte" },
  { id: "s-2204", day: "Tue 13 Oct", t: "11:00", p: "Leena Joshi", pid: "NW-1003", tool: "Role Play", with: "You + Arjun Menon", st: "Scheduled", state: "upcoming", client: "Northwind" },
  { id: "s-2205", day: "Wed 14 Oct", t: "09:30", p: "Omar Siddiqui", pid: "NW-1006", tool: "BEI (live)", with: "You", st: "Scheduled", state: "upcoming", client: "Northwind" },
  { id: "s-2190", day: "Fri 9 Oct", t: "15:00", p: "Ananya Rao", pid: "P-1241", tool: "BEI (live)", with: "You + Rahul Khanna", st: "Scored", state: "done", client: "Deloitte" },
  { id: "s-2186", day: "Tue 6 Oct", t: "11:00", p: "Ananya Rao", pid: "P-1241", tool: "Role Play", with: "You + Arjun Menon", st: "Scored · flagged", state: "done", client: "Deloitte" },
];

export const AI_SCORES = [
  {
    c: "LP" as CompetencyId,
    v: 3.0,
    conf: 4,
    why: "Gives a concrete example of addressing resistance, with a specific personal action (sitting with operators on night shift). Limited evidence of ongoing coaching.",
    ev: ["I sat with each of them on a night shift to see where the system slowed them down.", "asked one of them to train the new joiners"],
  },
  {
    c: "SM" as CompetencyId,
    v: 3.4,
    conf: 2,
    why: "Some evidence of managing upward, but examples are brief and the probing did not surface how she handled the plant head's objection.",
    ev: ["I got the plant head to agree to a two-week trial"],
  },
  {
    c: "AC" as CompetencyId,
    v: 3.8,
    conf: 4,
    why: "Reframes the rollout as a practical problem and adapts the physical set-up. Shows openness to change and helps others adopt it.",
    ev: ["The tablet in the control room was too far from the panel. We moved it"],
  },
];
