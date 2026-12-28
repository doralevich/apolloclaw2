import type { Metadata } from "next";
import UseCaseTemplate from "@/components/UseCaseTemplate";
import WorkflowSteps, { type Workflow } from "@/components/WorkflowSteps";
import { ACCOUNTING_FAQS, faqEntities } from "@/config/faqs";
import { OG_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "AI Agent for Accounting Firms and CPAs | Apollo Claw" },
  description:
    "AI agents for accounting firms and CPA practices. Automate client document collection, deadline reminders, status updates, and engagement letter tracking.",
  alternates: {
    canonical: "https://apolloclaw.ai/industries/accounting-firms",
  },
  openGraph: {
    images: OG_IMAGES,
    title: "AI for Accounting Firms & CPAs | Document Collection & Deadline Automation",
    description:
      "Apollo Claw AI agents for accounting firms. Automate client communication, document collection, deadline reminders, and reporting so your team handles the work, not the chase.",
    url: "https://apolloclaw.ai/industries/accounting-firms",
    type: "website",
  },
};

const uc = {
  agent: { typeId: "accounting", badge: "Apollo[Claw] Accounting Edition", punch: "Documents Collected, Deadlines Met" },
  label: "Accounting Firms",
  title: "AI for",
  subtitle: "Accounting Firms",
  description: "Apollo[Claw] helps CPA firms and financial services businesses automate the repetitive work that spikes during tax season and never fully goes away.",
  challenges: [
    "Document collection from clients taking weeks",
    "Deadline reminders sent manually for every client",
    "Repetitive client questions about status and timing",
    "Organizing and routing documents from multiple channels",
    "Year-end workflows buried in email",
    "Billing and engagement letter tracking",
  ],
  solutions: [
    { title: "Document Collection", desc: "AI sends automated document request sequences, follows up on missing items, and confirms receipt, without your team chasing every client." },
    { title: "Deadline Automation", desc: "Automatic deadline alerts for filing deadlines, extension requests, and client deliverables. No more manual calendar management." },
    { title: "Client Communication", desc: "AI drafts status updates, answers common questions, and keeps clients informed, so your team handles only what requires professional judgment." },
  ],
  results: [
    "Faster document turnaround from clients",
    "Fewer missed deadlines across your client base",
    "Staff time freed for higher-value advisory work",
    "Consistent client experience without more headcount",
  ],
};

const workflow: Workflow = {
  heading: "How Document Collection Works",
  intro: "One job, start to finish.",
  steps: [
    { title: "The Request Goes Out", desc: "The agent sends each client a list of the documents you need." },
    { title: "Missing Items Are Chased", desc: "It follows up on what has not arrived, so your staff do not have to." },
    { title: "Receipt Is Confirmed", desc: "It confirms what came in and routes it to the right place." },
    { title: "Your Team Steps In", desc: "Anything that needs professional judgment goes to your staff." },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://apolloclaw.ai/industries/accounting-firms#faq",
  mainEntity: faqEntities(ACCOUNTING_FAQS),
};

export default function AccountingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <UseCaseTemplate uc={uc} path="/industries/accounting-firms" />
      <WorkflowSteps background="#F2F1ED" {...workflow} />

      {/* FAQ */}
      <section style={{ background: "#FAFAF7" }} className="py-20">
        <div className="container mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: "#D72B2B" }}>FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: "#000000" }}>Frequently Asked Questions</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {ACCOUNTING_FAQS.map((f) => (
              <div key={f.q} className="rounded-xl p-7" style={{ background: "#ffffff", border: "1px solid rgba(11,23,41,0.07)" }}>
                <h3 className="font-display text-base font-bold mb-2" style={{ color: "#000000" }}>{f.q}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "#000000" }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
