import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  Bot,
  CheckCircle2,
  Contact,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  Lock,
  Puzzle,
  ReceiptText,
  type LucideIcon,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { BodyLarge, BracketLabel, H2, RED, Section, SoftLink, TAN, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";
import { faqEntities, type Faq } from "@/config/faqs";
import { OG_IMAGES, ORG_REF } from "@/lib/seo";

// Custom Software (David, Dec 25 2026): software we build for clients, not agents. Three kinds
// to start, all for law firms: case management, billing and CRM. Those client builds are still
// in progress, so they show here as "In Progress" with no firm names and no numbers; each gets a
// full write-up once it is live and the firm approves it. The in-house section is the proof we
// can point to today: the platform, billing and Command Center in this repository are software we
// built and run ourselves. Everything it says is true of this codebase. The sitewide PreFooter
// closes the page with the discovery-call CTA.

const SITE = "https://apolloclaw.ai";
const URL = `${SITE}/custom-software`;
const TITLE = "Custom Software Development for Law Firms | Apollo Claw";
const DESCRIPTION =
  "Apollo Claw builds custom software for law firms and growing businesses: case management systems, billing software and CRMs, built around how your team works and connected to your AI agent.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: OG_IMAGES, title: TITLE, description: DESCRIPTION, url: URL, type: "website" },
};

const BORDER = "1px solid rgba(11,23,41,0.1)";

const BUILDS: { Icon: LucideIcon; title: string; body: string; points: string[] }[] = [
  {
    Icon: FolderKanban,
    title: "Case Management Systems",
    body: "Matters, deadlines, documents and client contacts in one place, organized the way your practice runs.",
    points: ["Matter intake and conflict checks", "Deadline and court date tracking", "Documents filed to each matter", "Status updates for every client"],
  },
  {
    Icon: ReceiptText,
    title: "Billing Software",
    body: "Time capture, invoices and payment follow-up that match how your firm bills.",
    points: ["Time captured as the work happens", "Invoices from your rates and billing rules", "Retainer balances tracked per matter", "Payment links and reminders"],
  },
  {
    Icon: Contact,
    title: "CRM and Client Pipelines",
    body: "Leads, referrals and client relationships in a pipeline built around your intake.",
    points: ["Every web form and call in one pipeline", "Referral sources tracked", "Follow-up tasks assigned automatically", "Reports on what brings clients in"],
  },
];

const IN_PROGRESS: { sector: string; title: string; body: string }[] = [
  {
    sector: "Case Management",
    title: "A Case Management System",
    body: "Matters, deadlines and documents in one system the whole firm works from, with the firm's agent drafting client updates from each matter.",
  },
  {
    sector: "Billing",
    title: "Billing Software",
    body: "Time entries, invoices and payment follow-up built around the firm's own billing rules, with unbilled time flagged before month end.",
  },
  {
    sector: "CRM",
    title: "A Client Pipeline",
    body: "Every inquiry, referral and consultation tracked from first contact to signed engagement, with follow-ups that go out on time.",
  },
];

const IN_HOUSE: { Icon: LucideIcon; title: string; body: string }[] = [
  {
    Icon: LayoutDashboard,
    title: "The Apollo Claw Platform",
    body: "The storefront, onboarding and client dashboard every Apollo Claw client uses: agents built online, team seats and invitations, tasks and schedules in one account.",
  },
  {
    Icon: CreditCard,
    title: "Billing and Credits",
    body: "Stripe checkout and subscriptions, with usage credits watched around the clock, low-balance warnings and automatic top-ups.",
  },
  {
    Icon: Contact,
    title: "The Command Center",
    body: "Our own CRM. Every form on this website lands in one sales pipeline, built in place of an off-the-shelf CRM subscription.",
  },
  {
    Icon: Activity,
    title: "Agent Operations",
    body: "The admin tools we run every client agent with: setup, health checks and the alerts that tell us when something needs attention.",
  },
];

