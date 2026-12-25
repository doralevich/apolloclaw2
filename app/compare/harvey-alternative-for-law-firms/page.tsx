import LegalCompare, { legalCompareMetadata, type LegalCompareData } from "@/components/LegalCompare";

const data: LegalCompareData = {
  path: "/compare/harvey-alternative-for-law-firms",
  metaTitle: "Harvey Alternative for Small Law Firms",
  description:
    "Harvey is built for legal research, drafting and document review. The Law Agent handles intake, follow-up, deadlines and client updates. See which fits your firm.",
  published: "2026-12-25",
  product: "Harvey",
  trademarkOwner: "Harvey",
  title: <>The Harvey Alternative<br />for Small Law Firms</>,
  punch: "Harvey Helps With the Legal Work. The Law Agent Handles the Day Around It.",
  sub: "Harvey is built for legal research, drafting and document review. Apollo Claw's Law Agent is built for intake, follow-up, deadlines and client updates. Start with the one that fixes where your firm loses time.",
  theirs: {
    builtFor: "Legal research, drafting, contract review and large document reviews.",
    research: "Answers grounded in legal databases, including LexisNexis.",
    drafting: "Memos, briefs and contracts, including inside Word.",
    worksWith: "Microsoft 365 and iManage, among others.",
    start: "A demo with the sales team, then a quote.",
    sold: "Per seat. The total depends on seats, products and contract terms.",
  },
  chooseThem: [
    { title: "Research Fills the Day", desc: "Your attorneys spend their hours on case law, statutes and long memos." },
    { title: "You Review at Volume", desc: "Due diligence and document sets that run to thousands of files." },
    { title: "Your Files Live in iManage", desc: "Your firm already works in iManage and Word, and wants AI in the same place." },
  ],
  faqs: [
    {
      q: "What is a good Harvey alternative for a small law firm?",
      a: "It depends on the job. For legal research and large document reviews, compare Harvey with other legal research tools. If your firm loses its time to intake, follow-up, deadlines and client updates, Apollo Claw's Law Agent is built for that work.",
    },
    {
      q: "Is Harvey available to small law firms?",
      a: "Yes. Harvey says it is designed for firms of every size, and it has a page for small, boutique and mid-sized firms. You start with a demo, then get a quote for your team.",
    },
    {
      q: "Can a firm use both?",
      a: "Yes, because they do different jobs. Attorneys can research and draft in Harvey while the Law Agent handles inquiries, reminders and client updates.",
    },
    {
      q: "Does the Law Agent give legal advice?",
      a: "Your attorneys make every legal call. The agent collects facts, prepares drafts and summaries, and tracks dates. Your team approves what goes out.",
    },
  ],
  sources: [
    { label: "small and mid-sized firms", href: "https://www.harvey.ai/solutions/mid-sized-firms" },
    { label: "law firms", href: "https://www.harvey.ai/solutions/law-firms" },
    { label: "common questions", href: "https://help.harvey.ai/articles/harvey-faq" },
  ],
  checked: "December 2026",
};

export const metadata = legalCompareMetadata(data);

export default function HarveyAlternativePage() {
  return <LegalCompare data={data} />;
}
