import type { Metadata } from "next";
import { agentOgImages, ORG_REF } from "@/lib/seo";
import Link from "next/link";
import AgentHero from "@/components/AgentHero";
import WorkflowSteps from "@/components/WorkflowSteps";
import { LAW_CLUSTER } from "@/components/PracticeAreaPage";
import { PERSONAL_INJURY_FAQS, faqEntities } from "@/config/faqs";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";

export const metadata: Metadata = {
  // Reworded Nov 30, 2026 to the search that already finds this page: "ai intake specialist for
  // injury law" (Search Console, position 5, 179 impressions, no clicks), which the title and
  // description never said in those words; only the social preview did.
  title: { absolute: "AI Intake Specialist for Personal Injury Law | Apollo Claw" },
  description:
    "An AI intake agent for personal injury law firms: answers every inquiry at any hour, triages the case, keeps clients updated and chases files.",
  alternates: {
    canonical: "https://apolloclaw.ai/industries/personal-injury-law",
  },
  openGraph: {
    images: agentOgImages("legal"),
    title: "AI Intake Specialist for Personal Injury Law | Apollo Claw",
    description:
      "An AI intake agent for personal injury law firms: answers every inquiry at any hour, triages the case, keeps clients updated and chases files.",
    url: "https://apolloclaw.ai/industries/personal-injury-law",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://apolloclaw.ai/industries/personal-injury-law#service",
      name: "AI Intake Specialist for Personal Injury Law Firms",
      description:
        "AI agent for personal injury law firms that captures intake 24/7, triages new injury inquiries, runs follow-up sequences, chases documents, and keeps clients updated through long case timelines.",
      provider: ORG_REF,
      url: "https://apolloclaw.ai/industries/personal-injury-law",
      serviceType: "AI Client Intake and Case Communication for Personal Injury Law Firms",
      areaServed: "United States",
    },
    // FAQPage is allowed only because the page renders these same questions below.
    {
      "@type": "FAQPage",
      "@id": "https://apolloclaw.ai/industries/personal-injury-law#faq",
      mainEntity: faqEntities(PERSONAL_INJURY_FAQS),
    },
  ],
};

const pains = [
  {
    title: "Intake Calls After Hours Go to Voicemail",
    desc: "Accidents don't happen on a schedule. An injured person calling at 9pm calls the next firm on the list when yours doesn't answer - and signs with whoever responds first.",
  },
  {
    title: "Slow Follow-Up Loses Signed Cases",
    desc: "A qualified inquiry that waits two days for a callback is a case retained by a competitor. Speed to contact decides who gets the retainer, and manual follow-up can't keep pace.",
  },
  {
    title: "Document Chaos Stalls Every Case",
    desc: "Medical records, police reports, insurance letters, employment records - chased by hand, tracked in inboxes, missing when the demand package needs to go out.",
  },
  {
    title: "Clients Go Quiet Cases Go Dark",
    desc: "PI timelines run months or years. Clients who hear nothing call constantly, leave bad reviews, or fire the firm mid-case. Nobody has the hours to update everyone every week.",
  },
];

const features = [
  {
    title: "24/7 Intake Capture",
    desc: "Every call, form fill, and message answered the moment it arrives - nights, weekends, trial days. The agent collects the incident facts, screens against your case criteria, and books the consultation.",
  },
  {
    title: "Automated Follow-Up Sequences",
    desc: "Unsigned prospects get a persistent, professional follow-up sequence until they sign or say no. No qualified injury case slips away because a callback fell off somebody's list.",
  },
  {
    title: "Document Request Reminders",
    desc: "Medical records, police reports, and insurance correspondence requested, tracked, and chased automatically. Your paralegals see what's outstanding on every case instead of hunting through inboxes.",
  },
  {
    title: "Status Update Responses",
    desc: "A case companion for every personal injury client: proactive updates at each milestone and instant answers to \"what's happening with my case\" - so clients stay informed through the longest timelines.",
  },
];

const NAVY = "#0B1729";
const CREAM = "#F2F1ED";
const CREAM2 = "#FAFAF7";
const RED = "#D72B2B";