const WHY: { Icon: LucideIcon; title: string; body: string }[] = [
  {
    Icon: Puzzle,
    title: "Fits How You Work",
    body: "Built around your workflows, your matter types and your billing rules, instead of a vendor's idea of a typical firm.",
  },
  {
    Icon: Bot,
    title: "Works With Your Agent",
    body: "Your AI agent reads from and writes to the software, so it drafts the client update, flags the unbilled hour and follows up on the lead.",
  },
  {
    Icon: Lock,
    title: "Private and Secure",
    body: "Built to the same standards as every Apollo Claw agent: encrypted, with access limited to the people you approve.",
  },
];

const STEPS: { title: string; body: string }[] = [
  { title: "Discovery Call", body: "We learn how your firm works today and what the software has to do." },
  { title: "Scope and Plan", body: "A written scope with clear milestones, so you know what arrives and when." },
  { title: "Build in Stages", body: "You review working software at each milestone and steer it as it takes shape." },
  { title: "Launch and Support", body: "Your records moved over, your team trained, and ongoing support after launch." },
];

const FAQS: Faq[] = [
  {
    q: "What custom software does Apollo Claw build?",
    a: "Case management systems, billing software and CRMs for law firms and growing businesses, plus the internal tools that connect them. Each one is built around how your team already works and connected to your AI agent.",
  },
  {
    q: "How much does custom software cost?",
    a: "Pricing is scoped per project. We quote the exact figure after the discovery call, once we know what the software has to do.",
  },
  {
    q: "Can you move our records from the system we use now?",
    a: "Yes. Moving your existing matters, contacts and billing history is planned into every build, so your team starts with its records in place.",
  },
  {
    q: "Does the software work with our AI agent?",
    a: "Yes. Your agent reads from and writes to the software, so it can draft a client update from a matter, flag unbilled time or follow up on a lead.",
  },
  {
    q: "Is the software private and secure?",
    a: "Yes. It is built to the same standards as every Apollo Claw agent: encrypted, with access limited to the people you approve.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Custom Software Development",
      serviceType: "Custom Software Development for Law Firms",
      description: DESCRIPTION,
      provider: ORG_REF,
      url: URL,
      areaServed: "United States",
    },
    { "@type": "FAQPage", "@id": `${URL}#faq`, mainEntity: faqEntities(FAQS) },
  ],
};

