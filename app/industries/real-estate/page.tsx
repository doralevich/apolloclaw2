import type { Metadata } from "next";
import { agentOgImages, ORG_REF } from "@/lib/seo";
import AgentHero from "@/components/AgentHero";
import WorkflowSteps, { type Workflow } from "@/components/WorkflowSteps";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { REAL_ESTATE_FAQS, faqEntities } from "@/config/faqs";

export const metadata: Metadata = {
  title: { absolute: "AI Agent for Realtors and Property Managers | Apollo Claw" },
  description:
    "For realtors and property managers: the Real Estate Agent answers listing inquiries in minutes, follows up with every lead and keeps tenants informed.",
  alternates: {
    canonical: "https://apolloclaw.ai/industries/real-estate",
  },
  openGraph: {
    images: agentOgImages("realestate"),
    title: "AI Follow-Up for Realtors | Client Communication & Lead Automation",
    description:
      "AI client communication and follow-up for real estate agents. Responds to leads, manages your CRM, and coordinates showings automatically.",
    url: "https://apolloclaw.ai/industries/real-estate",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://apolloclaw.ai/industries/real-estate#service",
      name: "The Real Estate Agent: AI for Real Estate Professionals",
      description: "AI assistant for real estate agents that automates lead follow-up, listing management, showing coordination, and CRM updates.",
      provider: ORG_REF,
      url: "https://apolloclaw.ai/industries/real-estate",
      serviceType: "AI Automation for Real Estate Agents",
      areaServed: "United States",
    },
    {
      "@type": "FAQPage",
      "@id": "https://apolloclaw.ai/industries/real-estate#faq",
      mainEntity: faqEntities(REAL_ESTATE_FAQS),
    },
  ],
};

const features = [
  { title: "Lead Follow-Up", desc: "AI follows up with leads within minutes, qualifies their timeline and needs, and schedules showings, before they call someone else." },
  { title: "Listing Management", desc: "Listing descriptions written, status changes communicated, and syndication updates handled automatically across every platform." },
  { title: "Showing Coordination", desc: "Schedules confirmed, reminders sent, and feedback collected after every showing without you touching your calendar." },
  { title: "Transaction Coordination", desc: "Deadline tracking, document requests, and status updates keep transactions moving without constant manual oversight." },
  { title: "CRM Automation", desc: "Contact records updated, interactions logged, and high-priority leads flagged so your CRM is always current." },
  { title: "Client Communication", desc: "Check-ins, status updates, and milestone notifications sent automatically so every client feels informed throughout the process." },
];

const process = [
  {
    phase: "Setup",
    title: "Your Agent Is Built",
    desc: "We build your agent around how you work, private and secure, and run it through real scenarios before go-live. Connect your CRM and calendar and it is set for your market, your lead sources, and your workflow. Every technical step is handled for you.",
  },
  {
    phase: "First Week Live",
    title: "Your Agent Goes to Work",
    desc: "Leads get followed up within minutes. Showings get confirmed automatically. CRM updates happen without you touching them. You focus on the deals.",
  },
  {
    phase: "Month 1+",
    title: "It Gets Smarter Over Time",
    desc: "The agent learns your preferred follow-up cadence, your client communication style, and your transaction workflow, and each month it reaches more leads before anyone else does.",
  },
];

const testimonials = [
  {
    industry: "Residential",
    quote: "I was losing leads because I couldn't follow up fast enough. The Real Estate Agent follows up, qualifies the buyer, and schedules the showing.",
    role: "Licensed Real Estate Agent",
    detail: "Boutique residential brokerage, Northeast",
  },
  {
    industry: "Brokerage",
    quote: "Managing 30 agents meant 30 different ways of handling leads. Now everyone's follow-up is consistent, fast, and professional. The agent runs it all. My job became managing outcomes instead of managing process.",
    role: "Principal Broker & Owner",
    detail: "Independent brokerage, 30 agents",
  },
  {
    industry: "Commercial",
    quote: "Commercial deals have long timelines and a lot of touchpoints. The agent keeps every prospect warm, follows up on every LOI, and makes sure nothing goes quiet. I stopped losing deals to inattention.",
    role: "Commercial Real Estate Broker",
    detail: "Office and industrial, Mid-Atlantic",
  },
  {
    industry: "Luxury",
    quote: "In the luxury market, speed and professionalism are everything. The agent sends personalized follow-up within minutes of every inquiry. My prospects think I have a concierge team. In a way, I do.",
    role: "Luxury Residential Agent",
    detail: "Top 1% producer, Long Island",
  },
  {
    industry: "Property Management",
    quote: "Tenant inquiries, maintenance requests, lease renewals, the agent handles the first response on all of it. My team only steps in when a decision is needed. Our response times are down to under five minutes.",
    role: "Owner, Property Management Company",
    detail: "350-unit portfolio, New York",
  },
  {
    industry: "Development",
    quote: "Pre-selling a development means managing hundreds of prospects at different stages. The agent keeps every conversation going, sends updates as construction milestones hit, and books appointments for my sales team. The pipeline runs itself.",
    role: "VP of Sales, Real Estate Developer",
    detail: "Mixed-use development, Queens",
  },
];

