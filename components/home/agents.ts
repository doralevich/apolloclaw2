import { AGENTS } from "@/config/navigation";
import { agentBrand } from "@/lib/agentBrand";

// The nine agents on the home page, for the rotating hero and the agent cards below it. `line` is
// the card's one-liner and `hero` the sentence beside the large robot. Destinations come from
// AGENTS in config/navigation.ts, so both always go where the menu row goes. This order is the
// order the hero shows them (David, Dec 25 2026: the CEO, then the CFO, then the Medical).
const COPY: { label: string; line: string; hero: string }[] = [
  { label: "The CEO Agent", line: "Briefs you before every meeting.", hero: "Runs your inbox and calendar, tracks every follow-up, and briefs you before every meeting." },
  { label: "The CFO Agent", line: "Has the reports ready for close.", hero: "Watches your cash, follows up on invoices, and has the reports ready for close." },
  { label: "The Medical Agent", line: "Keeps the schedule full.", hero: "Keeps the schedule full, chases referrals, and answers what your front desk answers all day." },
  { label: "The Law Agent", line: "Drafts, redlines and tracks dates.", hero: "Screens intake, drafts from your templates, and keeps every deadline in view." },
  { label: "The Sales Agent", line: "Follows up until it's booked.", hero: "Answers every lead, follows up on schedule, and keeps going until the meeting is booked." },
  { label: "The Insurance Agent", line: "Tracks every renewal.", hero: "Tracks every renewal, chases quotes, and keeps clients posted on their claims." },
  { label: "The Real Estate Agent", line: "Answers leads in minutes.", hero: "Answers leads in minutes, schedules showings, and drafts your listings." },
  { label: "The Recruiting Agent", line: "Screens and schedules candidates.", hero: "Screens candidates, schedules interviews, and keeps every applicant moving." },
  { label: "The Personal Agent", line: "Runs your inbox and calendar.", hero: "Handles your inbox, calendar and research, so your attention stays on what matters." },
];

export type HomeAgent = { label: string; line: string; hero: string; to: string; robot: string };

export const HOME_AGENTS: HomeAgent[] = COPY.map((c) => {
  const agent = AGENTS.find((a) => a.label === c.label);
  if (!agent) throw new Error(`HOME_AGENTS: no AGENTS entry named "${c.label}"`);
  const { robot } = agentBrand(agent.agentTypeId);
  if (!robot) throw new Error(`HOME_AGENTS: no robot for "${c.label}"`);
  return { ...c, to: agent.to, robot };
});