export default function PersonalInjuryLawPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AgentHero
        agentTypeId="legal"
        buildSlug="law"
        badge="Apollo[Claw] Injury Law Edition"
        title={<>Every Injured Client,<br />Answered Within Minutes.</>}
        punch="The Law Agent. More Than AI. Your Intake Operating System."
        sub="An AI intake agent for a personal injury law firm answers every inquiry, collects the facts, screens them against your case criteria and books the consultation. Apollo Claw builds that agent. This AI intake specialist for injury law also follows up until the retainer is signed and keeps clients informed through settlement."
      />

      {/* Pain Points */}
      <section style={{ background: CREAM2 }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>The PI Problem</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: NAVY }}>
              Personal Injury Is Won at Intake and Lost in the Follow-Up
            </h2>
            <p className="font-body text-lg leading-relaxed max-w-7xl mx-auto" style={{ color: "rgba(11,23,41,0.65)" }}>
              PI firms don&apos;t lose cases in court. They lose them to the voicemail box, the slow
              callback, the records request nobody chased, and the client who stopped hearing from you.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pains.map((p, i) => (
              <div key={i} className="rounded-xl p-7" style={{ background: "#ffffff", border: "1px solid rgba(11,23,41,0.07)" }}>
                <div className="w-8 h-[2px] mb-4 rounded-full" style={{ background: RED }} />
                <h3 className="font-display text-base font-bold mb-2" style={{ color: NAVY }}>{p.title}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(11,23,41,0.6)" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What It Does */}
      <section style={{ background: NAVY }} className="py-20 relative overflow-hidden">
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="container mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>What It Does</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">An AI Intake Specialist Built for Injury Law</h2>
            <p className="font-body text-base" style={{ color: "rgba(255,255,255,0.55)" }}>
              AI client intake for your law firm plus a case companion for every client you sign -
              configured for your case criteria and connected to your case management system.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div key={i} className="rounded-xl p-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="w-8 h-[2px] mb-4 rounded-full" style={{ background: RED }} />
                <h3 className="font-display text-base font-bold text-white mb-2">{f.title}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WorkflowSteps
        background={CREAM}
        heading="From First Inquiry to Signed Retainer"
        intro="What the intake agent does, in order."
        steps={[
          { title: "Answer", desc: "A call, form or message arrives, day or night. The agent responds within minutes." },
          { title: "Collect the Facts", desc: "It gathers the incident details while the inquiry is fresh." },
          { title: "Screen", desc: "It checks those facts against your case criteria. Your attorneys make the legal judgment." },
          { title: "Book", desc: "A prospect who fits gets a consultation on the calendar." },
          { title: "Follow Up", desc: "An unsigned prospect gets a follow-up sequence until they sign or say no." },
          { title: "Chase the File", desc: "Medical records, police reports and insurance letters are requested and tracked. Your paralegals see what is outstanding." },
        ]}
      />

      {/* FAQ */}
      <section style={{ background: CREAM2 }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: NAVY }}>Questions Personal Injury Firms Ask</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {PERSONAL_INJURY_FAQS.map((f) => (
              <div key={f.q} className="rounded-xl p-7" style={{ background: "#ffffff", border: "1px solid rgba(11,23,41,0.07)" }}>
                <h3 className="font-display text-base font-bold mb-2" style={{ color: NAVY }}>{f.q}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(11,23,41,0.6)" }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: CREAM }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>Get Started</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6" style={{ color: NAVY }}>
            Built for PI Firms That Are Done Losing Cases to a Faster Phone
          </h2>
          <p className="font-body text-lg leading-relaxed mb-10" style={{ color: "rgba(11,23,41,0.65)" }}>
            Headquartered in Roslyn Heights, NY. Serving firms nationwide. Every deployment is set up around your
            firm&apos;s case criteria, intake volume, and systems. Book a discovery call and we will scope yours with you.
          </p>
          <a href="https://cal.com/therealdaveo/dbdo-consultation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-bold uppercase transition-all hover:brightness-110" style={{ background: RED, color: "#ffffff", fontSize: 13, letterSpacing: "0.1em", padding: "14px 32px", borderRadius: 4, textDecoration: "none", boxShadow: "0 8px 24px rgba(215,43,43,0.35)" }}>
            Schedule Your Consultation
          </a>
        </div>
      </section>
      {/* The rest of the legal cluster */}
      <section style={{ background: CREAM2 }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>AI for Law Firms</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: NAVY }}>Every Practice Area We Build For</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {LAW_CLUSTER.filter((c) => c.slug !== "personal-injury-law").map((c) => (
              <Link key={c.href} href={c.href} className="block rounded-xl p-6 transition-transform hover:-translate-y-0.5" style={{ background: "#ffffff", border: "1px solid rgba(11,23,41,0.07)", textDecoration: "none" }}>
                <h3 className="font-display text-base font-bold mb-2" style={{ color: NAVY }}>{c.label}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(11,23,41,0.6)" }}>{c.desc}</p>
                <span className="font-body text-sm font-bold mt-3 inline-block" style={{ color: RED }}>Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CaseStudiesSection industryPath="/industries/personal-injury-law" />
    </>
  );
}
