import { PLAN_SKUS, type PlanSkuId } from "@/lib/pricing/catalog";

// The plans: what each one includes, and how many agents a workspace on it may run.
//
// Approved by David, Oct 4 2026: Solo $49, Team $99, Executive $199 a month, plus Enterprise as
// "Contact us". Prices come from lib/pricing/catalog.ts (PLAN_SKUS, what Stripe sells), so each
// number lives in one place; everything a plan INCLUDES lives here.
//
// Every agent counts: Timmy Turner and the SEO agent living on his instance are two agents,
// whether they share one instance or sit on two. That is how a customer counts them ("2 of 3").
//
// "Team" is 3 agents for ONE owner login, not several users. Multiple users and roles are an
// Enterprise build. Do not use the old working names (Starter, Pro, Business, Basic, Medium,
// Large) anywhere a customer can see.
//
// EXISTING CUSTOMERS ARE GRANDFATHERED. A workspace with no plan recorded is on the "legacy"
// tier: it keeps the price it pays today ($249, or $189 for the four on the retired line), its
// agents, and the seat flow it already has. Only checkout records a plan, so nothing here can
// reprice anyone by accident (workspace_agent_plans, migration 0033).

export type PlanId = "solo" | "team" | "executive" | CollegePlanId;

/** The student plans, sold only through the College Agent's funnel (see COLLEGE_PLANS). */
export type CollegePlanId = "college_essentials" | "college_plus" | "college_pro";

export interface AgentTier {
  /** Stored against the workspace. Never rename an id that is in use; change the label. */
  id: PlanId | "legacy";
  label: string;
  /** One line under the name on the pricing card. */
  tagline: string;
  /** Agents included, the main one counted. */
  agents: number;
  /** How the card says it: "3 agents, 1 owner". Every plan is one owner login (David, Oct 4
   *  2026: "it should be consistent"); several users are an Enterprise build. */
  agentsText: string;
  /** Monthly price in cents; null for the legacy tier, whose price is whatever they pay now. */
  monthlyCents: number | null;
  /** Usage credit included each month, pooled across the plan's agents, in cents. */
  includedCreditCents: number;
  /** Extra agents past the included ones, billed monthly as a quantity; null when not offered. */
  addOn: { sku: PlanSkuId; monthlyCents: number; creditCents: number } | null;
  /** The most agents the plan can hold, add-ons included; null for no hard cap. */
  maxAgents: number | null;
  /** At this many agents, suggest the next plan up (it is cheaper by then). */
  upgradeAt: number | null;
  /** Chat channels the plan can connect (config/channels.ts ids). */
  channels: readonly string[];
  channelsText: string;
  supportText: string;
  /** The one plain phrase about usage the public page may carry. */
  usageText: string;
  /** Short plain-English feature list for the card. */
  features: readonly string[];
  /** The Stripe subscription this plan sells; null for legacy. */
  sku: PlanSkuId | null;
  /** On the pricing page and in checkout. */
  onSale: boolean;
  /** The card the page highlights. */
  featured?: boolean;
}

