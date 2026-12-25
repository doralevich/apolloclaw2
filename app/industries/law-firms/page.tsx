import { pageDate } from "@/lib/page-dates";
import type { Metadata } from "next";
import Link from "next/link";
import { agentOgImages, ORG_REF } from "@/lib/seo";
import AgentHero from "@/components/AgentHero";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { LAW_CLUSTER } from "@/components/PracticeAreaPage";
import PageDates from "@/components/PageDates";
import WorkflowSteps from "@/components/WorkflowSteps";
import { LAW_FIRMS_FAQS, faqEntities } from "@/config/faqs";

// The day this page's words last changed. Drives the WebPage dateModified and the visible
// "Last updated" line at once (components/PageDates.tsx); app/sitemap.ts carries the same day.
const UPDATED = pageDate("/industries/law-firms");

// The write-up the Client Results section points at: three firms, no names, no figures in
// dollars, no identifying details (app/blog/what-three-law-firms-got-back/page.tsx).
const RESULTS_POST = "/blog/what-three-law-firms-got-back";

export const metadata: Metadata = {
  title: { absolute: "Custom AI Agent for Law Firms: Clio, Filevine | Apollo Claw" },
  description:
    "A custom AI agent for law firms that works with Clio, Filevine and other practice systems: client intake, deadlines, client updates and billing prompts.",
  alternates: {
    canonical: "https://apolloclaw.ai/industries/law-firms",
  },
  openGraph: {
    images: agentOgImages("legal"),
    title: "Custom AI Agent for Law Firms: Clio, Filevine | Apollo Claw",
    description:
      "A custom AI agent for law firms that works with Clio, Filevine and other practice systems: client intake, deadlines, client updates and billing prompts.",
    url: "https://apolloclaw.ai/industries/law-firms",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://apolloclaw.ai/industries/law-firms#service",
      name: "The Law Agent: AI for Law Firms",
      description: "AI assistant for law firms that automates client intake, deadline tracking, document summaries, and billing follow-up.",
      provider: ORG_REF,
      url: "https://apolloclaw.ai/industries/law-firms",
      serviceType: "AI Automation for Law Firms",
      areaServed: "United States",
    },
    {
      "@type": "FAQPage",
      "@id": "https://apolloclaw.ai/industries/law-firms#faq",
      mainEntity: faqEntities(LAW_FIRMS_FAQS),
    },
  ],
};

const features = [
  { title: "Client Intake Automation", desc: "AI pre-screens inquiries, collects intake information, and routes qualified leads to the right attorney, before you touch it." },
  { title: "Deadline & Matter Tracking", desc: "Court dates, filing deadlines, and statute of limitations tracked automatically. Alerts go out before anything becomes urgent." },
  { title: "Research & Summary", desc: "Background on each matter, relevant case law, and document summaries delivered to your inbox. Research in minutes, not hours." },
  { title: "Document Organization", desc: "Incoming documents categorized, named, and filed automatically. Your team finds what they need without hunting through inboxes." },
  { title: "Client Communication", desc: "Status updates, document requests, and follow-up sequences handled automatically so clients stay informed without your team making calls." },
  { title: "Billing & Time Capture", desc: "Activity logging prompts sent at the end of every day to capture unbilled time before it disappears. Billing gaps close." },
];

const process = [
  {
    phase: "First 15 Minutes",
    title: "Your Agent Is Built",
    desc: "Answer a short questionnaire and your custom agent is built online in about 15 minutes, private, secure and HIPAA-ready. Connect your case management system and it is set for your practice areas, your intake, and your matter workflow. Every technical step is handled for you.",
  },
  {
    phase: "Week 1",
    title: "Your Agent Goes to Work",
    desc: "Intake inquiries get screened and routed automatically. Deadline alerts start running. Document summaries arrive before your first meeting on every matter.",
  },
  {
    phase: "Month 1+",
    title: "It Gets Smarter Over Time",
    desc: "The agent learns your preferred communication style, your matter types, and your billing patterns, and the unbilled hours it catches add up month over month.",
  },
];

