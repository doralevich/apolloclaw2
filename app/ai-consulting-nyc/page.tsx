import type { Metadata } from "next";
import Link from "next/link";
import SeoLanding, { type SeoLandingData } from "@/components/SeoLanding";
import { OG_IMAGES, ORG_REF, breadcrumbJsonLd } from "@/lib/seo";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import { PHONE_E164 } from "@/config/contact";
import { NYC_FAQS, faqEntities } from "@/config/faqs";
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
// FAQPage is here because the page renders NYC_FAQS in full (DECISIONS.md, Dec 28 2026).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://apolloclaw.ai/ai-consulting-nyc#service",
      name: "AI Consulting for New York City Businesses",
      serviceType: "AI Consulting and Implementation",
      description:
        "AI consulting for New York City businesses. Private AI agents, hands-on implementation, team training and support across the five boroughs and the tri-state area.",
      url: "https://apolloclaw.ai/ai-consulting-nyc",
      areaServed: [
        { "@type": "City", name: "New York City" },
        { "@type": "Place", name: "Manhattan" },
        { "@type": "Place", name: "Brooklyn" },
        { "@type": "Place", name: "Queens" },
        { "@type": "Place", name: "The Bronx" },
        { "@type": "Place", name: "Staten Island" },
        { "@type": "Place", name: "Tri-State Area" },
      ],
      provider: ORG_REF,
    },
    breadcrumbJsonLd([
      { name: "Home", url: "https://apolloclaw.ai/" },
      { name: "AI Consulting New York City", url: "https://apolloclaw.ai/ai-consulting-nyc" },
    ]),
    {
      "@type": "FAQPage",
      "@id": "https://apolloclaw.ai/ai-consulting-nyc#faq",
      mainEntity: faqEntities(NYC_FAQS),
    },
  ],
};

const phoneLink = (
  <a href={`tel:${PHONE_E164}`} className="whitespace-nowrap underline">
    516-814-9976
  </a>
);

