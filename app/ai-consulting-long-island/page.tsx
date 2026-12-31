import { pageDate } from "@/lib/page-dates";
import type { Metadata } from "next";
import SeoLanding, { type SeoLandingData } from "@/components/SeoLanding";
import PageDates from "@/components/PageDates";
import { OG_IMAGES, ORG_REF, breadcrumbJsonLd } from "@/lib/seo";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import FaqLink from "@/components/FaqLink";

// The day this page's words last changed, for the WebPage node (components/PageDates.tsx) and the sitemap.
const UPDATED = pageDate("/ai-consulting-long-island");

export const metadata: Metadata = {
  // Title and description rewritten for automation and implementation searches (Dec 26 2026). This page is the canonical target for the
  // Long Island query; the blog post that competed with it gets a different intent in Sanity.
  title: { absolute: "Long Island AI Consulting | Free Discovery Call | Apollo Claw" },
  description:
    "Based in Roslyn Heights, we build private AI agents for Nassau and Suffolk businesses, connect them to your tools and train your team. Book a free discovery call.",
  alternates: { canonical: "https://apolloclaw.ai/ai-consulting-long-island" },
  openGraph: {
    images: OG_IMAGES,
    title: "Long Island AI Consulting | Free Discovery Call | Apollo Claw",
    description:
      "Based in Roslyn Heights, we build private AI agents for Nassau and Suffolk businesses, connect them to your tools and train your team. Book a free discovery call.",
    url: "https://apolloclaw.ai/ai-consulting-long-island",
    type: "website",
  },
};

// A Service offered on Long Island, provided by the one Organization in app/layout.tsx. This was
// a second ProfessionalService with its own name and address, so the site described two businesses.
// Beside it (Oct 27 2026): the crumb trail, which components/seo/Breadcrumbs.tsx leaves to
// one-level pages. The
// WebPage node with dateModified comes from <PageDates> under the hero.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://apolloclaw.ai/ai-consulting-long-island#service",
      name: "AI Consulting for Long Island Businesses",
      serviceType: "AI Consulting, Automation and Implementation",
      description:
        "AI consulting, automation and implementation for businesses in Nassau and Suffolk counties. We build private AI agents, train your team and support you after launch.",
      url: "https://apolloclaw.ai/ai-consulting-long-island",
      areaServed: [
        { "@type": "AdministrativeArea", name: "Nassau County, NY" },
        { "@type": "AdministrativeArea", name: "Suffolk County, NY" },
        { "@type": "Place", name: "Long Island, NY" },
      ],
      provider: ORG_REF,
    },
    breadcrumbJsonLd([
      { name: "Home", url: "https://apolloclaw.ai/" },
      { name: "AI Consulting for Long Island", url: "https://apolloclaw.ai/ai-consulting-long-island" },
    ]),
  ],
};

