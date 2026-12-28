import type { Metadata } from "next";
import Link from "next/link";
import SeoLanding, { type SeoLandingData } from "@/components/SeoLanding";
import { OG_IMAGES, ORG_REF, breadcrumbJsonLd } from "@/lib/seo";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import FaqLink from "@/components/FaqLink";

export const metadata: Metadata = {
  title: { absolute: "AI Consulting New York City: Custom Agents | Apollo Claw" },
  description:
    "AI consulting for New York City businesses: private AI agents built around your workflows, with training and support. Based in Roslyn Heights, New York.",
  alternates: { canonical: "https://apolloclaw.ai/ai-consulting-nyc" },
  openGraph: {
    images: OG_IMAGES,
    title: "AI Consulting New York City: Custom Agents | Apollo Claw",
    description:
      "AI consulting for New York City businesses: private AI agents built around your workflows, with training and support. Based in Roslyn Heights, New York.",
    url: "https://apolloclaw.ai/ai-consulting-nyc",
    type: "website",
  },
};

// A Service offered in NYC, provided by the one Organization in app/layout.tsx. This was a second
// ProfessionalService with its own name and address, so the site described two businesses.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://apolloclaw.ai/ai-consulting-nyc#service",
      name: "AI Consulting for New York City Businesses",
      serviceType: "AI Consulting and Implementation",
      description:
        "AI consulting for New York City businesses. Custom AI agents and hands-on implementation across Manhattan, Brooklyn, Queens, and the tri-state area.",
      url: "https://apolloclaw.ai/ai-consulting-nyc",
      areaServed: [
        { "@type": "City", name: "New York City" },
        { "@type": "Place", name: "Manhattan" },
        { "@type": "Place", name: "Brooklyn" },
        { "@type": "Place", name: "Queens" },
        { "@type": "Place", name: "Tri-State Area" },
      ],
      provider: ORG_REF,
    },
    breadcrumbJsonLd([
      { name: "Home", url: "https://apolloclaw.ai/" },
      { name: "AI Consulting New York City", url: "https://apolloclaw.ai/ai-consulting-nyc" },
    ]),
  ],
};

const data: SeoLandingData = {
  hero: {
    label: "Manhattan · Brooklyn · Queens",
    title: "AI Consulting for New York City",
    titleAccent: "Businesses",
    description: (
      <>
        Apollo Claw provides AI consulting for New York City businesses. We build private AI agents, connect them to the tools you use, train your team and support you after launch. We are based in Roslyn Heights on{" "}
        <Link href="/ai-consulting-long-island" className="underline">Long Island</Link> and serve Manhattan, Brooklyn, Queens and the tri-state area.
      </>
    ),
    cta: { label: "Book a Discovery Call", href: SCHEDULE_CONSULT_URL },
  },
  sections: [
    {
      type: "columns",
      kicker: "The Pace",
      heading: "NYC Moves Fast. Your AI Should",
      headingAccent: "Too.",
      intro:
        "In New York, the advantage goes to whoever executes first. We deploy agents that carry real weight from day one, not pilots that sit in a slide deck.",
      items: [
        { title: "Speed to Value", desc: "We handle the build, the integration, and the training, so your team can start on the work that matters." },
        { title: "Enterprise-Grade, No Bloat", desc: "The security and rigor a serious business needs, without the year-long rollout." },
        { title: "Hands-On, Not Hands-Off", desc: "We implement with you, in your tools and your workflows. You get a working agent, not a strategy document." },
      ],
    },
    {
      type: "steps",
      kicker: "What We Deliver",
      heading: "What Apollo Claw",
      headingAccent: "Delivers",
      steps: [
        { title: "Discovery & Audit", desc: "We map your workflows and pinpoint where an agent has the clearest impact on your business." },
        { title: "Build & Integrate", desc: "We configure the agent and connect it to the software you already run across your team." },
        { title: "Deploy & Train", desc: "Your people work alongside the agent from day one, with guardrails set to how you operate." },
        { title: "Support & Expand", desc: "We tune it as it proves out and extend it to other teams and tasks as you grow." },
      ],
    },
    {
      type: "links",
      kicker: "Workflows",
      heading: "Where a New York Agent",
      headingAccent: "Starts",
      intro: "Start with one job. Here is what that looks like by business type.",
      links: [
        { label: "Law Firms", desc: "An inquiry comes in. The agent screens it, collects the facts and routes it to an attorney with a summary.", href: "/industries/law-firms" },
        { label: "Real Estate", desc: "A listing lead comes in. The agent replies and keeps following up.", href: "/industries/real-estate" },
        { label: "Insurance", desc: "A renewal date gets close. The agent starts outreach and brings in your producer when a decision is needed.", href: "/industries/insurance" },
        { label: "Medical Practices", desc: "The agent collects intake, sends reminders and runs follow-ups by the rules you set.", href: "/industries/medical-practices" },
        { label: "Founders and Executives", desc: "Inbox triaged, meetings prepared, follow-ups drafted for your approval.", href: "/ai-agents/ceo" },
        { label: "Finance Teams", desc: "A daily cash view, invoice follow-up and flagged exceptions.", href: "/ai-agents/cfo" },
        { label: "Accounting Firms", desc: "A document is missing. The agent asks the client for it and follows up.", href: "/industries/accounting-firms" },
        { label: "Personal Injury", desc: "An injury inquiry arrives. The agent collects the facts and books the consultation.", href: "/industries/personal-injury-law" },
        { label: "Immigration", desc: "A filing window approaches. The agent flags it for the attorney and chases missing documents.", href: "/industries/law-firms/immigration" },
      ],
    },
    {
      type: "bullets",
      kicker: "Industries",
      heading: "Industries We Work With in",
      headingAccent: "NYC",
      bullets: [
        "Financial and professional services",
        "Legal and accounting firms",
        "Real estate and property management",
        "Media, marketing, and creative agencies",
        "Healthcare and medical practices",
        "E-commerce and retail",
        "Hospitality and food service",
      ],
    },
    {
      type: "cta",
      heading: "Ready to Put AI to Work in Your",
      headingAccent: "Business?",
      sub: "Book a discovery call. We will show you exactly where AI helps first, across Manhattan, Brooklyn, Queens, and the tri-state area.",
      button: { label: "Book a Discovery Call", href: SCHEDULE_CONSULT_URL },
    },
  ],
};

export default function AiConsultingNycPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SeoLanding data={data} />
      <FaqLink group="new-york-city" text="Questions about working with us in New York City?" />
    </>
  );
}