const testimonials = [
  {
    industry: "Litigation",
    quote: "Partners bill by the hour. Every minute I spent on admin was money we weren't capturing. The Law Agent handles my inbox triage, meeting prep, and follow-ups. I got back about ten hours a week. That's ten hours of billable work I was leaving on the table.",
    role: "Managing Partner",
    detail: "Litigation firm, 18 attorneys, Mid-Atlantic",
  },
  {
    industry: "Personal Injury",
    quote: "We get 200 intake inquiries a month. Before, half of them fell through because we couldn't follow up fast enough. The agent screens every inquiry within minutes, collects the basic facts, and schedules a consultation with the right attorney. Our retained cases went up 40%.",
    role: "Founding Partner",
    detail: "Personal injury practice, Long Island",
  },
  {
    industry: "Real Estate Law",
    quote: "Closing coordination is a constant back-and-forth between clients, lenders, and title. The agent manages the document collection, sends reminders, and tracks what's outstanding on every deal. Nothing falls through anymore.",
    role: "Real Estate Attorney",
    detail: "Boutique real estate law firm, Queens",
  },
  {
    industry: "Family Law",
    quote: "Family law clients need constant communication. They call constantly because they're anxious and don't know what's happening. The agent sends proactive updates at every milestone. My paralegal was spending 3 hours a day on status calls. Now it's under 30 minutes.",
    role: "Partner, Family Law Practice",
    detail: "12-attorney firm, Northeast",
  },
  {
    industry: "Corporate",
    quote: "We do M&A work and due diligence requires reviewing hundreds of documents. The agent pre-processes everything: categorizes it, flags the key issues, and gives my associates a starting point instead of a blank page. Deal timelines got shorter.",
    role: "Corporate Partner",
    detail: "Mid-market M&A practice, New York",
  },
  {
    industry: "Immigration",
    quote: "Immigration matters have long timelines and clients who need frequent updates. The agent tracks every case, sends status updates automatically, and alerts my team when government processing times change. Client satisfaction scores went up. Referrals followed.",
    role: "Managing Attorney",
    detail: "Immigration law firm, 6 attorneys",
  },
];

const faqs = LAW_FIRMS_FAQS;

const NAVY = "#0B1729";
const CREAM = "#F2F1ED";
const CREAM2 = "#FAFAF7";
const RED = "#D72B2B";

