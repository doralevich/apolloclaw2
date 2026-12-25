// The day each page's WORDS last changed: the one place a static page's date is kept.
//
// Since Dec 21, 2026 (AEO brief: a visible "Last updated" that matches dateModified and the
// sitemap lastmod) everything reads from here, so the three can no longer disagree:
//   - app/sitemap.ts takes lastmod from here for every page listed.
//   - components/seo/PageModified.tsx writes a WebPage node with dateModified, except for a page
//     marked `ownNode`, which builds its own through components/PageDates.tsx (its date constant
//     reads from here too, so it matches).
//   - components/seo/LastUpdated.tsx shows "Last updated: <date>" at the end of the page, except
//     where the page already shows its date itself (`shown`).
// Before this, the home page said Oct 25 in its structured data and Oct 19 in the sitemap.
//
// Kept by hand: a change to a page's words updates its date here in the same commit. Metadata,
// schema and style edits leave it alone.
export type PageDate = {
  name: string;
  /** ISO day, YYYY-MM-DD. */
  modified: string;
  /** The page builds its own WebPage node (components/PageDates.tsx, or LegalPage/PracticeAreaPage). */
  ownNode?: true;
  /** The page already shows its date in its own layout. */
  shown?: true;
};

export const PAGE_DATES: Record<string, PageDate> = {
  // Pages that build their own WebPage node and read their date from here (Dec 21, 2026).
  "/": { name: "Custom AI Agents Built for Your Business", modified: "2026-12-25", ownNode: true },
  "/accessibility": { name: "Accessibility Statement", modified: "2026-10-09", ownNode: true, shown: true },
  "/ai-agent-for-business": { name: "AI Agents for Business", modified: "2026-12-25", ownNode: true },
  "/ai-agents": { name: "AI Agents", modified: "2026-12-22", ownNode: true, shown: true },
  "/ai-consulting-long-island": { name: "AI Consulting for Long Island Businesses", modified: "2026-10-27", ownNode: true, shown: true },
  "/blog/what-three-law-firms-got-back": { name: "What Three Law Firms Got Back", modified: "2026-12-22", ownNode: true, shown: true },
  "/company": { name: "About Apollo Claw", modified: "2026-12-22", ownNode: true, shown: true },
  "/compare/ai-agent-vs-chatbot": { name: "AI Agent vs Chatbot", modified: "2026-12-22", ownNode: true },
  "/compare/ai-consultant-vs-in-house": { name: "AI Consultant vs Building In House", modified: "2026-12-22", ownNode: true },
  "/compare/harvey-alternative-for-law-firms": { name: "Harvey Alternative for Small Law Firms", modified: "2026-12-25", ownNode: true, shown: true },
  "/compare/lexis-ai-vs-ai-agent-for-law-firms": { name: "Lexis+ AI vs AI Agent for Law Firms", modified: "2026-12-25", ownNode: true, shown: true },
  "/create-an-agent": { name: "Create an Agent", modified: "2026-12-22", ownNode: true },
  "/industries/law-firms": { name: "Law Agent: AI for Law Firms and Attorneys", modified: "2026-12-25", ownNode: true, shown: true },
  "/industries/law-firms/commercial-litigation": { name: "AI Agent for Commercial Litigation Firms", modified: "2026-12-22", ownNode: true },
  "/industries/law-firms/estate-planning": { name: "AI Agent for Estate Planning Firms", modified: "2026-12-22", ownNode: true },
  "/industries/law-firms/family-law": { name: "AI Agent for Family Law Firms", modified: "2026-12-22", ownNode: true },
  "/industries/law-firms/immigration": { name: "AI Agent for Immigration Law Firms", modified: "2026-12-22", ownNode: true },
  "/security": { name: "Security You Can Verify", modified: "2026-12-25", ownNode: true, shown: true },
  "/terms": { name: "Terms of Service", modified: "2026-11-12", ownNode: true, shown: true },
  "/privacy": { name: "Privacy Policy", modified: "2026-12-25", ownNode: true, shown: true },
  "/cookies": { name: "Cookie Policy", modified: "2026-09-26", ownNode: true, shown: true },
  // Listed only in the sitemap until now; it has no WebPage node of its own.
  "/blog/ai-assistant-for-ceo": { name: "AI Assistant for CEOs", modified: "2026-09-21" },
  "/ai-101": { name: "AI 101 for Business Owners", modified: "2026-09-27" },
  "/ai-agents/ceo": { name: "AI Chief of Staff for CEOs and Founders", modified: "2026-12-22" },
  "/ai-agents/cfo": { name: "AI CFO Agent: Cash and Invoices by 8 AM", modified: "2026-12-22" },
  "/ai-agents/hr": { name: "AI for Human Resources", modified: "2026-09-22" },
  "/ai-agents/legal": { name: "AI Agent for Contract Drafting and Review", modified: "2026-12-22" },
  "/ai-agents/personal-assistant": { name: "AI Personal Assistant for Executives", modified: "2026-09-08" },
  "/ai-agents/receptionist": { name: "AI Receptionist for Calls and Appointments", modified: "2026-09-04" },
  "/ai-agents/recruiting": { name: "AI for Recruiting & Staffing Agencies", modified: "2026-09-08" },
  "/ai-agents/sales": { name: "Sales AI Agent | AI-Powered Sales Assistant", modified: "2026-09-08" },
  "/ai-consulting-education": { name: "AI Consulting for Education", modified: "2026-10-04" },
  "/ai-consulting-nyc": { name: "AI Consulting in New York City", modified: "2026-12-22" },
  "/blog": { name: "AI Agent Guides & Insights", modified: "2026-09-27" },
  "/contact": { name: "Contact Apollo Claw | Book a Discovery Call", modified: "2026-09-21" },
  "/demo": { name: "Try our AI assistant", modified: "2026-09-26" },
  "/custom-software": { name: "Custom Software Development for Law Firms", modified: "2026-12-25" },
  "/enterprise": { name: "Enterprise AI Agents", modified: "2026-12-25" },
  "/faq": { name: "FAQ | AI Consulting Questions Answered", modified: "2026-12-25" },
  "/get-started": { name: "Get Started with Custom AI Implementation", modified: "2026-09-04" },
  "/how-it-works": { name: "How It Works | Apollo Claw AI Consulting Process", modified: "2026-12-21" },
  "/industries/accounting-firms": { name: "AI Agent for Accounting Firms and CPAs", modified: "2026-09-04" },
  "/industries/ecommerce": { name: "AI for E-Commerce Businesses", modified: "2026-09-08" },
  "/industries/financial-services": { name: "AI for Financial Services", modified: "2026-09-22" },
  "/industries/insurance": { name: "AI Agent for Insurance Agencies and Brokers", modified: "2026-12-22" },
  "/industries/medical-practices": { name: "AI Agent for Medical and Dental Practices", modified: "2026-12-22" },
  "/industries/nonprofit": { name: "AI Agent for Nonprofits and Donor Outreach", modified: "2026-09-04" },
  "/industries/personal-injury-law": { name: "AI Intake Specialist for Personal Injury Law", modified: "2026-12-22" },
  "/industries/private-equity": { name: "AI for PE-Backed Portfolio Companies", modified: "2026-12-22" },
  "/industries/professional-services": { name: "AI for Professional Services Firms", modified: "2026-12-22" },
  "/industries/real-estate": { name: "AI Agent for Realtors and Property Managers", modified: "2026-12-22" },
  "/integrations": { name: "Integrations", modified: "2026-09-27" },
  "/use-cases": { name: "Case Studies", modified: "2026-10-20" },
  "/use-cases/appointment-reminders": { name: "Appointment Reminders & No-Shows | AI Use Case", modified: "2026-10-04" },
  "/use-cases/client-intake": { name: "Client Intake & Screening | AI Use Case", modified: "2026-10-04" },
  "/use-cases/document-drafting": { name: "Document & Contract Drafting | AI Use Case", modified: "2026-10-04" },
  "/use-cases/follow-up": { name: "Follow-Up That Never Slips | AI Use Case", modified: "2026-10-04" },
  "/use-cases/front-desk": { name: "Front Desk & Call Handling | AI Use Case", modified: "2026-10-04" },
  "/use-cases/hr-requests": { name: "HR Requests & Onboarding | AI Use Case", modified: "2026-10-04" },
  "/use-cases/inbox-triage": { name: "Inbox Triage | AI Use Case", modified: "2026-10-04" },
  "/use-cases/invoicing-collections": { name: "Invoicing & Collections | AI Use Case", modified: "2026-10-04" },
  "/use-cases/lead-follow-up": { name: "Lead Follow-Up in Minutes | AI Use Case", modified: "2026-10-04" },
  "/use-cases/meeting-prep": { name: "Meeting Prep & Briefings | AI Use Case", modified: "2026-10-04" },
  "/use-cases/month-end-close": { name: "Month-End Close & Reporting | AI Use Case", modified: "2026-10-04" },
  "/use-cases/recruiting-pipeline": { name: "Recruiting & Candidate Pipeline | AI Use Case", modified: "2026-10-04" },
  "/use-cases/renewal-outreach": { name: "Renewal & Retention Outreach | AI Use Case", modified: "2026-10-04" },
  "/what-we-do": { name: "AI Strategy, Agents and Org-Wide Rollout", modified: "2026-09-27" },
};

/** A listed page's date. Throws at build time for a path that is not listed, so a page that reads
 *  its date from here cannot silently fall back to something else. */
export function pageDate(path: string): string {
  const entry = PAGE_DATES[path];
  if (!entry) throw new Error(`lib/page-dates.ts has no entry for ${path}`);
  return entry.modified;
}
