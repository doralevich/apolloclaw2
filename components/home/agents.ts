import { AGENTS } from "@/config/navigation";
import { agentBrand, onLightCard } from "@/lib/agentBrand";

// The nine agents on the home page cards; /enterprise and /company read the same list. `line` is
// the card's sentence and `ink` its link colour. Destinations come from AGENTS in
// config/navigation.ts, so a card always goes where the menu row goes.
const COPY: { label: string; line: string }[] = [
  { label: "The CEO Agent", line: "Reports, KPIs, and meeting briefs ready before you walk in the room." },
  { label: "The CFO Agent", line: "Expenses categorized, payouts reconciled, and reports ready for close." },
  { label: "The Sales Agent", line: "Qualified leads, timely follow-ups, and a calendar full of booked meetings." },
  { label: "The Recruiting Agent", line: "Candidates screened, interviews scheduled, and onboarding underway." },
  { label: "The Law Agent", line: "Drafts from your own templates, redlines on incoming documents, and every renewal date on track." },
  { label: "The Insurance Agent", line: "Renewals tracked, quotes gathered, and policies compared side by side, ready for your licensed team." },
  { label: "The Medical Agent", line: "A full schedule, referrals and authorizations tracked, and front-desk questions answered." },
  { label: "The Real Estate Agent", line: "Leads followed up in minutes, showings scheduled, and listings drafted." },
  { label: "The Personal Agent", line: "Inbox, calendar, research, and follow-ups handled, so your focus stays on your best work." },
];

export type HomeAgent = { label: string; line: string; to: string; robot: string; ink: string };

export const HOME_AGENTS: HomeAgent[] = COPY.map((c) => {
  const agent = AGENTS.find((a) => a.label === c.label);
  if (!agent) throw new Error(`HOME_AGENTS: no AGENTS entry named "${c.label}"`);
  const { robot, color } = agentBrand(agent.agentTypeId);
  if (!robot) throw new Error(`HOME_AGENTS: no robot for "${c.label}"`);
  return { ...c, to: agent.to, robot, ink: onLightCard(color) };
});