export const PLANS: readonly AgentTier[] = [
  {
    id: "solo",
    label: "Solo",
    tagline: "One agent working for you, built around your business.",
    agents: 1,
    agentsText: "1 agent, 1 owner",
    monthlyCents: PLAN_SKUS.solo.amountCents,
    // $10 of usage a month, managed like the other plans (David, Oct 4 2026: "remove key support
    // for solo, keep it like the others"). The brief had Solo on the customer's own AI key with no
    // credit; it now runs on managed usage instead.
    includedCreditCents: 1000,
    // Extra agents share the plan's $10. By the third agent ($97) Team is the better buy.
    addOn: { sku: "solo_addon", monthlyCents: PLAN_SKUS.solo_addon.amountCents, creditCents: 0 },
    maxAgents: null,
    upgradeAt: 3,
    channels: ["telegram"],
    channelsText: "Telegram",
    supportText: "Email support",
    usageText: "AI usage included",
    features: ["An agent built around your business", "Hosting and updates included", "Connects to your apps"],
    sku: "solo",
    onSale: true,
  },
  {
    id: "team",
    label: "Team",
    tagline: "A small team of agents, each with its own job.",
    agents: 3,
    agentsText: "3 agents, 1 owner",
    monthlyCents: PLAN_SKUS.team.amountCents,
    includedCreditCents: 2500,
    addOn: { sku: "team_addon", monthlyCents: PLAN_SKUS.team_addon.amountCents, creditCents: 500 },
    maxAgents: null,
    upgradeAt: 6,
    channels: ["telegram", "slack"],
    channelsText: "Telegram and Slack",
    supportText: "Email support",
    usageText: "AI usage included",
    features: [
      "Three agents built around your business",
      "Agents that hand work to each other",
      "Hosting and updates included",
      "Connects to your apps",
    ],
    sku: "team",
    onSale: true,
    featured: true,
  },
  {
    id: "executive",
    label: "Executive",
    tagline: "A full bench of agents running your operation.",
    agents: 10,
    agentsText: "10 agents, 1 owner",
    monthlyCents: PLAN_SKUS.executive.amountCents,
    includedCreditCents: 6000,
    addOn: null,
    maxAgents: 10,
    upgradeAt: null,
    channels: ["telegram", "slack", "whatsapp"],
    channelsText: "Telegram, Slack and WhatsApp",
    supportText: "Priority email support",
    usageText: "AI usage included",
    features: [
      "Ten agents built around your business",
      "Agents that hand work to each other",
      "Hosting and updates included",
      "Connects to your apps",
    ],
    sku: "executive",
    onSale: true,
  },
];

/** A customer from before the plans: their own price, their own agents, untouched. */
export const LEGACY_TIER: AgentTier = {
  id: "legacy",
  label: "Your current plan",
  tagline: "",
  agents: 1,
  agentsText: "",
  monthlyCents: null,
  includedCreditCents: 0,
  addOn: null,
  maxAgents: null,
  upgradeAt: null,
  channels: ["telegram", "slack", "whatsapp"],
  channelsText: "",
  supportText: "",
  usageText: "",
  features: [],
  sku: null,
  onSale: false,
};

/** The plans a customer can buy today, in page order. */
export const PLANS_ON_SALE: readonly AgentTier[] = PLANS.filter((p) => p.onSale);

// ─── The student plans ────────────────────────────────────────────────────────
//
// Essentials $25, Plus $50, Pro $100 a month: the three tiers thecollegeagent.ai sold, carried
// over unchanged when the college agent started selling through this checkout (David, Nov 5
// 2026: "Pricing yes"). Every tier is the same private agent for one student; what moves is
// the monthly AI allowance, $5, $15 and $40, which is what the college site's own plan file
// gave them (lib/pricing/intro-cutoff.ts there) and what planCapMicros puts on the box.
//
// NOT IN `PLANS`, on purpose. PLANS_ON_SALE feeds /pricing, /create-an-agent, the terms page
// and the dashboard's upgrade cards, all of which are for business customers; a student plan on
// any of them is a card for the wrong buyer. These are reached only through plansForAgentType,
// which the paywall and the checkout route ask with the agent being built. They still sit in
// AGENT_TIERS so agentTier() resolves a student workspace's plan everywhere a plan is read.
//
// Telegram only, one agent, no add-ons, no upgrade nudge: a student does not run a bench.
const STUDENT_PLAN = {
  agents: 1,
  agentsText: "Your own private agent",
  addOn: null,
  maxAgents: 1,
  upgradeAt: null,
  channels: ["telegram"],
  channelsText: "Telegram",
  supportText: "Email support",
  onSale: true,
} as const;

export const COLLEGE_PLANS: readonly AgentTier[] = [
  {
    ...STUDENT_PLAN,
    id: "college_essentials",
    label: "Essentials",
    tagline: "For staying on top of classes and deadlines.",
    monthlyCents: PLAN_SKUS.college_essentials.amountCents,
    includedCreditCents: 500,
    usageText: "Everyday AI usage included",
    features: ["Deadlines, planning and study schedules", "Email drafts in your voice", "Hosting and updates included"],
    sku: "college_essentials",
  },
  {
    ...STUDENT_PLAN,
    id: "college_plus",
    label: "Plus",
    tagline: "For students who lean on their agent every day.",
    monthlyCents: PLAN_SKUS.college_plus.amountCents,
    includedCreditCents: 1500,
    usageText: "Three times the AI usage of Essentials",
    features: ["Everything in Essentials", "Room for daily check-ins and long study sessions", "Internship and job search, start to finish"],
    sku: "college_plus",
    featured: true,
  },
  {
    ...STUDENT_PLAN,
    id: "college_pro",
    label: "Pro",
    tagline: "For heavy research, long papers, and big semesters.",
    monthlyCents: PLAN_SKUS.college_pro.amountCents,
    includedCreditCents: 4000,
    usageText: "Eight times the AI usage of Essentials",
    features: ["Everything in Plus", "Built for research-heavy majors and thesis years", "Priority email support"],
    sku: "college_pro",
  },
];

