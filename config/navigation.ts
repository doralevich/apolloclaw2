import type { LucideIcon } from "lucide-react";
import {
  Building2, GraduationCap, Home,
  Phone, Scale, ShieldCheck, Stethoscope, TrendingUp, User, UserSearch,
  Wallet,
} from "lucide-react";

// Single source of truth for the agent list. Lives here rather than in Navbar.tsx because the
// home page, /ai-agents and the footer render the same list, and they must not drift apart. There
// was an Industries list beside it until David took the last of it off (Dec 25 2026); its pages stay
// live, reached from the related links on the use case pages, the blog and /enterprise.

export type NavItem = {
  label: string;
  description: string;
  to: string;
  Icon: LucideIcon;
  /** Keys agentBrand() in lib/agentBrand.ts, so a card or tile can take the agent's own colour
   *  instead of ApolloClaw red. Without one, the card shows the
   *  icon instead of a robot. */
  agentTypeId?: string;
  /** `to` leaves ApolloClaw, so the link opens in a new tab.
   *
   *  One agent is sold on its own property rather than here (The College Agent), and a nav row
   *  that navigates away from the site you are browsing is a row that loses you the site. Set
   *  this and every renderer adds target and rel from `externalLinkProps` below. */
  external?: boolean;
  /** Overrides FleetGrid's footer text ("Explore →" / "Visit the site →"), for a roster whose
   *  cards do something other than open a page about the agent. (The retired /agent-invite
   *  picker set it to "Start →"; nothing sets it today.) */
  cta?: string;
};

/** What an external nav row adds to its anchor. One object because AGENTS renders in three
 *  places - the navbar flyout, the mobile sheet and the home grid - and a new tab that only
 *  opens in two of them is worse than one that opens in none. */
export const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

// Agents: the product family, named the way each one is actually sold. "The CFO Agent" is what
// the site, the funnel and the invoice all call it, so the nav calling it "CFO" made the menu
// read as a list of job titles rather than a list of things you can buy.
//
// Renamed from DEPARTMENTS at David's call, along with the flyout's label.
//
// Real Estate points at /industries/real-estate, because there is no /ai-agents/real-estate.
export const AGENTS: NavItem[] = [
  { label: "The CEO Agent", agentTypeId: "ceo", Icon: Building2, to: "/ai-agents/ceo", description: "Pull reports, track KPIs, and prep board decks, brief you before every meeting." },
  { label: "The CFO Agent", agentTypeId: "cfo", Icon: Wallet, to: "/ai-agents/cfo", description: "Categorize expenses, reconcile payouts, and chase invoices, prep reports for close." },
  { label: "The Sales Agent", agentTypeId: "sales", Icon: TrendingUp, to: "/ai-agents/sales", description: "Qualify leads, draft follow-ups, and book meetings, keep the pipeline moving." },
  // THE MARKETING AGENT IS NOT HERE, David's call. /ai-agents/marketing is deleted, so this row
  // and the footer's would have led to a 404 - the one thing worse than no link.
  //
  // ONLY THE PAGE WENT. The marketing agent TYPE is untouched in config/agent-types.ts: still
  // available, still `internal` so only a platform admin sees its card, still with its persona
  // (config/personas.ts), its intake (lib/marketingIntake.ts and MARKETING_BRANCH in
  // OnboardingForm), its /build/marketing funnel and its /agent-invite/marketing route. Nothing
  // about selling or provisioning one changed; what went is the public page arguing for it.
  { label: "The Recruiting Agent", agentTypeId: "recruiting", Icon: UserSearch, to: "/ai-agents/recruiting", description: "Screen candidates, schedule interviews, and send offers, run onboarding." },
  // THESE THREE POINT AT THEIR INDUSTRIES PAGE, and that is not a shortcut - it is where each
  // agent's page already lives. /industries/law-firms is titled "Law Agent", /industries/insurance
  // is "AI Insurance Agent", /industries/medical-practices is "Medical AI Agent"; all three are
  // ~280-line AgentHero pages, the same shape as any /ai-agents/* one. Building an /ai-agents/
  // twin for each would have been a second page competing with the first for the same query.
  //
  // Same precedent as The Real Estate Agent below, which has pointed at its Industries page for
  // exactly this reason since there was no /ai-agents/real-estate.
  { label: "The Law Agent", agentTypeId: "legal", Icon: Scale, to: "/industries/law-firms", description: "Draft from your templates, redline what comes in, and never let a renewal date slip." },
  { label: "The Insurance Agent", agentTypeId: "insurance", Icon: ShieldCheck, to: "/industries/insurance", description: "Track renewals, chase quotes and claims, and compare policies side by side, stopping where a licensed professional takes over." },
  { label: "The Medical Agent", agentTypeId: "medical", Icon: Stethoscope, to: "/industries/medical-practices", description: "Keep the schedule full, chase referrals and authorizations, and answer what a front desk answers all day." },
  { label: "The Real Estate Agent", agentTypeId: "realestate", Icon: Home, to: "/industries/real-estate", description: "Lead follow-up in minutes, showings scheduled, and listings drafted for you." },
  { label: "The Personal Agent", agentTypeId: "personal", Icon: User, to: "/ai-agents/personal-assistant", description: "Run your inbox, calendar, research, and follow-ups, so your attention stays on the work only you can do." },
  // Out of the old Industries list and in with the agents (David, Dec 25 2026: "keep AI receptionist
  // options out there"). It has no robot of its own yet (lib/agentBrand.ts).
  { label: "The AI Receptionist", agentTypeId: "receptionist", Icon: Phone, to: "/ai-agents/receptionist", description: "Answer calls, route messages, and book appointments, keep the front line covered." },
  // LAST, AND THE ONLY ONE THAT LEAVES. The College Agent is sold, built and provisioned on its
  // own property (agent-types.ts: externalUrl, and nothing in this app ever creates one), so the
  // row goes to the site that actually sells it rather than to a page here that would have to
  // hand people off anyway. New tab, because a dropdown row should not cost you the site you
  // were browsing.
  { label: "The College Agent", agentTypeId: "college", Icon: GraduationCap, to: "https://thecollegeagent.ai", external: true, description: "Essays, deadlines, applications and scholarships, kept straight through the whole of senior year." },
];
