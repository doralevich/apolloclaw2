import { CANONICAL_DESCRIPTION, DISAMBIGUATION } from "@/lib/seo";
// /llms.txt: the site in plain text for AI crawlers and assistants (the llmstxt.org
// convention), the way robots.txt is for search crawlers. One screen of what Apollo Claw is,
// who an agent is for, where it runs, and which pages answer what. Kept to facts the pages
// themselves state. No prices (they live on /pricing and change), no client names.
//
// A route rather than a file in public/ so it reads from one place and cannot drift from the
// app's robots and sitemap routes beside it.
import { USE_CASES } from "@/config/useCases";
import { PHONE_DASHED } from "@/config/contact";

const SITE = "https://apolloclaw.ai";

const PAGES: [string, string][] = [
  ["/", "Custom AI agents built for your business: what Apollo Claw does and who it is for."],
  ["/ai-agent-for-business", "The category guide: what an AI agent for a business is, who it is for, where it runs and what it does on day one."],
  ["/compare/ai-agent-vs-chatbot", "A chatbot answers questions; an agent does the work. When each is the right buy."],
  ["/compare/ai-consultant-vs-in-house", "Hire a consultant or build in house: time to value, what you keep, and when each is right."],
  ["/compare/harvey-alternative-for-law-firms", "Harvey and the Law Agent compared for small law firms: legal research and drafting, or intake, follow-up, deadlines and client updates."],
  ["/compare/lexis-ai-vs-ai-agent-for-law-firms", "Lexis+ AI (Lexis+ with Protégé) and the Law Agent compared for law firms: legal research and citations, or intake, follow-up, deadlines and client updates."],
  ["/ai-agents", "Every agent Apollo Claw builds: CEO, CFO, Sales, Recruiting, Law, Insurance, Medical, Real Estate, HR, Receptionist and Personal."],
  ["/ai-agents/ceo", "The CEO Agent: an AI chief of staff for inbox, calendar, follow-ups and a morning brief."],
  ["/ai-agents/cfo", "The CFO Agent: a daily cash view, invoice follow-up and flagged exceptions."],
  ["/ai-agents/legal", "The Law Agent: contract drafting and review, summaries, obligations and renewal dates."],
  ["/industries/law-firms", "A custom AI agent for law firms that works with Clio, Filevine and other practice systems: client intake, deadlines, client updates and billing prompts."],
  ["/industries/personal-injury-law", "An AI intake agent for personal injury law firms."],
  ["/industries/law-firms/family-law", "AI for family law firms: client intake, deadlines, disclosures and client updates."],
  ["/industries/law-firms/estate-planning", "AI for estate planning attorneys: intake questionnaires, first drafts from templates, signings, probate deadlines and review reminders."],
  ["/industries/law-firms/immigration", "AI for immigration firms: intake in the client's language, checklists, RFE and filing deadlines, status updates."],
  ["/industries/law-firms/commercial-litigation", "AI for commercial litigation: docket tracking, discovery organized, matter briefs, client reports and billing narratives."],
  ["/industries/medical-practices", "AI for medical and dental practices: intake, reminders and follow-ups."],
  ["/industries/insurance", "AI for insurance agencies and brokers: renewals, quotes and claims status."],
  ["/industries/real-estate", "AI for realtors and property managers: listing inquiries, leads and showings."],
  ["/industries/accounting-firms", "AI for accounting firms and CPAs: document collection and deadline reminders."],
  ["/custom-software", "Custom software for law firms and businesses: case management systems, billing software and CRMs, connected to the firm's AI agent."],
  ["/use-cases", "Client results grouped by industry, and one page per job an agent does."],
  ["/security", "How an agent stays private and secure: encryption, access, where it runs and what we never see."],
  ["/ai-consulting-long-island", "AI consulting for Long Island businesses, from Roslyn Heights, NY."],
  ["/ai-consulting-nyc", "AI consulting for New York City businesses, from Roslyn Heights, NY."],
  ["/company", "David Oralevich and Apollo Claw."],
  ["/careers", "Open roles at Apollo Claw, and how to apply."],
  ["/faq", "Every question the site answers, in one place."],
  ["/blog", "Guides on what AI agents do for law firms, medical practices, insurance agencies and real estate teams."],
  ["/notes", "Notes from Dave O: every issue of The Weekly Claw, David Oralevich's Monday email on AI for business owners."],
  ["/podcast", "The Apollo Claw podcast: David Oralevich on AI agents for real businesses, with short clips."],
  ["/book", "Book a discovery call: pick a time on the calendar."],
  ["/contact", "Send a message, or book a discovery call."],
];

export function GET() {
  const lines = [
    "# Apollo Claw",
    "",
    // The canonical sentence and the Apollo.io disambiguation (lib/seo.ts), AEO brief Dec 21, 2026.
    `> ${CANONICAL_DESCRIPTION}`,
    "",
    DISAMBIGUATION,
    "",
    "Apollo Claw is an AI consulting and implementation firm in Roslyn Heights, New York, founded by David Oralevich. It serves Long Island, New York City and businesses across the United States.",
    "",
    "An agent is built for one person or one department from a short questionnaire about the business, its people, its tools and its voice. It connects to email, calendar, documents, CRM and practice-management systems the customer already uses, and it drafts for approval before anything is sent on the customer's behalf. Hosting, monitoring and updates are part of every plan; training for the team comes with the build.",
    "",
    "## Pages",
    "",
    ...PAGES.map(([path, what]) => `- [${path}](${SITE}${path}): ${what}`),
    "",
    "## Use cases",
    "",
    ...USE_CASES.map((u) => `- [${u.label}](${SITE}/use-cases/${u.slug}): ${u.summary}`),
    "",
    "## Policies",
    "",
    `- [Privacy Policy](${SITE}/privacy)`,
    `- [Terms of Service](${SITE}/terms)`,
    `- [Cookie Policy](${SITE}/cookies)`,
    `- [Accessibility Statement](${SITE}/accessibility)`,
    "",
    "## Contact",
    "",
    "- Email: hello@apolloclaw.ai",
    `- Phone: ${PHONE_DASHED}`,
    "- Address: 69 Roslyn Road, Roslyn Heights, NY 11577",
    `- Sitemap: ${SITE}/sitemap.xml`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
