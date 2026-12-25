import { pageDate } from "@/lib/page-dates";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { HeroSteps } from "@/components/home/HeroSteps";
import { BuiltForYou } from "@/components/home/BuiltForYou";
import { Proof } from "@/components/home/Proof";
import { AgentCards } from "@/components/home/AgentCards";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeBlog } from "@/components/home/HomeBlog";
import { HOME_FAQS } from "@/config/faqs";
import { FinalCta } from "@/components/home/FinalCta";
import PageDates from "@/components/PageDates";
import { OG_IMAGES, CANONICAL_DESCRIPTION } from "@/lib/seo";

// The From the Blog section reads Sanity; refresh hourly, like /blog.
export const revalidate = 3600;

// The day the home page's words last changed (the subline, Oct 25 2026). The WebPage node
// below carries it as dateModified; app/sitemap.ts carries the same day. No visible line here:
// the hero is the hero.
const UPDATED = pageDate("/");

// The title and description match the hero (components/home/Hero.tsx), David's final call on
// Oct 19 2026 closing the SEO brief: the H1 in the title. Oct 25: the description is the "Who We
// Are" body text David picked, the same words as the hero subline, with the company named so it
// stands alone in a search snippet. Root layout's default title and description say the same
// thing.
const TITLE = "Custom AI Agents Built for Your Business | Apollo Claw";
// Dec 21, 2026: the canonical sentence (lib/seo.ts), AEO brief. Longer than the 160 characters a
// snippet shows; the brief asks for it verbatim, and the first 160 carry the whole claim.
const DESCRIPTION = CANONICAL_DESCRIPTION;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://apolloclaw.ai",
  },
  openGraph: {
    images: OG_IMAGES,
    title: TITLE,
    description: DESCRIPTION,
    url: "https://apolloclaw.ai",
  },
  twitter: { title: TITLE, description: DESCRIPTION },
};

// The FAQ section's questions as structured data, from the same list the accordion renders.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// Section order per David's spec (Sept 27 2026), with his later calls: Hero, What We Do, Three Steps, Built
// for You, Specialist Agents (moved up one), Proven Results, FAQ, Final CTA.
// The Founder Note came off, and Latest Insights (added Oct 3 2026) came off again Oct 4.
// Backgrounds: navy, cream, white, cream, navy, white, cream. The sitewide PreFooter is skipped here (RootShell) because FinalCta
// closes the page.
export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageDates url="https://apolloclaw.ai/" name={TITLE.replace(/ \| Apollo Claw$/, "")} description={DESCRIPTION} dateModified={UPDATED} />
      <Hero />
      <WhatWeDo />
      <HeroSteps />
      <BuiltForYou />
      <AgentCards />
      <Proof />
      <HomeBlog />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
