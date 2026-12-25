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

// The company, never the product: the founder, what it stands for, what clients got back, where it is and
// who it is hiring. "How We Work" and the FAQ link came off, and an earlier row of agents read as staff
// (David, Dec 25 2026). Team members go beside the founder when David supplies real names, roles and
// photos.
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
            <div className="mt-5">
              <SoftLink light href="/podcast">Watch David on the Podcast →</SoftLink>
            </div>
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
