import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { HOME_AGENTS } from "@/components/home/agents";
import {
  BodyLarge, H2, NAVY, PAPER, PAPER_MUTED, PrimaryButton, RED, Section, SoftLink, TAN, TAN_INK,
  TAN_INK_MUTED, TextureBackground,
} from "@/components/home/ui";
import { SCHEDULE_CONSULT_CTA, SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import { OG_IMAGES } from "@/lib/seo";

// Enterprise, rebuilt Dec 25 2026 (David). It was four card grids addressed to four kinds of
// organization; it is now how a company adopts agents, what its review team gets, and which
// departments they work in. Every security fact is stated on /security too. The sitewide PreFooter
// closes the page.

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

// The picture is the point: one robot, then three, then five.
const ROLLOUT: { title: string; body: string; robots: string[] }[] = [
  {
    title: "Start With One.",
    body: "One team, one workflow, and a clear measure of success.",
    robots: ["The CEO Agent"],
  },
  {
    title: "Add the Next Teams.",
    body: "Each agent is built for the people it serves, on the same security and access standards.",
    robots: ["The CFO Agent", "The CEO Agent", "The Law Agent"],
  },
  {
    title: "Cover the Company.",
    body: "Every build comes with thirty days of hands-on training, then ongoing support.",
    robots: ["The Recruiting Agent", "The CFO Agent", "The CEO Agent", "The Law Agent", "The Sales Agent"],
  },
];

const REVIEW = [
  "Vendor security packet",
  "Twelve written security policies",
  "Incident response and breach notification plan",
  "Encryption in transit and at rest",
  "MFA on every admin account",
  "Data export and deletion on request",
  "Data-processing agreement for institutions",
];

const DEPARTMENTS: { name: string; body: string; agent: string }[] = [
  { name: "Leadership", body: "Briefs before every meeting, and follow-through after it.", agent: "The CEO Agent" },
  { name: "Finance", body: "Consistent reporting for one company or a whole portfolio.", agent: "The CFO Agent" },
  { name: "Legal", body: "Contracts drafted from your templates, with every date tracked.", agent: "The Law Agent" },
  { name: "Sales", body: "Every lead answered and followed up until the meeting is booked.", agent: "The Sales Agent" },
  { name: "Hiring", body: "Candidates screened, scheduled and kept up to date.", agent: "The Recruiting Agent" },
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
            Start with one agent where it counts most. Add the next team when you are ready, with one
            partner for all of them.
          </p>
          <div className="mt-8">
            <PrimaryButton href={SCHEDULE_CONSULT_URL} external>{SCHEDULE_CONSULT_CTA}</PrimaryButton>
          </div>
        </div>
      </section>

      <Section bg="#FFFFFF">
        {/* Columns widen with the number of robots standing in them. Tablets put picture and words
            side by side; phones stack them. */}
        <ol className="grid gap-14 lg:grid-cols-[1fr_1.6fr_2.2fr] lg:gap-8">
          {ROLLOUT.map((step) => (
            <li key={step.title} className="md:max-lg:grid md:max-lg:grid-cols-[3fr_2fr] md:max-lg:items-center md:max-lg:gap-8">
              <div className="flex h-[46vw] items-end justify-center border-b md:h-[26vw] lg:h-[clamp(200px,20vw,270px)]" style={{ borderColor: "rgba(11,23,41,0.18)" }}>
                {step.robots.map((label, i) => {
                  // The middle robot stands in front, and each one outward sits further back.
                  const back = Math.abs(i - (step.robots.length - 1) / 2);
                  return (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={label}
                      src={agent(label).robot}
                      alt=""
                      className="relative w-auto shrink-0"
                      style={{ height: `${96 - back * 12}%`, zIndex: 3 - back, marginLeft: i === 0 ? 0 : `${-step.robots.length * 1.55}%` }}
                    />
                  );
                })}
              </div>
              <div>
                <h2 className="font-heading mt-6 text-[clamp(1.5rem,2.2vw,1.9rem)] font-bold leading-[1.15] tracking-tight" style={{ color: TAN_INK }}>
                  {step.title}
                </h2>
                <p className="font-body mt-2 text-[17px] leading-[1.55]" style={{ color: TAN_INK_MUTED }}>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section bg={TAN}>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <H2 light>Ready for Your Security Review.</H2>
            <div className="mt-5 max-w-[30rem]">
              <BodyLarge light>
                Each agent runs in a private environment reserved for your organization, managed by us
                or on hardware in your own building. The paperwork is ready when your team asks.
              </BodyLarge>
            </div>
            <div className="mt-7">
              <SoftLink light href="/security">See How We Protect Your Data →</SoftLink>
            </div>
          </div>
          <ul className="rounded-2xl bg-white px-7 py-3 md:px-9 md:py-5" style={{ boxShadow: "0 18px 50px rgba(11,23,41,0.12)" }}>
            {REVIEW.map((item) => (
              <li
                key={item}
                className="font-body flex items-center gap-4 border-b py-3.5 text-[16.5px] font-medium leading-[1.4] last:border-b-0"
                style={{ borderColor: "rgba(11,23,41,0.1)", color: TAN_INK }}
              >
                <Check size={19} strokeWidth={3} aria-hidden className="shrink-0" style={{ color: RED }} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section bg="#FFFFFF">
        <H2 light>Where They Go to Work.</H2>
        <ul className="mt-9">
          {DEPARTMENTS.map((d) => (
            <li key={d.name} className="border-t last:border-b" style={{ borderColor: "rgba(11,23,41,0.14)" }}>
              <Link
                href={agent(d.agent).to}
                className="grid gap-x-8 gap-y-1 py-5 transition-opacity hover:opacity-70 md:grid-cols-[14rem_1fr_auto] md:items-baseline"
                style={{ color: TAN_INK, textDecoration: "none" }}
              >
                <span className="font-heading text-[clamp(1.5rem,2.2vw,1.9rem)] font-bold leading-[1.15] tracking-tight">{d.name}</span>
                <span className="font-body text-[17px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>{d.body}</span>
                <span className="font-heading mt-1 text-[15px] font-bold md:mt-0">
                  {d.agent} <span aria-hidden style={{ color: RED }}>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="font-body mt-8 text-[17px]" style={{ color: TAN_INK_MUTED }}>
          Running a college or university?{" "}
          <Link href="/ai-consulting-education" className="font-bold underline underline-offset-4" style={{ color: TAN_INK }}>
            See AI for higher education
          </Link>
        </p>
      </Section>
    </>
  );
}
