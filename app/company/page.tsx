import type { Metadata } from "next";
import Link from "next/link";
import FaqLink from "@/components/FaqLink";
import PageDates from "@/components/PageDates";
import PageHero from "@/components/PageHero";
import { HOME_AGENTS } from "@/components/home/agents";
import {
  BodyLarge, H2, HAIRLINE, NAVY, PAPER, PAPER_MUTED, RED, Section, SoftLink, TAN, TAN_INK, TAN_INK_MUTED,
} from "@/components/home/ui";
import { SCHEDULE_CONSULT_CTA, SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import { pageDate } from "@/lib/page-dates";
import { OG_IMAGES, PERSON_REF, breadcrumbJsonLd } from "@/lib/seo";

const URL = "https://apolloclaw.ai/company";
const TITLE = "About Apollo Claw | AI Consulting & Implementation";
const DESCRIPTION =
  "Apollo Claw builds custom, private AI agents for businesses and law firms. Headquartered in Roslyn Heights, NY, serving clients across the United States.";

// The crumb trail is inline because components/seo/Breadcrumbs.tsx leaves one-level pages alone.
const crumbJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", url: "https://apolloclaw.ai/" },
      { name: "About Apollo Claw", url: URL },
    ]),
  ],
};

export const metadata: Metadata = {
  // /about redirects here permanently.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: OG_IMAGES, title: TITLE, description: DESCRIPTION, url: URL },
};

// The five shown under the founder, always labeled as AI (David, Dec 25 2026). A person
// appears on this page only with a real name and role.
const TEAM_AGENTS = ["The CEO Agent", "The CFO Agent", "The Law Agent", "The Medical Agent", "The Sales Agent"].map((label) => {
  const agent = HOME_AGENTS.find((a) => a.label === label);
  if (!agent) throw new Error(`/company: no agent named "${label}"`);
  return agent;
});

const AGENT_POINTS = [
  { title: "It Remembers.", body: "Your clients, your preferences and how you like things done." },
  { title: "It Acts.", body: "It works in the tools you already use and brings you the finished draft to approve." },
  { title: "It Stays Private.", body: "Your data is kept in an environment reserved for you." },
];

const STEPS = [
  { title: "Understand the Business", body: "We learn your workflows, your systems and where the hours go." },
  { title: "Build the Right Agent", body: "We design it around the way you work and connect it to your tools." },
  { title: "Stay With You", body: "We train your team, refine the agent and support you after launch." },
];

// Rebuilt Dec 25 2026 (David). The page described the agent three times, in the opening, "What We
// Make" and "The First Step"; it now does so once. Team members go beside the founder when David
// supplies real names, roles and photos.
export default function CompanyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbJsonLd) }} />
      {/* The AboutPage node, about David's Person node (app/layout.tsx). The visible date is the
          sitewide one at the end of the page. */}
      <PageDates
        url={URL}
        name="About Apollo Claw"
        description={DESCRIPTION}
        type="AboutPage"
        mainEntity={PERSON_REF}
        dateModified={pageDate("/company")}
      />

      <PageHero
        title="The Team Behind"
        titleAccent="Your AI Agent"
        description="Apollo Claw builds custom, private AI agents for businesses and law firms, and looks after them from the first call on."
        cta={{ label: SCHEDULE_CONSULT_CTA, href: SCHEDULE_CONSULT_URL }}
      />

      <Section bg="#FFFFFF">
        <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr] lg:grid-cols-[380px_1fr] md:gap-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/david-oralevich.png"
            alt="David Oralevich, Founder of Apollo Claw"
            className="aspect-square w-full rounded-2xl object-cover object-top"
          />
          <div>
            <H2 light>Thirty Years at the Edge of What&apos;s Next.</H2>
            <div className="mt-5 max-w-[38rem] space-y-4">
              <BodyLarge light>
                David Oralevich launched his first digital agency in the late 1990s, at the dawn of
                e-commerce, and has worked where business meets technology ever since.
              </BodyLarge>
              <BodyLarge light>
                Before ChatGPT became a household name, he was working alongside senior engineers at
                leading AI startups. Apollo Claw puts that experience to work for your business.
              </BodyLarge>
            </div>
            <p className="font-heading mt-7 text-[18px] font-bold" style={{ color: TAN_INK }}>David Oralevich</p>
            <p className="font-body text-[15px]" style={{ color: TAN_INK_MUTED }}>Founder</p>
          </div>
        </div>
      </Section>

      <Section bg={TAN}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <H2 light>And the AI Agents We Build.</H2>
          <SoftLink light href="/ai-agents">See All Agents →</SoftLink>
        </div>
        {/* Phones get one swipeable row with the next robot showing at the edge. */}
        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0">
          {TEAM_AGENTS.map((a) => (
            <li key={a.label} className="w-[58vw] max-w-[260px] shrink-0 snap-start md:w-auto md:max-w-none">
              <Link href={a.to} className="group block" style={{ color: TAN_INK, textDecoration: "none" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.robot}
                  alt=""
                  loading="lazy"
                  className="h-[300px] w-full object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none md:h-[clamp(200px,25vw,320px)]"
                />
                <span className="mt-4 block border-t pt-3" style={{ borderColor: "rgba(11,23,41,0.14)" }}>
                  <span className="font-heading block text-[17px] font-bold leading-[1.25]">{a.label}</span>
                  <span className="font-body mt-1 block text-[14.5px]" style={{ color: TAN_INK_MUTED }}>AI agent</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {AGENT_POINTS.map((p) => (
            <li key={p.title}>
              <h3 className="font-heading text-[19px] font-bold" style={{ color: TAN_INK }}>{p.title}</h3>
              <p className="font-body mt-1 text-[16px] leading-[1.55]" style={{ color: TAN_INK_MUTED }}>{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section bg={NAVY}>
        <H2>How We Work.</H2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="pt-6" style={{ borderTop: `1px solid ${HAIRLINE}` }}>
              <span className="font-heading text-[2.25rem] font-extrabold leading-none" style={{ color: RED }}>{i + 1}</span>
              <h3 className="font-heading mt-4 text-[1.25rem] font-bold" style={{ color: PAPER }}>{s.title}</h3>
              <p className="font-body mt-2 text-[16px] leading-[1.55]" style={{ color: PAPER_MUTED }}>{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <FaqLink group="company" text="Questions before you call?" />
    </>
  );
}
