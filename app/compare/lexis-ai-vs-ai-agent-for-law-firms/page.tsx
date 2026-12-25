import LegalCompare, { legalCompareMetadata, type LegalCompareData } from "@/components/LegalCompare";

// LexisNexis is one company. Its AI product was Lexis+ AI and is now sold as Lexis+ with Protégé;
// people still search for the first name, so the page carries both.

const data: LegalCompareData = {
  path: "/compare/lexis-ai-vs-ai-agent-for-law-firms",
  metaTitle: "Lexis+ AI vs AI Agent for Law Firms",
  description:
    "Lexis+ AI, now Lexis+ with Protégé, is for legal research and drafting. The Law Agent handles intake, follow-up, deadlines and client updates. See which fits your firm.",
  published: "2026-12-25",
  product: "Lexis+ AI",
  trademarkOwner: "LexisNexis",
  title: <>Lexis+ AI or an AI Agent<br />for Your Law Firm?</>,
  punch: "Lexis Finds and Checks the Law. The Law Agent Keeps the Firm Moving.",
  sub: "Lexis+ AI, now called Lexis+ with Protégé, is built for legal research, analysis and drafting. Apollo Claw's Law Agent is built for intake, follow-up, deadlines and client updates. If your firm already has Lexis, keep it.",
  theirs: {
    builtFor: "Legal research, analysis and drafting.",
    research: "Conversational research grounded in LexisNexis content, with citation checking.",
    drafting: "Transactional documents, motions, briefs and client correspondence.",
    worksWith: "Word, Outlook and Teams, plus iManage, NetDocuments and SharePoint with the right subscription.",
    start: "A free trial or a conversation with LexisNexis.",
    sold: "Pricing varies with your organization's needs.",
  },
  chooseThem: [
    { title: "You Need Authority", desc: "Your attorneys want case law and statutes with citations they can check." },
    { title: "You Draft From Research", desc: "Motions, briefs and memos built on the sources behind them." },
    { title: "Your Firm Runs on Lexis", desc: "Your team already knows LexisNexis and wants AI in the same place." },
  ],
  faqs: [
    {
      q: "Is the Law Agent a replacement for Lexis?",
      a: "They do different jobs. Keep Lexis for legal research and citations. The Law Agent handles the work around it: intake, follow-up, deadlines, document organization and client updates.",
    },
    {
      q: "What happened to Lexis+ AI?",
      a: "LexisNexis now calls it Lexis+ with Protégé. Protégé is the name of its AI assistant.",
    },
    {
      q: "Can a firm use both?",
      a: "Yes. Attorneys research and draft in Lexis while the Law Agent answers inquiries, tracks dates and prepares client updates for your team to approve.",
    },
    {
      q: "Does the Law Agent give legal advice?",
      a: "Your attorneys make every legal call. The agent collects facts, prepares drafts and summaries, and tracks dates. Your team approves what goes out.",
    },
  ],
  sources: [
    { label: "Lexis+ with Protégé", href: "https://www.lexisnexis.com/en-us/products/lexis-plus-protege.page" },
    { label: "integrations", href: "https://www.lexisnexis.com/en-us/products/lexis-plus-protege/integrations.page" },
  ],
  checked: "December 2026",
};

export const metadata = legalCompareMetadata(data);

export default function LexisComparisonPage() {
  return <LegalCompare data={data} />;
}
