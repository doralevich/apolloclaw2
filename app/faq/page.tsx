import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import PageHero from "@/components/PageHero";
import { OG_IMAGES } from "@/lib/seo";
import {
  ACCOUNTING_FAQS,
  CEO_AGENT_FAQS,
  CFO_AGENT_FAQS,
  COMPANY_FAQS,
  FLEET_FAQS,
  GENERAL_FAQS,
  HOME_FAQS,
  INSURANCE_FAQS,
  LAW_AGENT_FAQS,
  LAW_FIRMS_FAQS,
  LONG_ISLAND_FAQS,
  MEDICAL_FAQS,
  NYC_FAQS,
  PERSONAL_INJURY_FAQS,
  REAL_ESTATE_FAQS,
  type Faq,
} from "@/config/faqs";

export const metadata: Metadata = {
  title: { absolute: "FAQ | AI Consulting Questions Answered | Apollo Claw" },
  description:
    "Every question we answer across the site, in one place: what agents do, how they connect to your tools, setup timelines, security, and each specialist agent.",
  alternates: {
    canonical: "https://apolloclaw.ai/faq",
  },
  openGraph: {
    images: OG_IMAGES,
    title: "FAQ | AI Consulting Questions Answered",
    description:
      "Every question we answer across the site, in one place: what agents do, how they connect to your tools, setup timelines, security, and each specialist agent.",
    url: "https://apolloclaw.ai/faq",
  },
};

// Every FAQ on the site, grouped by where it comes from (David, Sept 27 2026). The lists live in
// config/faqs.ts, which the home page, the agent pages and the industry pages read too, so this
// page always carries every question the rest of the site asks.
const GROUPS: { id: string; title: string; href?: string; faqs: Faq[] }[] = [
  { id: "getting-started", title: "Getting Started", faqs: HOME_FAQS },
  { id: "general", title: "General Questions", faqs: GENERAL_FAQS },
  { id: "fleet", title: "Our Fleet of Agents", href: "/ai-agents", faqs: FLEET_FAQS },
  { id: "company", title: "About Apollo Claw", href: "/company", faqs: COMPANY_FAQS },
  { id: "long-island", title: "AI Consulting for Long Island", href: "/ai-consulting-long-island", faqs: LONG_ISLAND_FAQS },
  { id: "new-york-city", title: "AI Consulting in New York City", href: "/ai-consulting-nyc", faqs: NYC_FAQS },
  { id: "ceo-agent", title: "The CEO Agent", href: "/ai-agents/ceo", faqs: CEO_AGENT_FAQS },
  { id: "cfo-agent", title: "The CFO Agent", href: "/ai-agents/cfo", faqs: CFO_AGENT_FAQS },
  { id: "law-agent", title: "The Law Agent", href: "/ai-agents/legal", faqs: LAW_AGENT_FAQS },
  { id: "insurance", title: "Insurance", href: "/industries/insurance", faqs: INSURANCE_FAQS },
  { id: "law-firms", title: "Law Firms", href: "/industries/law-firms", faqs: LAW_FIRMS_FAQS },
  { id: "personal-injury", title: "Personal Injury Law", href: "/industries/personal-injury-law", faqs: PERSONAL_INJURY_FAQS },
  { id: "accounting", title: "Accounting Firms", href: "/industries/accounting-firms", faqs: ACCOUNTING_FAQS },
  { id: "medical", title: "Medical Practices", href: "/industries/medical-practices", faqs: MEDICAL_FAQS },
  { id: "real-estate", title: "Real Estate", href: "/industries/real-estate", faqs: REAL_ESTATE_FAQS },
];

// Structured data lists each question once; several pages ask the same one ("How long does it
// take to get up and running?"), and the first answer wins.
const seen = new Set<string>();
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GROUPS.flatMap((g) => g.faqs)
    .filter((f) => (seen.has(f.q) ? false : (seen.add(f.q), true)))
    .map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
};

const RED = "#D72B2B";

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        label="FAQ"
        title="Frequently"
        titleAccent="Asked Questions"
        description="Everything you want to know before your first call, from getting started to each specialist agent."
      />
      <div className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4 md:px-8 lg:grid lg:grid-cols-[230px_1fr] lg:gap-16">
          {/* One link per group: a strip that scrolls sideways on phones, a menu that stays in view on desktop. */}
          <nav
            aria-label="FAQ topics"
            className="-mx-4 mb-12 flex gap-2 overflow-x-auto px-4 pb-2 md:-mx-8 md:px-8 lg:sticky lg:top-40 lg:mx-0 lg:mb-0 lg:max-h-[calc(100vh-11rem)] lg:flex-col lg:gap-0 lg:self-start lg:overflow-y-auto lg:p-0"
          >
            {GROUPS.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="font-body shrink-0 whitespace-nowrap rounded-full border border-black/20 px-4 py-2 text-[15px] font-semibold text-black transition-colors hover:text-[#D72B2B] lg:whitespace-normal lg:rounded-none lg:border-0 lg:px-0 lg:py-[7px]"
              >
                {g.title}
              </a>
            ))}
          </nav>

          <div className="flex min-w-0 flex-col gap-14 md:gap-16">
            {GROUPS.map((g) => (
              <section key={g.id} id={g.id} className="scroll-mt-40">
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h2 className="font-heading text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold leading-[1.15] tracking-tight text-black">{g.title}</h2>
                  {g.href && (
                    <Link href={g.href} className="font-heading text-[15px] font-bold text-black hover:underline">
                      Visit the Page <span aria-hidden style={{ color: RED }}>→</span>
                    </Link>
                  )}
                </div>
                {/* Native details: works without JavaScript, and every answer is in the HTML, which the
                    FAQPage markup above needs. */}
                <div className="border-b border-[#DDDDDD]">
                  {g.faqs.map((faq) => (
                    <details key={faq.q} className="group border-t border-[#DDDDDD]">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 text-black transition-colors hover:text-[#D72B2B] [&::-webkit-details-marker]:hidden">
                        <h3 className="font-heading text-[18px] font-bold leading-[1.35] md:text-[19px]">{faq.q}</h3>
                        <Plus aria-hidden size={22} className="mt-0.5 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" style={{ color: RED }} />
                      </summary>
                      <p className="font-body max-w-[68ch] pb-6 pr-10 text-[17px] leading-[1.65] text-black">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
