import type { Metadata } from "next";
import { Bracket } from "@/components/Bracket";
import FaqLink from "@/components/FaqLink";
import PageDates from "@/components/PageDates";
import PageHero from "@/components/PageHero";
import {
  BodyLarge, H2, HAIRLINE, NAVY, PAPER, PAPER_MUTED, RED, Section, TAN, TAN_INK, TAN_INK_MUTED,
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
// supplies names, roles and photos.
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
        title="The People Behind"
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
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <H2 light>An Agent Built Around One Person or One Team.</H2>
            <ul className="mt-7 max-w-[32rem]">
              {AGENT_POINTS.map((p) => (
                <li key={p.title} className="border-t py-4" style={{ borderColor: "rgba(11,23,41,0.14)" }}>
                  <h3 className="font-heading text-[19px] font-bold" style={{ color: TAN_INK }}>{p.title}</h3>
                  <p className="font-body mt-1 text-[16px] leading-[1.55]" style={{ color: TAN_INK_MUTED }}>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto flex w-full max-w-[420px] justify-center">
            <Bracket side="left" />
            <Bracket side="right" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/agents/robots/ceo.webp" alt="" loading="lazy" className="relative h-[380px] w-auto md:h-[480px]" />
          </div>
        </div>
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
