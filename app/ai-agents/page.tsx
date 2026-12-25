import { pageDate } from "@/lib/page-dates";
import type { Metadata } from "next";
import { AgentRotator } from "@/components/agents/AgentRotator";
import { FleetGrid } from "@/components/agents/FleetGrid";
import { AGENTS } from "@/config/navigation";
import { OG_IMAGES, breadcrumbJsonLd } from "@/lib/seo";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import FaqLink from "@/components/FaqLink";
import PageDates from "@/components/PageDates";
import { NAVY, Section, TAN, TAN_INK, TextureBackground } from "@/components/home/ui";

// THE FLEET PAGE. David: "The main Agent link should have our Fleet of Agents." The Agents tab
// was a <button> with no destination, so the fleet existed only as a hover menu and as a band
// halfway down the homepage - nothing you could link somebody to.
//
// THIS REVIVES A PAGE DAVID PREVIOUSLY HAD REMOVED, and that is worth saying plainly rather
// than leaving for somebody to rediscover. The note in app/page.tsx records it: there was an
// /ai-agents hub, it was taken down on his call, and the homepage's title and canonical were
// then re-pointed at "ai agents for business" because they no longer had to avoid competing
// with it. His newer instruction asks for the page back, so it is back - but deliberately NOT
// aimed at the term the homepage now holds.
//
// This page targets the fleet as a fleet: "our agents", the roster, which one to pick. The
// homepage keeps "AI agents for business" and /ai-agent-for-business keeps "AI agent for
// business". Three pages, three intents, no two of them bidding for the same query. If that
// separation ever blurs, this is the page to retire again - it is the newest of the three and
// the only one that is a directory rather than an argument.
export const metadata: Metadata = {
  title: { absolute: "Our Fleet of AI Agents | Apollo Claw" },
  description:
    "Every agent Apollo Claw builds: CEO, CFO, Sales, Recruiting, Law, Insurance, Medical, Real Estate and Personal, each scoped to a job and wired to your tools.",
  alternates: { canonical: "https://apolloclaw.ai/ai-agents" },
  openGraph: {
    // The house card, not an agent's. This page is the whole fleet, so sharing it should show
    // Apollo Claw rather than picking one agent's art to stand for the other nine.
    images: OG_IMAGES,
    title: "Our Fleet of AI Agents | Apollo Claw",
    description:
      "The full roster of Apollo Claw agents. Each one is scoped to a job, connected to your tools, and ships work with your approval.",
    url: "https://apolloclaw.ai/ai-agents",
    type: "website",
  },
};

// Built from AGENTS rather than retyped, so the structured data cannot list a different fleet
// from the one the page renders.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://apolloclaw.ai/ai-agents#fleet",
  name: "Apollo[Claw] AI Agents",
  description: "The full roster of AI agents Apollo[Claw] builds and deploys.",
  numberOfItems: AGENTS.length,
  itemListElement: AGENTS.map((agent, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: agent.label,
    description: agent.description,
    url: agent.external ? agent.to : `https://apolloclaw.ai${agent.to}`,
  })),
};

// The crumb trail (one level deep, so components/seo/Breadcrumbs.tsx leaves this page alone).
const crumbJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", url: "https://apolloclaw.ai/" },
      { name: "AI Agents", url: "https://apolloclaw.ai/ai-agents" },
    ]),
  ],
};

// The day this page's words last changed, for the WebPage node (components/PageDates.tsx) and the sitemap.
const UPDATED = pageDate("/ai-agents");

export default function FleetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbJsonLd) }} />

      <section style={{ background: NAVY }} className="relative overflow-hidden">
        <TextureBackground />
        <div className="container relative z-20 mx-auto max-w-7xl px-5 md:px-8">
          <AgentRotator title="Every Agent We Build, in One Place" />
        </div>
      </section>

      {/* Light, so the cards stand off the page (David, Dec 25 2026). */}
      <Section bg={TAN}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <p className="font-body max-w-[46rem] text-[1.125rem] leading-[1.65]" style={{ color: TAN_INK }}>
            {AGENTS.length} agents, each one scoped to a job somebody is currently doing by hand.
          </p>
          <PageDates
            url="https://apolloclaw.ai/ai-agents"
            name="Our Fleet of AI Agents"
            description="Every agent Apollo Claw builds, each scoped to a job and wired to your tools."
            dateModified={UPDATED}
            byline
          />
        </div>
        <FleetGrid />
        <p className="mt-10 text-center text-[14px] leading-[1.7]" style={{ color: TAN_INK }}>
          Not sure which one?{" "}
          <a
            href={SCHEDULE_CONSULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold transition-opacity hover:opacity-70"
            style={{ color: TAN_INK }}
          >
            Tell us what keeps landing on your desk
          </a>{" "}
          and we will tell you which agent covers it, or that none of them do.
        </p>
      </Section>

      <FaqLink group="fleet" text="Questions before you pick an agent?" dark />

      {/* NO CLOSING CTA HERE. components/layout/PreFooter.tsx already appends one sitewide
          ("Ready to move from AI curiosity to AI Implemented?"), so a closing band of my own
          put two consultation pitches back to back, which reads as the page asking twice. */}
    </>
  );
}