export default function LegalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AgentHero
        agentTypeId="legal"
        buildSlug="law"
        badge="Apollo[Claw] Law Edition"
        title={<>Bill More Hours.<br />Miss Zero Deadlines.</>}
        punch="The Law Agent. More Than AI. Your Firm's Operating System."
        sub="The best custom AI agent for a law firm is built around your practice areas, your intake and your case system. Apollo Claw builds that agent. It works with Clio, Filevine and other practice systems, and it handles client intake, deadlines, document summaries and client updates."
      />

      {/* Value Prop */}
      <section style={{ background: CREAM2 }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8 text-center">
          <div className="mb-8">
            <PageDates
              url="https://apolloclaw.ai/industries/law-firms"
              name="The Law Agent: AI for Law Firms"
              description="The Law Agent handles client intake, case follow-ups, deadline tracking and billing reminders for law firms."
              dateModified={UPDATED}
              show
              byline
              align="center"
            />
          </div>
          <p className="font-mono text-xs uppercase tracking-widest mb-6" style={{ color: RED }}>Legal Intelligence</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6" style={{ color: NAVY }}>
            The Best Attorneys Focus on Law. Not Admin.
          </h2>
          <p className="font-body text-lg leading-relaxed max-w-7xl mx-auto" style={{ color: "rgba(11,23,41,0.65)" }}>
            The Law Agent handles the administrative layer: intake, communication, deadline tracking, document routing, so your team spends time on legal work, not operational overhead.
          </p>
          <p className="font-body text-lg leading-relaxed max-w-7xl mx-auto mt-4" style={{ color: "rgba(11,23,41,0.65)" }}>
            Client intake takes too long. Deadlines pile up across dozens of matters. Clients call for status updates nobody has time to give. Billing gaps eat into revenue that was already earned.
          </p>
          <div className="mx-auto mt-10 max-w-7xl rounded-xl p-6 text-left" style={{ background: "#ffffff", border: "1px solid rgba(11,23,41,0.09)" }}>
            <p className="font-body text-base leading-relaxed" style={{ color: "rgba(11,23,41,0.75)" }}>
              Personal injury firm?{" "}
              <a href="/industries/personal-injury-law" className="font-bold underline underline-offset-4" style={{ color: RED }}>
                See how our AI intake specialist for injury law handles intake and case management.
              </a>
            </p>
            <p className="font-body text-base leading-relaxed mt-3" style={{ color: "rgba(11,23,41,0.75)" }}>
              Firm in New York City?{" "}
              <a href="/ai-consulting-nyc" className="font-bold underline underline-offset-4" style={{ color: RED }}>
                See our AI consulting for New York City.
              </a>
            </p>
            <p className="font-body text-base leading-relaxed mt-3" style={{ color: "rgba(11,23,41,0.75)" }}>
              Comparing legal AI?{" "}
              <a href="/compare/harvey-alternative-for-law-firms" className="font-bold underline underline-offset-4" style={{ color: RED }}>
                See how the Law Agent compares with Harvey
              </a>{" "}
              or{" "}
              <a href="/compare/lexis-ai-vs-ai-agent-for-law-firms" className="font-bold underline underline-offset-4" style={{ color: RED }}>
                with Lexis+ AI.
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* What It Does */}
      <section style={{ background: NAVY }} className="py-20 relative overflow-hidden">
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="container mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>What It Does</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">A Dedicated AI Agent for Law Firms</h2>
            <p className="font-body text-base" style={{ color: "rgba(255,255,255,0.55)" }}>Custom-configured for your practice area. Connected to your case management system. Running from day one.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
        background={CREAM2}
        heading="How One Matter Moves Through the Law Agent"
        intro="From first inquiry to captured time. Your attorneys make every legal call."
        steps={[
          { title: "An Inquiry Arrives", desc: "It comes in by intake form, website or email. The agent pre-screens it for your practice areas and collects the key facts." },
          { title: "The Right Attorney Gets a Summary", desc: "A qualified prospect is routed with a summary already written. The agent prompts your conflict check before the consultation is booked." },
          { title: "Documents Get Chased", desc: "The agent requests what the matter needs, tracks what arrives and follows up on what is missing." },
          { title: "Dates Stay in View", desc: "Court dates and filing deadlines are tracked, with alerts early enough to act. Attorneys still own the calendar." },
          { title: "Clients Hear From You", desc: "Status updates are drafted from what changed. Your team approves what goes out." },
          { title: "Time Gets Captured", desc: "An end-of-day prompt lists the matters each timekeeper touched." },
        ]}
      />

      {/* Process */}
      <section style={{ background: CREAM }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>The Process</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: NAVY }}>From Questionnaire to Running in About 15 Minutes</h2>
          </div>
          <div className="flex flex-col gap-0">
            {process.map((p, i) => (
              <div key={i} className="flex gap-8 relative">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold" style={{ background: NAVY, color: "#fff", zIndex: 1 }}>{i + 1}</div>
                  {i < process.length - 1 && <div className="w-[1px] flex-1 my-1" style={{ background: "rgba(11,23,41,0.12)" }} />}
                </div>
                <div className="pb-10">
                  <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: RED }}>{p.phase}</p>
                  <h3 className="font-display text-xl font-bold mb-2" style={{ color: NAVY }}>{p.title}</h3>
                  <p className="font-body text-base leading-relaxed" style={{ color: "rgba(11,23,41,0.6)" }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: NAVY }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>Client Results</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">What Law Firms Say After 30 Days</h2>
            <p className="font-body text-base" style={{ color: "rgba(255,255,255,0.5)" }}>Attorneys across practice areas are capturing more billable hours and losing fewer clients to slow follow-up.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-xl p-7" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: RED }}>{t.industry}</p>
                <p className="font-body text-sm leading-relaxed text-white mb-5">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="font-mono text-xs font-bold" style={{ color: RED }}>{t.role}</p>
                  <p className="font-mono text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>{t.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center font-mono text-xs mt-8" style={{ color: "rgba(255,255,255,0.25)" }}>Outcomes from real client engagements. Names and identifying details changed or withheld at client request.</p>
          <p className="text-center font-body text-base mt-6">
            <Link href={RESULTS_POST} className="font-bold underline underline-offset-4" style={{ color: "#ffffff" }}>
              Read the write-up: what three law firms got back in their first 30 days →
            </Link>
          </p>
        </div>
      </section>

      {/* Investment */}
      <section style={{ background: CREAM2 }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>Investment</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6" style={{ color: NAVY }}>Built for Firms That Are Done Leaving Billable Hours on the Table</h2>
          <p className="font-body text-lg leading-relaxed mb-10" style={{ color: "rgba(11,23,41,0.65)" }}>
            Every Law Agent deployment is set up around your firm, month to month with setup included. Book a consultation for a custom build.
          </p>
          <a href="https://cal.com/therealdaveo/dbdo-consultation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-bold uppercase transition-all hover:brightness-110" style={{ background: RED, color: "#ffffff", fontSize: 13, letterSpacing: "0.1em", padding: "14px 32px", borderRadius: 4, textDecoration: "none", boxShadow: "0 8px 24px rgba(215,43,43,0.35)" }}>
            Schedule Your Consultation
          </a>
        </div>
      </section>

      {/* Practice areas: the legal cluster under this hub (Oct 19 2026). */}
      <section style={{ background: CREAM }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>Practice Areas</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: NAVY }}>Set Up for the Way Your Practice Works</h2>
            <p className="font-body text-lg leading-relaxed" style={{ color: "rgba(11,23,41,0.65)" }}>
              The same Law Agent, with intake, checklists and calendars shaped to each practice.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {LAW_CLUSTER.filter((c) => c.slug !== "law-firms").map((c) => (
              <Link key={c.href} href={c.href} className="block rounded-xl p-6 transition-transform hover:-translate-y-0.5" style={{ background: CREAM2, border: "1px solid rgba(11,23,41,0.07)", textDecoration: "none" }}>
                <h3 className="font-display text-base font-bold mb-2" style={{ color: NAVY }}>{c.label}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(11,23,41,0.6)" }}>{c.desc}</p>
                <span className="font-body text-sm font-bold mt-3 inline-block" style={{ color: RED }}>Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: CREAM2 }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: NAVY }}>Frequently Asked Questions</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((f, i) => (
              <div key={i} className="rounded-xl p-7" style={{ background: "#ffffff", border: "1px solid rgba(11,23,41,0.07)" }}>
                <h3 className="font-display text-base font-bold mb-2" style={{ color: NAVY }}>{f.q}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(11,23,41,0.6)" }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CaseStudiesSection industryPath="/industries/law-firms" />
    </>
  );
}
