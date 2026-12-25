import type { Metadata } from "next";
import Link from "next/link";
import PageDates from "@/components/PageDates";
import PageHero from "@/components/PageHero";
import { Proof } from "@/components/home/Proof";
import { BodyLarge, H2, RED, Section, SoftLink, TAN, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";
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

const PRINCIPLES = [
  { title: "You Have the Final Say.", body: "Your agent drafts and prepares. Your people approve what goes out." },
  { title: "Your Data Stays Yours.", body: "Every agent is private and reserved for one client. We never sell or share your information." },
  { title: "We Stay After Launch.", body: "We train your team, then keep refining the agent as your business changes." },
];

// One real person and three AI agents, each labeled as AI. What the agents do comes from David's own
// letter of Dec 14 2026 (Donna and her subagents). Anyone else added here has to be a real person.
const TEAM: { name: string; role: string; body: string; image: string; ai?: true }[] = [
  { name: "David Oralevich", role: "Founder", body: "Leads the company, starting with your discovery call.", image: "/david-oralevich.png" },
  { name: "Donna", role: "AI Chief of Staff", body: "Preps every meeting, drafts the emails and keeps the pipeline current.", image: "/agents/robots/ceo.webp", ai: true },
  { name: "Marketing Agent", role: "AI, Works With Donna", body: "Handles social media, marketing and search.", image: "/agents/robots/sales.webp", ai: true },
  { name: "Technical Agent", role: "AI, Works With Donna", body: "Watches client sites and search rankings overnight.", image: "/agents/robots/cfo.webp", ai: true },
];

const PANELS = [
  {
    title: "Headquartered in Roslyn Heights, New York.",
    body: "We serve New York City, Long Island and businesses across the United States.",
    link: { label: "Contact Us", href: "/contact" },
  },
  {
    title: "Join the Team.",
    body: "We're hiring in engineering, client onboarding and business development.",
    link: { label: "See Open Roles", href: "/careers" },
  },
];

// The company: who does the work, what it stands for, what clients got back, where it is and who it is
// hiring. "How We Work" and the FAQ link came off (David, Dec 25 2026).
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
        <H2 light>We Run on What We Build.</H2>
        <div className="mt-4 max-w-[44rem]">
          <BodyLarge light>
            David leads the company. Donna and her agents keep the work moving every day. They are AI, the same
            kind we build for our clients.
          </BodyLarge>
        </div>
        <ul className="mt-10 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((t) => (
            <li key={t.name}>
              <div className="relative flex h-[300px] items-end justify-center overflow-hidden rounded-2xl" style={{ background: TAN }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.image}
                  alt={t.ai ? "" : "David Oralevich, Founder of Apollo Claw"}
                  className={t.ai ? "h-[90%] w-auto max-w-none" : "size-full object-cover object-top"}
                />
                {t.ai && (
                  <span className="font-heading absolute left-4 top-4 rounded-full px-3 py-1 text-[13px] font-bold text-white" style={{ background: TAN_INK }}>
                    AI Agent
                  </span>
                )}
              </div>
              <h3 className="font-heading mt-5 text-[22px] font-bold leading-[1.2] tracking-tight" style={{ color: TAN_INK }}>{t.name}</h3>
              <p className="font-heading mt-1 text-[15px] font-bold" style={{ color: RED }}>{t.role}</p>
              <p className="font-body mt-2 text-[16px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>{t.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-x-16 gap-y-5 pt-12 md:grid-cols-2" style={{ borderTop: "1px solid #DDDDDD" }}>
          <H2 light>Thirty Years at the Edge of What&apos;s Next.</H2>
          <div className="space-y-4">
            <BodyLarge light>
              David Oralevich launched his first digital agency in the late 1990s, at the dawn of
              e-commerce, and has worked where business meets technology ever since.
            </BodyLarge>
            <BodyLarge light>
              Before ChatGPT became a household name, he was working alongside senior engineers at
              leading AI startups. Apollo Claw puts that experience to work for your business.
            </BodyLarge>
            <SoftLink light href="/podcast">Watch David on the Podcast →</SoftLink>
          </div>
        </div>
      </Section>

      <Section bg={TAN}>
        <H2 light>What We Stand For.</H2>
        <ul className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="pt-6" style={{ borderTop: `3px solid ${RED}` }}>
              <h3 className="font-heading text-[clamp(1.4rem,2vw,1.75rem)] font-bold leading-[1.15] tracking-tight" style={{ color: TAN_INK }}>
                {p.title}
              </h3>
              <p className="font-body mt-3 text-[17px] leading-[1.55]" style={{ color: TAN_INK_MUTED }}>{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Proof />

      <Section bg="#FFFFFF">
        <div className="grid gap-6 md:grid-cols-2">
          {PANELS.map((p) => (
            <Link
              key={p.title}
              href={p.link.href}
              className="group flex flex-col rounded-2xl p-8 transition-shadow hover:shadow-[0_14px_40px_rgba(11,23,41,0.1)] md:p-10"
              style={{ background: TAN, textDecoration: "none" }}
            >
              <h2 className="font-heading text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-[1.12] tracking-tight" style={{ color: TAN_INK, textWrap: "balance" }}>
                {p.title}
              </h2>
              <p className="font-body mb-8 mt-3 max-w-[28rem] text-[17px] leading-[1.55]" style={{ color: TAN_INK_MUTED }}>{p.body}</p>
              <span className="font-heading mt-auto text-[15px] font-bold" style={{ color: TAN_INK }}>
                {p.link.label} <span aria-hidden style={{ color: RED }}>→</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