const data: SeoLandingData = {
  hero: {
    label: "Nassau & Suffolk Counties",
    title: "AI Consulting for Long Island",
    titleAccent: "Businesses",
    description:
      "Apollo Claw is an AI consulting firm in Roslyn Heights, NY, serving Nassau and Suffolk businesses. We build private AI agents, train your team and support you after launch. No tech background required.",
    cta: { label: "Book a Free Discovery Call", href: SCHEDULE_CONSULT_URL },
  },
  afterHero: (
    <PageDates
      url="https://apolloclaw.ai/ai-consulting-long-island"
      name="AI Consulting for Long Island Businesses"
      description="AI consulting, automation and implementation for Nassau and Suffolk businesses: private AI agents, team training and support after launch."
      dateModified={UPDATED}
      byline
    />
  ),
  sections: [
    // Answers the automation, implementation, audit, phone and booking searches up front (Dec 26 2026).
    // Phone and booking claims are only what /ai-agents/receptionist says. There is no audit product:
    // discovery is the honest answer to that search.
    {
      type: "links",
      kicker: "Automation",
      heading: "AI Automation and Implementation on",
      headingAccent: "Long Island",
      intro:
        "For a Nassau or Suffolk business, AI automation means an agent takes on repeat work, like drafting replies, preparing meetings and chasing invoices. Implementation means we build it, connect it to the tools you use and train your team. Looking for an AI business audit? We start with discovery. We map your workflows and find where an agent helps most.",
      links: [
        { label: "AI Phone Answering and Appointment Booking", desc: "The Receptionist Agent answers calls and routes what needs a person. It books and reschedules appointments against your live calendar, including after hours.", href: "/ai-agents/receptionist" },
        { label: "AI Agents", desc: "See the agents we build, from the CEO and CFO Agents to sales and recruiting.", href: "/ai-agents" },
        { label: "AI Agents for Business", desc: "A plain-English guide to what an agent is, who it is for and how it gets to work.", href: "/ai-agent-for-business" },
        { label: "Talk to Us", desc: "Tell us where your week goes. Our office is in Roslyn Heights, NY.", href: "/contact" },
        { label: "New York City Businesses", desc: "We serve all five boroughs too. See the industries, the workflows and how an engagement works.", href: "/ai-consulting-nyc" },
      ],
    },
    {
      type: "columns",
      kicker: "Why Now",
      heading: "Why Long Island Businesses Are Adopting AI",
      headingAccent: "Now",
      intro:
        "The businesses that move first are pulling ahead. The tools are finally good enough to do real work, and the gap between the owners who adopt and the ones who wait is widening every quarter.",
      items: [
        { title: "Good Help Is Hard to Find", desc: "Hiring on Long Island is hard and getting harder. An agent takes the repetitive load off the team you already have." },
        { title: "The Tools Finally Work", desc: "AI has crossed from novelty to genuinely useful. The question is no longer if, but who sets it up right." },
        { title: "Your Competitors Are Moving", desc: "The local business next door is already testing this. First movers set the pace, and the pace is quickening." },
      ],
    },
    {
      type: "bullets",
      kicker: "Scope",
      heading: "What We Do (and What We",
      headingAccent: "Don't)",
      intro:
        "We are deliberate about the line. It is what keeps delivery fast and the quality consistent.",
      bullets: [
        "We do: install a dedicated AI agent trained on how your business runs",
        "We do: connect it to the software you already use",
        "We do: handle setup, integration, and training, so you don't need a tech background",
        "We do: tune and support it as your needs change",
        "We don't: sell you a generic chatbot and disappear",
        "We don't: require you to become a prompt engineer to get value",
      ],
    },
    {
      type: "columns",
      kicker: "The Difference",
      heading: "Local. Accountable.",
      headingAccent: "Results-Driven.",
      items: [
        { title: "Local", desc: "We are based in Roslyn Heights and serve businesses across Nassau and Suffolk. We can meet you in person, not just over a screen." },
        { title: "Accountable", desc: "One firm, one point of contact, standing behind the build. If something needs fixing, you know exactly who to call." },
        { title: "Results-Driven", desc: "We install agents to remove real work and give you real time back, not to check an innovation box." },
      ],
    },
    {
      type: "steps",
      kicker: "How It Works",
      heading: "How an Engagement",
      headingAccent: "Works",
      steps: [
        { title: "Discovery", desc: "We map how work moves through your business and pick the first job worth handing off." },
        { title: "Build and Connect", desc: "We build your agent and connect it to the tools you already use." },
        { title: "Train Your Team", desc: "Your people learn to hand work to the agent, with approval rules you set." },
        { title: "Support", desc: "We tune it after launch and extend it as your needs change." },
      ],
    },
    {
      type: "links",
      kicker: "Industries",
      heading: "Who We Work With on",
      headingAccent: "Long Island",
      intro:
        "Apollo Claw is at 69 Roslyn Road in Roslyn Heights. Call 516-814-9976 or book a discovery call. These are the fields we have pages for.",
      links: [
        { label: "Law Firms", desc: "Intake, deadlines, documents and billing.", href: "/industries/law-firms" },
        { label: "Medical Practices", desc: "Scheduling, intake, reminders and follow-up.", href: "/industries/medical-practices" },
        { label: "Insurance Agencies", desc: "Renewal outreach, quote follow-up and claims updates.", href: "/industries/insurance" },
        { label: "Real Estate", desc: "Lead follow-up, showings and transaction deadlines.", href: "/industries/real-estate" },
        { label: "Accounting Firms", desc: "Document collection, deadline reminders and client questions.", href: "/industries/accounting-firms" },
        { label: "Personal Injury", desc: "Intake, records follow-up and client updates.", href: "/industries/personal-injury-law" },
      ],
    },
    {
      type: "cta",
      heading: "Book a Free Discovery Call. We Come to",
      headingAccent: "You.",
      sub: "Serving Long Island from our office at 69 Roslyn Road, Roslyn Heights, NY. We will show you exactly where AI helps first in your business.",
      button: { label: "Book a Free Discovery Call", href: SCHEDULE_CONSULT_URL },
    },
  ],
};

export default function AiConsultingLongIslandPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SeoLanding data={data} />
      <FaqLink group="long-island" text="Questions about working with us on Long Island?" />
    </>
  );
}