const faqs = REAL_ESTATE_FAQS;

const workflow: Workflow = {
  heading: "How a New Lead Gets Handled",
  intro: "One job, start to finish.",
  steps: [
    { title: "The Lead Comes In", desc: "The agent replies within minutes, at any time of day." },
    { title: "Needs Are Qualified", desc: "It asks about timeline and needs." },
    { title: "A Showing Is Scheduled", desc: "It schedules, confirms and sends reminders." },
    { title: "Feedback and Follow-Up", desc: "It collects feedback after the showing and keeps your CRM current." },
  ],
};

const NAVY = "#0B1729";
const CREAM = "#F2F1ED";
const CREAM2 = "#FAFAF7";
const RED = "#D72B2B";

export default function RealEstatePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AgentHero
        agentTypeId="realestate"
        badge="Apollo[Claw] Real Estate Edition"
        title={<>List More. Close More.<br />Follow Up on Everything.</>}
        punch="The Real Estate Agent. More Than AI. Your Deal Operating System."
        sub="The Real Estate Agent handles lead follow-up, listing management, showing coordination, and client communication so you can focus on closing deals."
      />
      {/* Value Prop */}
      <section style={{ background: CREAM2 }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest mb-6" style={{ color: RED }}>Real Estate Intelligence</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6" style={{ color: "#000000" }}>
            The Best Agents Focus on Relationships. Not Repetition.
          </h2>
          <p className="font-body text-lg leading-relaxed max-w-7xl mx-auto" style={{ color: "#000000" }}>
            The Real Estate Agent handles the repetitive work, follow-up, scheduling, status updates, CRM maintenance, so you can stay focused on what actually closes deals.
          </p>
          <p className="font-body text-lg leading-relaxed max-w-7xl mx-auto mt-4" style={{ color: "#000000" }}>
            Leads go cold because follow-up is slow. Deals stall because coordination takes too long. CRM updates fall behind because there are never enough hours in the day.
          </p>
        </div>
      </section>

      {/* What It Does */}
      <section style={{ background: NAVY }} className="py-20 relative overflow-hidden">
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="container mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>What It Does</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">A Dedicated AI Agent for Real Estate Professionals</h2>
            <p className="font-body text-base" style={{ color: "rgba(255,255,255,0.55)" }}>Custom-configured for your market. Connected to your CRM. Running from day one.</p>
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

      {/* Process */}
      <section style={{ background: CREAM }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>The Process</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: "#000000" }}>From First Call to Working Agent</h2>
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
                  <h3 className="font-display text-xl font-bold mb-2" style={{ color: "#000000" }}>{p.title}</h3>
                  <p className="font-body text-base leading-relaxed" style={{ color: "#000000" }}>{p.desc}</p>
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
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">What Real Estate Professionals Say After 30 Days</h2>
            <p className="font-body text-base" style={{ color: "rgba(255,255,255,0.5)" }}>Agents and brokers across the country are converting more leads and closing more deals.</p>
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
        </div>
      </section>

      {/* Investment */}
      <section style={{ background: CREAM2 }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>Investment</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6" style={{ color: "#000000" }}>Built for Agents Who Are Done Losing Leads to Slow Follow-Up</h2>
          <p className="font-body text-lg leading-relaxed mb-10" style={{ color: "#000000" }}>
            Every Real Estate Agent deployment is set up around your business. Book a discovery call and we will scope yours with you.
          </p>
          <a href="https://cal.com/therealdaveo/dbdo-consultation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-bold transition-all hover:brightness-110" style={{ background: RED, color: "#ffffff", fontSize: 15, padding: "14px 32px", borderRadius: 8, textDecoration: "none" }}>
            Book a Discovery Call
          </a>
        </div>
      </section>

      <WorkflowSteps background={CREAM2} {...workflow} />

      {/* FAQ */}
      <section style={{ background: CREAM }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: "#000000" }}>Frequently Asked Questions</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((f, i) => (
              <div key={i} className="rounded-xl p-7" style={{ background: CREAM2, border: "1px solid rgba(11,23,41,0.07)" }}>
                <h3 className="font-display text-base font-bold mb-2" style={{ color: "#000000" }}>{f.q}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "#000000" }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CaseStudiesSection industryPath="/industries/real-estate" />
    </>
  );
}