/** The plans on the table for an agent being bought: the student plans for the College Agent,
 *  the business plans for everything else. */
export function plansForAgentType(agentTypeId: string | null | undefined): readonly AgentTier[] {
  return agentTypeId === "college" ? COLLEGE_PLANS : PLANS_ON_SALE;
}

/** The other plans a workspace on `tier` could move to: the rest of whichever family the tier
 *  belongs to. A student is never offered Team, and a business is never offered Plus. */
export function plansBeside(tier: AgentTier): readonly AgentTier[] {
  const family = COLLEGE_PLANS.some((p) => p.id === tier.id) ? COLLEGE_PLANS : PLANS_ON_SALE;
  return family.filter((p) => p.id !== tier.id);
}

/** The one answer to "how much does it cost" on the public site: every FAQ that asks (the
 *  industry and agent pages, /faq) and the cost sections on /how-it-works and
 *  /ai-agent-for-business (components/PricingAnswer.tsx). Plain server-rendered text, so a crawler
 *  without JavaScript reads it.
 *
 *  Dec 21, 2026, the AEO brief David approved: "starts at $5K" where an answer needs a figure,
 *  then the shape of the price, and the call as the next step rather than the only answer. This
 *  reverses Nov 12's "no pricing anywhere" for this one sentence; to go back to no figure, delete
 *  the first sentence. /llms.txt carries no price. */
export const PRICING_FAQ_ANSWER = `Custom agents start at $5K. Pricing is custom per engagement: a one-time setup plus a flat monthly rate, month to month after launch, with monitoring and support included. We quote the exact figure on the discovery call.`;

/** Every tier Super Admin can put a workspace on: the plans, the student plans, and back to
 *  legacy. */
export const AGENT_TIERS: readonly AgentTier[] = [LEGACY_TIER, ...PLANS, ...COLLEGE_PLANS];

/** Enterprise: never a published price. (The "starting at" private-server figure that sat here
 *  was unused and came out Nov 12 2026, when David ruled no pricing on public pages.) */
export const ENTERPRISE = {
  label: "Enterprise",
  headline: "Custom corporate builds. Contact us.",
} as const;

/** Where "Upgrade for more agents" goes. */
export const AGENT_UPGRADE_HREF = "/dashboard/settings/plan";

export function agentTier(id: string | null | undefined): AgentTier {
  return AGENT_TIERS.find((t) => t.id === id) ?? LEGACY_TIER;
}

export function isPlanId(id: unknown): id is PlanId {
  return PLANS.some((p) => p.id === id) || COLLEGE_PLANS.some((p) => p.id === id);
}

/** "$99". Whole dollars, as the plans are priced. */
export function dollars(cents: number): string {
  return cents % 100 === 0 ? `$${(cents / 100).toLocaleString("en-US")}` : `$${(cents / 100).toFixed(2)}`;
}

/** "1 agent", "3 agents". */
export function agentsLabel(n: number): string {
  return `${n} agent${n === 1 ? "" : "s"}`;
}

/** What the client gets from /api/workspaces/{id}/agent-plan. */
export interface AgentPlanUsage {
  tier: AgentTier;
  /** The agents the workspace may run: the plan's, plus add-ons, or its own custom number. */
  limit: number;
  /** True when the limit is a per-workspace number rather than the tier's. */
  custom: boolean;
  /** Every agent across the workspace's instances, the main ones included. */
  used: number;
  /** Room on the plan as it stands: adding an agent costs nothing more. */
  canAdd: boolean;
  /** Full, but the plan sells one more agent at this monthly price (cents); null when it does not. */
  addOnCents: number | null;
  /** The plan suggests moving up at this size (Team at 6 agents). */
  suggestUpgrade: boolean;
}
