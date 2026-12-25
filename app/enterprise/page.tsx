import type { Metadata } from "next";
import Link from "next/link";
import { FileCheck2, Lock, Scale, ShieldCheck } from "lucide-react";
import { HOME_AGENTS } from "@/components/home/agents";
import {
  H2, NAVY, PAPER, PAPER_MUTED, PrimaryButton, RED, Section, SoftLink, TAN, TAN_INK,
  TAN_INK_MUTED, TextureBackground,
} from "@/components/home/ui";
import { SCHEDULE_CONSULT_CTA, SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import { OG_IMAGES } from "@/lib/seo";

// Enterprise, cut to two sections on Dec 25 2026 (David: "I also don't like the enterprise page"): the
// departments agents work in, and what a security review gets. Every security fact is stated on
// /security too. The sitewide PreFooter closes the page.

const URL = "https://apolloclaw.ai/enterprise";
const TITLE = "Enterprise AI Agents | Apollo Claw";
const DESCRIPTION =
  "Private AI agents for leadership, finance, legal, sales and hiring teams, with the security documentation your review team expects.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: OG_IMAGES, title: TITLE, description: DESCRIPTION, url: URL, type: "website" },
};

function agent(label: string) {
  const found = HOME_AGENTS.find((a) => a.label === label);
  if (!found) throw new Error(`/enterprise: no agent named "${label}"`);
  return found;
}

const REVIEW = [
  { Icon: Lock, title: "Private by Design", body: "One environment per organization, encrypted in transit and at rest." },
  { Icon: FileCheck2, title: "Twelve Written Policies", body: "Plus a vendor security packet for your review team." },
  { Icon: ShieldCheck, title: "Controlled Access", body: "MFA on every admin account, and only the systems you connect." },
  { Icon: Scale, title: "Ready for Legal", body: "A data-processing agreement, and data export or deletion on request." },
];

const DEPARTMENTS: { name: string; body: string; agent: string }[] = [
  { name: "Leadership", body: "Briefed before every meeting.", agent: "The CEO Agent" },
  { name: "Finance", body: "Reports ready for close.", agent: "The CFO Agent" },
  { name: "Legal", body: "Contracts drafted, dates tracked.", agent: "The Law Agent" },
  { name: "Sales", body: "Every lead followed up.", agent: "The Sales Agent" },
  { name: "Hiring", body: "Candidates screened and scheduled.", agent: "The Recruiting Agent" },
];

export default function EnterprisePage() {
  return (
    <>
      <section style={{ background: NAVY }} className="relative overflow-hidden">
        <TextureBackground />
        <div className="container relative z-10 mx-auto max-w-7xl px-5 py-16 text-center md:px-8 md:py-20">
          <h1
            className="font-heading mx-auto max-w-[56rem] text-[clamp(2.4rem,5.1vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight"
            style={{ color: PAPER, textWrap: "balance" }}
          >
            Enterprise AI Agents, Built for Each Team.
          </h1>
          <p className="font-body mx-auto mt-5 max-w-[40rem] text-[1.2rem] leading-[1.55]" style={{ color: PAPER_MUTED }}>
            Start with one team, then add the next. One partner for all of them.
          </p>
          <div className="mt-8">
            <PrimaryButton href={SCHEDULE_CONSULT_URL} external>{SCHEDULE_CONSULT_CTA}</PrimaryButton>
          </div>
        </div>
      </section>

      <Section bg="#FFFFFF">
        <H2 light>An Agent for Every Department.</H2>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8 lg:gap-x-5">
          {DEPARTMENTS.map((d) => (
            <li key={d.name} className="w-[calc(50%-8px)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-80px)/5)]">
              <Link href={agent(d.agent).to} className="group block" style={{ color: TAN_INK, textDecoration: "none" }}>
                <span className="flex h-[210px] items-end justify-center overflow-hidden rounded-2xl lg:h-[240px]" style={{ background: TAN }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={agent(d.agent).robot} alt="" className="h-[88%] w-auto max-w-none transition-transform duration-300 group-hover:-translate-y-1" />
                </span>
                <span className="font-heading mt-4 block text-[20px] font-bold leading-[1.2] tracking-tight">
                  {d.name} <span aria-hidden style={{ color: RED }}>→</span>
                </span>
                <span className="font-body mt-1 block text-[16px] leading-[1.45]" style={{ color: TAN_INK_MUTED }}>{d.body}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="font-body mt-10 text-[16px]" style={{ color: TAN_INK_MUTED }}>
          Running a college or university?{" "}
          <Link href="/ai-consulting-education" className="font-bold underline underline-offset-4" style={{ color: TAN_INK }}>
            See AI for higher education
          </Link>
        </p>
      </Section>

      <Section bg={TAN}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <H2 light>Ready for Your Security Review.</H2>
          <SoftLink light href="/security">See How We Protect Your Data →</SoftLink>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {REVIEW.map(({ Icon, title, body }) => (
            <li key={title} className="rounded-2xl bg-white p-7">
              <Icon size={30} strokeWidth={1.75} aria-hidden style={{ color: RED }} />
              <h3 className="font-heading mt-6 text-[19px] font-bold leading-[1.2]" style={{ color: TAN_INK }}>{title}</h3>
              <p className="font-body mt-2 text-[16px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>{body}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