export default function CustomSoftwarePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        title="Custom Software,"
        titleAccent="Built Around How You Work"
        description="Apollo Claw builds custom software for law firms and growing businesses: case management systems, billing software and CRMs, shaped around your workflows and connected to your AI agent from the first day."
      />

      {/* WHAT WE BUILD - cream */}
      <Section bg={TAN}>
        <div className="mx-auto max-w-7xl text-center">
          <BracketLabel light>What We Build</BracketLabel>
          <H2 light>The Systems Your Firm Runs On.</H2>
          <div className="mt-6">
            <BodyLarge light>
              We build the three systems a law firm depends on every day, and connect each one to the
              agent that works alongside your team.
            </BodyLarge>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-3">
          {BUILDS.map(({ Icon, title, body, points }) => (
            <div key={title} className="flex flex-col rounded-xl bg-white p-7" style={{ border: BORDER }}>
              <Icon size={26} strokeWidth={1.5} aria-hidden style={{ color: RED }} />
              <h3 className="font-heading mt-5 text-[1.15rem] font-bold leading-snug" style={{ color: TAN_INK }}>
                {title}
              </h3>
              <p className="font-body mt-2 text-[15px] leading-[1.65]" style={{ color: TAN_INK_MUTED }}>
                {body}
              </p>
              <ul className="mt-5 space-y-2.5">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <CheckCircle2 size={16} aria-hidden className="mt-0.5 shrink-0" style={{ color: RED }} />
                    <span className="font-body text-[14.5px] leading-[1.55]" style={{ color: TAN_INK_MUTED }}>
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* CASE STUDIES IN PROGRESS - white */}
      <Section bg="#FFFFFF">
        <div className="mx-auto max-w-7xl text-center">
          <BracketLabel light>Case Studies</BracketLabel>
          <H2 light>Builds Underway for Law Firms.</H2>
          <div className="mt-6">
            <BodyLarge light>
              Three law firm systems are in progress now. Each full case study, with results, goes up
              here once the system is live and the firm has approved it.
            </BodyLarge>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-3">
          {IN_PROGRESS.map(({ sector, title, body }) => (
            <div
              key={title}
              className="flex flex-col rounded-2xl p-7"
              style={{ background: TAN, border: BORDER, borderTop: `3px solid ${RED}` }}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
                  {sector}
                </p>
                <span
                  className="font-mono shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]"
                  style={{ background: "#FFFFFF", border: BORDER, color: TAN_INK }}
                >
                  In Progress
                </span>
              </div>
              <h3 className="font-heading mt-4 text-[1.2rem] font-bold leading-snug" style={{ color: TAN_INK }}>
                {title}
              </h3>
              <p className="font-body mt-2 text-[15px] leading-[1.65]" style={{ color: TAN_INK_MUTED }}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* IN-HOUSE - cream */}
      <Section bg={TAN}>
        <div className="mx-auto max-w-7xl text-center">
          <BracketLabel light>Built In-House</BracketLabel>
          <H2 light>We Run Our Own Business on Software We Built.</H2>
          <div className="mt-6">
            <BodyLarge light>
              The team that builds your software built the systems Apollo Claw runs on, and runs them
              every day.
            </BodyLarge>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2">
          {IN_HOUSE.map(({ Icon, title, body }) => (
            <div key={title} className="flex items-start gap-5 rounded-xl bg-white p-7" style={{ border: BORDER }}>
              <Icon size={26} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0" style={{ color: RED }} />
              <span className="min-w-0">
                <span className="font-heading block text-[1.15rem] font-bold leading-snug" style={{ color: TAN_INK }}>
                  {title}
                </span>
                <span className="font-body mt-2 block text-[15px] leading-[1.65]" style={{ color: TAN_INK_MUTED }}>
                  {body}
                </span>
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* WHY CUSTOM - white */}
      <Section bg="#FFFFFF">
        <div className="mx-auto max-w-7xl text-center">
          <BracketLabel light>Why Build</BracketLabel>
          <H2 light>Software That Fits the Firm.</H2>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-3">
          {WHY.map(({ Icon, title, body }) => (
            <div key={title} className="rounded-xl p-7" style={{ background: TAN, border: BORDER }}>
              <Icon size={26} strokeWidth={1.5} aria-hidden style={{ color: RED }} />
              <h3 className="font-heading mt-5 text-[1.15rem] font-bold leading-snug" style={{ color: TAN_INK }}>
                {title}
              </h3>
              <p className="font-body mt-2 text-[15px] leading-[1.65]" style={{ color: TAN_INK_MUTED }}>
                {body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <SoftLink light href="/security">
            See How We Keep It Secure →
          </SoftLink>
        </div>
      </Section>

      {/* HOW A BUILD WORKS - cream. Numbered because it is a sequence. */}
      <Section bg={TAN}>
        <div className="mx-auto max-w-7xl text-center">
          <BracketLabel light>How It Works</BracketLabel>
          <H2 light>From Discovery Call to Launch.</H2>
        </div>
        <ol className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ title, body }, i) => (
            <li key={title} className="rounded-xl bg-white p-7" style={{ border: BORDER }}>
              <p className="font-mono text-[12px] font-bold tracking-[0.14em]" style={{ color: RED }}>
                STEP {i + 1}
              </p>
              <h3 className="font-heading mt-3 text-[1.1rem] font-bold leading-snug" style={{ color: TAN_INK }}>
                {title}
              </h3>
              <p className="font-body mt-2 text-[15px] leading-[1.65]" style={{ color: TAN_INK_MUTED }}>
                {body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQ - white. Same words as the FAQPage node above, from the same array. */}
      <Section bg="#FFFFFF">
        <div className="mx-auto max-w-7xl text-center">
          <BracketLabel light>FAQ</BracketLabel>
          <H2 light>Questions About Custom Software.</H2>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-2">
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-xl p-7" style={{ background: TAN, border: BORDER }}>
              <h3 className="font-heading text-base font-bold" style={{ color: TAN_INK }}>
                {f.q}
              </h3>
              <p className="font-body mt-2 text-[15px] leading-[1.65]" style={{ color: TAN_INK_MUTED }}>
                {f.a}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/integrations" className="font-body text-[15px] font-semibold" style={{ color: RED }}>
            See the Tools Your Software Can Connect To →
          </Link>
        </div>
      </Section>
    </>
  );
}
