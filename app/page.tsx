import { pageDate } from "@/lib/page-dates";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { SeeItWork } from "@/components/home/SeeItWork";
import { AgentCards } from "@/components/home/AgentCards";
import { HomeBlog } from "@/components/home/HomeBlog";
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
  twitter: { card: "summary_large_image", site: "@apolloclaw", title: TITLE, description: DESCRIPTION },
};

// Four sections and a close (visual rebuild, Dec 2026, David: "too much content, not enough
// imagery"): Hero, the Donna demo, the agents, the blog, the call to action. The hero and
// the agent cards are the ones from before that rebuild, back at David's request (Dec 25 2026). What
// came off lives on its own page: the questions (and their FAQPage markup) on /faq, the four
// stories on /use-cases. The three results came off too (David, Dec 26 2026). Backgrounds: navy, white, cream, white, red. The sitewide PreFooter is skipped here (RootShell) because FinalCta closes the page.
export default function HomePage() {
  return (
    <>
      <PageDates url="https://apolloclaw.ai/" name={TITLE.replace(/ \| Apollo Claw$/, "")} description={DESCRIPTION} dateModified={UPDATED} />
      <Hero />
      <SeeItWork />
      <AgentCards />
      <HomeBlog />
      <FinalCta />
    </>
  );
}
