import type { Metadata } from "next";
import AgentHero from "@/components/AgentHero";
import PageDates from "@/components/PageDates";
import SeoLanding from "@/components/SeoLanding";
import { faqEntities, type Faq } from "@/config/faqs";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import { pageDate } from "@/lib/page-dates";
import { agentOgImages, ORG_REF } from "@/lib/seo";

// The Law Agent beside a named legal AI product (David, Dec 25 2026). One page per product; each
// page file is its facts, and this holds the Law Agent's side so the pages cannot disagree.
//
// Everything about the other product comes from its own website. Say what it is for and never what
// it lacks: that is the claim that goes out of date and the one we cannot check. No prices on
// either side. Rules: DECISIONS.md, "Comparing ourselves with a named product".

export type LegalCompareData = {
  path: string;
  /** The <title>, without the site name. */
  metaTitle: string;
  description: string;
  /** The day the page went live. */
  published: string;
  /** The other product, as its column and headings name it. */
  product: string;
  trademarkOwner: string;
  title: React.ReactNode;
  punch: string;
  sub: string;
  /** The other product's side of the table. */
  theirs: { builtFor: string; research: string; drafting: string; worksWith: string; start: string; sold: string };
  chooseThem: { title: string; desc: string }[];
  faqs: Faq[];
  sources: { label: string; href: string }[];
  /** The month the sources were read, e.g. "December 2026". */
  checked: string;
};

const SITE = "https://apolloclaw.ai";

export function legalCompareMetadata(d: LegalCompareData): Metadata {
  const title = `${d.metaTitle} | Apollo Claw`;
  const url = SITE + d.path;
  return {
    title: { absolute: title },
    description: d.description,
    alternates: { canonical: url },
    openGraph: { images: agentOgImages("legal"), title, description: d.description, url, type: "website" },
  };
}

export default function LegalCompare({ data: d }: { data: LegalCompareData }) {
  const url = SITE + d.path;
  const updated = pageDate(d.path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: d.metaTitle,
        description: d.description,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#page` },
        datePublished: d.published,
        dateModified: updated,
        author: ORG_REF,
        publisher: ORG_REF,
        image: `${SITE}/og-image.png`,
      },
      { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqEntities(d.faqs) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SeoLanding
        data={{
          heroNode: (
            <AgentHero
              agentTypeId="legal"
              buildSlug="law"
              badge={`${d.product} and the Law Agent`}
              title={d.title}
              punch={d.punch}
              sub={d.sub}
            />
          ),
          afterHero: <PageDates url={url} name={d.metaTitle} dateModified={updated} show byline />,
          sections: [
            {
              type: "compare",
              kicker: "Side by Side",
              heading: "Two Tools,",
              headingAccent: "Two Jobs",
              columns: [d.product, "The Law Agent"],
              rows: [
                { label: "Built for", a: d.theirs.builtFor, b: "Client intake, follow-up, deadlines, document organization and client updates." },
                { label: "Research", a: d.theirs.research, b: "Matter background and document summaries. Keep the research service you trust." },
                { label: "Drafting", a: d.theirs.drafting, b: "First drafts and redlines from your own templates and positions." },
                { label: "Works with", a: d.theirs.worksWith, b: "Clio, Filevine, MyCase, PracticePanther, Outlook and shared drives." },
                { label: "Getting started", a: d.theirs.start, b: "Built online in about 15 minutes, or a discovery call for a custom build." },
                { label: "How it is sold", a: d.theirs.sold, b: "Month to month, with setup included." },
                { label: "Who decides", a: "Your attorneys.", b: "Your attorneys." },
              ],
              note: (
                <>
                  The {d.product} side comes from its own pages (
                  {d.sources.map((s, i) => (
                    <span key={s.href}>
                      {i ? ", " : ""}
                      <a href={s.href} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-4">
                        {s.label}
                      </a>
                    </span>
                  ))}
                  ), checked in {d.checked}. Ask {d.trademarkOwner} for current details. {d.product} is a trademark of{" "}
                  {d.trademarkOwner}, and Apollo Claw is an independent company.
                </>
              ),
            },
            {
              type: "columns",
              kicker: `When ${d.product} Is Right`,
              heading: `Choose ${d.product}`,
              headingAccent: "If",
              items: d.chooseThem,
            },
            {
              type: "columns",
              kicker: "When the Law Agent Is Right",
              heading: "Choose the Law Agent",
              headingAccent: "If",
              items: [
                { title: "Inquiries Wait for a Reply", desc: "The agent collects the facts and sends the right attorney a summary." },
                { title: "Clients Call for Updates", desc: "The agent drafts status updates from what changed. Your team approves them." },
                { title: "Dates Live in Someone's Head", desc: "Court dates and filing deadlines are tracked, with alerts early enough to act." },
              ],
            },
            { type: "faq", kicker: "FAQ", heading: "What Firms", headingAccent: "Ask", items: d.faqs },
            {
              type: "links",
              kicker: "Go Deeper",
              heading: "See the Law Agent",
              headingAccent: "at Work",
              links: [
                { label: "AI for Law Firms", desc: "Everything the Law Agent does for a firm.", href: "/industries/law-firms" },
                ...LEGAL_COMPARISONS.filter((c) => c.href !== d.path),
                { label: "What Three Law Firms Got Back", desc: "Their first 30 days, written up.", href: "/blog/what-three-law-firms-got-back" },
              ],
            },
            {
              type: "cta",
              heading: "Find Where Your Firm",
              headingAccent: "Loses Time",
              sub: `Bring one week of your firm's admin work to a discovery call. If ${d.product} is the better fit, we will say so.`,
              button: { label: "Book a Discovery Call", href: SCHEDULE_CONSULT_URL },
            },
          ],
        }}
      />
    </>
  );
}

/** Every page built on this, for the links between them and from /ai-agent-for-business. */
export const LEGAL_COMPARISONS = [
  {
    label: "Harvey Alternative for Law Firms",
    desc: "Legal research and drafting, or intake and follow-up. Which one your firm needs first.",
    href: "/compare/harvey-alternative-for-law-firms",
  },
  {
    label: "Lexis+ AI vs AI Agent",
    desc: "One finds and checks the law. The other keeps the firm's day moving.",
    href: "/compare/lexis-ai-vs-ai-agent-for-law-firms",
  },
];