const data: SeoLandingData = {
  hero: {
    label: "New York City",
    title: "AI Consulting for New York City",
    titleAccent: "Businesses",
    description: (
      <>
        Apollo Claw provides AI consulting for New York City businesses. We build private AI agents, connect them to the tools you use, train your team and support you after launch. We are based in Roslyn Heights on{" "}
        <Link href="/ai-consulting-long-island" className="underline">Long Island</Link> and serve all five boroughs and the tri-state area. Call {phoneLink}.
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
        "In New York, a slow reply can cost you the client. An agent keeps the replies, reminders and follow-ups moving while your team does the work only people can do.",
      items: [
        { title: "Speed to Value", desc: "We start with one job, not twenty. We handle the build, the connections and the training. Your team starts with work that matters." },
        { title: "Serious Security, Less Bloat", desc: "You get a private environment, limited access and written security policies. You skip the year-long rollout." },
        { title: "Hands-On, Start to Finish", desc: "We work in your tools and your workflows. You get a working agent, not a strategy document." },
      ],
    },
    {
      type: "columns",
      kicker: "What We Do",
      heading: "What Apollo Claw Does for New York",
      headingAccent: "Businesses",
      intro:
        "An AI agent is software that takes action for you. A chatbot answers questions. An agent reads the email, drafts the reply, updates the record and follows up. We design, build and run agents like that, each one made for one person or one department.",
      items: [
        { title: "Find the Right First Job", desc: "We look at how work moves through your business. We find the task that eats the most hours and follows a clear pattern. That is where the first agent goes." },
        { title: "Build the Agent", desc: "We set up your agent around your rules, your documents and your way of writing. It is tested on real scenarios from your business before go-live." },
        { title: "Connect Your Tools", desc: "Your agent works with the systems you already have. That can include Google Workspace, Microsoft 365, Slack, your calendar, your CRM and your accounting software." },
        { title: "Set the Limits", desc: "You decide what the agent handles alone. You decide what waits for approval. You decide what goes straight to a person." },
        { title: "Train Your People", desc: "Your team learns how to hand work to the agent and check what comes back. They reach it by email, Slack or Telegram. No technical background is needed." },
        { title: "Stay After Launch", desc: "We host, monitor and update your agent. We tune it as your work changes. When the first agent has earned it, you can add another." },
      ],
    },
    {
      type: "links",
      kicker: "Industries",
      heading: "Industries We Serve in",
      headingAccent: "New York City",
      intro: "Each field has its own deadlines, systems and rules. These pages show what an agent takes on in yours.",
      links: [
        { label: "Law Firms", desc: "Intake, deadlines, documents and billing. The agent can connect to platforms like Clio, Filevine and MyCase. Attorneys make every legal call.", href: "/industries/law-firms" },
        { label: "Personal Injury", desc: "An injury inquiry arrives. The agent collects the facts, checks them against your case criteria and books the consultation.", href: "/industries/personal-injury-law" },
        { label: "Immigration Law", desc: "Filing windows, evidence request deadlines and document checklists stay in view. Missing documents get chased.", href: "/industries/law-firms/immigration" },
        { label: "Family Law", desc: "Sensitive intake, financial disclosures and hearing dates, kept organized for the attorney.", href: "/industries/law-firms/family-law" },
        { label: "Estate Planning", desc: "Intake questionnaires go out and come back. First drafts start from your own templates.", href: "/industries/law-firms/estate-planning" },
        { label: "Commercial Litigation", desc: "Docket dates and discovery deadlines are tracked, so the team sees what is coming.", href: "/industries/law-firms/commercial-litigation" },
        { label: "Real Estate and Property Management", desc: "Lead replies, showings, listing copy and transaction deadlines. The agent keeps your CRM current as it goes.", href: "/industries/real-estate" },
        { label: "Insurance Agencies and Brokers", desc: "Renewal outreach, quote follow-up, certificate requests and claims updates. Producers step in for coverage decisions.", href: "/industries/insurance" },
        { label: "Medical and Dental Practices", desc: "Scheduling, reminders, intake and recall. Built for HIPAA environments. Anything clinical goes to your staff.", href: "/industries/medical-practices" },
        { label: "Accounting Firms and CPAs", desc: "Document requests, filing deadlines and client status updates. Judgment, advice and filings stay with your team.", href: "/industries/accounting-firms" },
        { label: "Education", desc: "Admissions, financial aid and registrar questions, answered with help from the systems your staff already runs.", href: "/ai-consulting-education" },
        { label: "Larger Organizations", desc: "Several departments, a vendor review and a security packet. See how we work with enterprise teams.", href: "/enterprise" },
      ],
    },
    {
      type: "columns",
      kicker: "Workflows",
      heading: "What the Work Looks Like,",
      headingAccent: "Job by Job",
      intro: "These are examples of how an agent can run a job from start to finish. Yours is built around your own steps and your own approval rules.",
      items: [
        { title: "A Law Firm Inquiry", desc: "A prospect fills out your form at night. The agent asks your intake questions and collects the key facts. It checks the matter against your practice areas. In the morning, the right attorney has a written summary." },
        { title: "A Rental or Sales Lead", desc: "A lead comes in from a listing. The agent replies and asks about timing and needs. It schedules the showing and sends the reminder. Afterward it asks for feedback and updates your CRM." },
        { title: "An Insurance Renewal", desc: "A policy comes up for renewal. Outreach typically starts 90 days out. The agent follows up and answers common questions. Clients who do not reply go to your team. Your producer handles the coverage advice." },
        { title: "A Patient Appointment", desc: "The agent reads your open times and books by your rules. It sends the intake form and the reminder. If the patient misses the visit, it reaches out to reschedule. Clinical questions go to your staff." },
        { title: "Tax Season Documents", desc: "The agent sends each client a list of what you need. It tracks what arrived and what did not. It chases the missing items and confirms receipt. Your staff picks up when the file is ready to review." },
        { title: "Overdue Invoices", desc: "The agent checks which invoices are past due. It drafts a follow-up for each one in your tone. You approve the ones you want to see first. Exceptions are flagged for your finance team." },
        { title: "A Morning Briefing", desc: "Before your first meeting, the agent sorts the inbox and reads the calendar. It pulls the background on who you are seeing. You start with a short brief and a set of drafted replies." },
        { title: "An After-Hours Call", desc: "The Receptionist Agent answers and finds out what the caller needs. It can book the appointment on your live calendar. Urgent calls go to whoever is on call. Everything else is written up and routed." },
        { title: "An Employee Question", desc: "Someone asks about time off or expenses. The agent answers from your own handbook. It sends the request to the right approver. Complaints and other sensitive matters go straight to a person." },
      ],
    },
    {
      type: "links",
      kicker: "Agents by Role",
      heading: "Start With the Person Who Is",
      headingAccent: "Overloaded",
      intro: "Some businesses start with an industry workflow. Others start with one busy person. Both work.",
      links: [
        { label: "Founders and Executives", desc: "Inbox triaged, meetings prepared and follow-ups drafted for your approval.", href: "/ai-agents/ceo" },
        { label: "Finance Teams", desc: "A daily cash view, invoice follow-up and flagged exceptions.", href: "/ai-agents/cfo" },
        { label: "Legal and Contracts", desc: "First drafts and redlines that start from your templates and positions.", href: "/ai-agents/legal" },
        { label: "Sales Teams", desc: "Leads followed up and the pipeline kept current.", href: "/ai-agents/sales" },
        { label: "Recruiting", desc: "Candidate communication and interview scheduling, with people making the hiring decisions.", href: "/ai-agents/recruiting" },
        { label: "Human Resources", desc: "Policy questions, time-off requests and onboarding steps tracked to the end.", href: "/ai-agents/hr" },
        { label: "Front Desk", desc: "Calls answered, messages routed and appointments booked.", href: "/ai-agents/receptionist" },
        { label: "Personal Assistant", desc: "Scheduling, reminders and the small tasks that fill a day.", href: "/ai-agents/personal-assistant" },
      ],
    },
    {
      type: "steps",
      kicker: "How It Works",
      heading: "How an Engagement",
      headingAccent: "Works",
      steps: [
        { title: "Discovery Call", desc: "You tell us where the week goes. We ask about your tools, your team and your rules. If an agent is not the answer, we say so." },
        { title: "Workflow Map", desc: "We map the job step by step. We agree on what the agent does, what it can see and where it stops." },
        { title: "Build and Connect", desc: "We build the agent and connect it to the systems you approve. Each connection gets only the access it needs." },
        { title: "Test on Real Scenarios", desc: "We run the agent through situations from your business. You see its work before any client does." },
        { title: "Launch and Train", desc: "Your people learn to assign work, review drafts and correct the agent. You set the approval rules." },
        { title: "Support and Expand", desc: "We monitor and tune the agent after launch. When it is doing its job well, we can look at the next one." },
      ],
    },
    {
      type: "compare",
      kicker: "The Difference",
      heading: "A Chat Tool or a",
      headingAccent: "Private Agent?",
      intro: "Many New York teams already use an AI chat tool. It is useful for writing and research. A private agent does a different job.",
      columns: ["AI Chat Tool", "Apollo Claw Agent"],
      rows: [
        { label: "How work starts", a: "Someone opens a window and types a request.", b: "Work starts when an email, a lead or a deadline arrives." },
        { label: "Who does the next step", a: "Your team copies the answer into the right place.", b: "The agent drafts, files, updates and follows up." },
        { label: "What it knows", a: "What each person tells it.", b: "Your workflows, your documents and your preferences." },
        { label: "Who sets it up", a: "Your team works it out.", b: "We build it, connect it and train your people." },
        { label: "Good fit", a: "One-off questions, drafts and research.", b: "Repeat work that follows a pattern and touches your systems." },
      ],
      note: (
        <>
          Want the longer answer? Read{" "}
          <Link href="/compare/ai-agent-vs-chatbot" className="font-bold underline">AI agent vs. chatbot</Link> or{" "}
          <Link href="/compare/ai-consultant-vs-in-house" className="font-bold underline">AI consultant vs. building in house</Link>.
        </>
      ),
    },
    {
      type: "columns",
      kicker: "Private by Design",
      heading: "How We Handle Your",
      headingAccent: "Data",
      intro: (
        <>
          New York businesses hold sensitive files. Client confidences, patient records and financials all need care. Our{" "}
          <Link href="/security" className="font-bold underline">Security page</Link> lists what is in place and what is still open.
        </>
      ),
      items: [
        { title: "A Private Environment", desc: "Your agent runs in an environment reserved for you. It connects to your own accounts. Your email, documents and records stay where they already are." },
        { title: "Limited Access", desc: "The agent gets the least access it needs to do its job. You approve each connection before it is made. We see only what you grant." },
        { title: "Encrypted", desc: "Data is encrypted in transit and at rest." },
        { title: "Your Data Is Not for Sale", desc: "We do not sell, share or monetize your data. What you put in stays yours." },
        { title: "Approval Before It Goes Out", desc: "You choose which messages wait for a person. Start strict. Loosen the rules only when you are comfortable." },
        { title: "Ready for Your Review", desc: "Your IT team or counsel can ask for our vendor security packet, our written policies and a data-processing agreement." },
      ],
    },
    {
      type: "columns",
      kicker: "New York Rules",
      heading: "Local Rules to Raise",
      headingAccent: "Early",
      intro: "We are not a law firm, and this is not legal advice. These points come up when a New York business brings in AI. Settle them with your counsel before the build.",
      items: [
        {
          title: "AI in Hiring",
          desc: (
            <>
              New York City has a law on automated hiring tools. It is{" "}
              <a href="https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page" target="_blank" rel="noopener noreferrer" className="underline">Local Law 144</a>. A covered tool needs a bias audit within one year of its use. Information about the audit must be public. Candidates or employees must get certain notices. If you want AI in hiring, tell us on the first call.
            </>
          ),
        },
        {
          title: "Private Information",
          desc: (
            <>
              New York&apos;s{" "}
              <a href="https://ag.ny.gov/resources/organizations/data-breach-reporting/shield-act" target="_blank" rel="noopener noreferrer" className="underline">SHIELD Act</a>{" "}
              asks businesses that hold private information to keep reasonable safeguards. Choosing capable service providers is one of them. So is putting those safeguards in the contract. We can share our policies and a data-processing agreement for that review.
            </>
          ),
        },
        { title: "Licensed Work", desc: "Legal advice stays with attorneys. Clinical decisions stay with clinicians. Coverage advice stays with licensed producers. The agent prepares the work and hands it to the right person." },
      ],
    },
    {
      type: "columns",
      kicker: "Areas Served",
      heading: "All Five Boroughs and the",
      headingAccent: "Tri-State Area",
      intro: "Our office is at 69 Roslyn Road in Roslyn Heights, New York. Discovery, setup and training can happen by video, so your location in the city does not hold up the work.",
      items: [
        { title: "Manhattan", desc: "For law firms, finance teams, agencies and medical offices. Common starting points are intake, inbox triage and meeting preparation." },
        { title: "Brooklyn", desc: "For growing companies, creative studios, real estate teams and local practices. Common starting points are lead replies, scheduling and invoices." },
        { title: "Queens", desc: "For medical and dental offices, immigration firms, insurance agencies and contractors. Common starting points are calls, documents and appointment reminders." },
        { title: "The Bronx", desc: "For property managers, health practices, distributors and service businesses. Common starting points are requests, scheduling and follow-up." },
        { title: "Staten Island", desc: "For family firms, contractors, accountants and professional offices. Common starting points are calls, estimates and overdue invoices." },
        {
          title: "Beyond the City",
          desc: (
            <>
              We also serve{" "}
              <Link href="/ai-consulting-long-island" className="font-bold underline">Nassau and Suffolk businesses</Link>, the wider tri-state area and companies across the United States.
            </>
          ),
        },
      ],
    },
    {
      type: "bullets",
      kicker: "Fit",
      heading: "Is an AI Agent Right for You",
      headingAccent: "Right Now?",
      intro: "An agent is a good fit for some work and a poor fit for other work. Here is how to tell.",
      bullets: [
        "Good fit: the same task comes up every day or every week",
        "Good fit: leads, clients or patients wait too long for a reply",
        "Good fit: your team copies information from one system to another",
        "Good fit: one person holds the whole process in their head",
        "Wait: the process changes every time and nobody agrees on the steps",
        "Wait: no one on your team has time to review the agent's early work",
        "Poor fit: you want software to make legal, medical or hiring decisions",
        "Poor fit: you only need help with writing now and then. A chat tool will do",
      ],
    },
    {
      type: "faq",
      kicker: "Questions",
      heading: "AI Consulting in New York City:",
      headingAccent: "Your Questions",
      items: NYC_FAQS,
    },
    {
      type: "cta",
      heading: "Tell Us Where Your Week Goes. We Will Show You Where to",
      headingAccent: "Start.",
      sub: (
        <>
          Book a discovery call or call {phoneLink}. Bring one task you are tired of doing. We will talk through whether an agent can take it on.
        </>
      ),
      button: { label: "Book a Discovery Call", href: SCHEDULE_CONSULT_URL },
    },
  ],
};

export default function AiConsultingNycPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SeoLanding data={data} />
      <FaqLink group="general" text="More questions about AI agents?" />
    </>
  );
}
