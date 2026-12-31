import type { Metadata } from "next";
import Link from "next/link";
import { Bracket } from "@/components/Bracket";
import {
  BodyLarge, H2, NAVY, PAPER, PAPER_MUTED, PrimaryButton, RED, Section, SoftLink, TAN, TAN_INK,
  TAN_INK_MUTED, TextureBackground,
} from "@/components/home/ui";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import { USE_CASES } from "@/config/useCases";
import { composioLogoUrl } from "@/lib/integration-catalog";
import { OG_IMAGES } from "@/lib/seo";

const TITLE = "What We Do: AI Agents That Do the Work | Apollo Claw";
const DESCRIPTION =
  "We build AI agents that clear the inbox, answer every lead, draft the paperwork and chase the invoices, connected to the tools your business already uses.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://apolloclaw.ai/what-we-do" },
  openGraph: { images: OG_IMAGES, title: TITLE, description: DESCRIPTION, url: "https://apolloclaw.ai/what-we-do" },
  twitter: { card: "summary_large_image", site: "@apolloclaw", title: TITLE, description: DESCRIPTION },
};

// Left to right. Phones show the middle three.
const LINEUP = ["medical", "cfo", "ceo", "law", "sales"];

// The work, as four jobs (rebuilt Dec 25 2026, David: "What we do is a horrible page"). It was
// twelve text cards and four logo strips. Each job is one line, one robot and one example of the
// message the agent sends; the detail lives on the job pages under /use-cases.
const JOBS: { title: string; body: string; robot: string; message: string; slugs: string[] }[] = [
  {
    title: "It Clears the Inbox.",
    body: "Your agent sorts what came in, drafts the replies, and keeps the calendar straight. You read what needs you.",
    robot: "ceo",
    message: "Your 10:00 moved to 2:00. Four replies are drafted and ready for your OK.",
    slugs: ["inbox-triage", "meeting-prep", "follow-up"],
  },
  {
    title: "It Answers Every Lead.",
    body: "Calls, forms and messages get a reply within minutes, day or night, and the good ones land on your calendar.",
    robot: "sales",
    message: "A lead came in at 9:14 last night. I answered their questions and booked them for Tuesday at 11:00.",
    slugs: ["lead-follow-up", "front-desk", "appointment-reminders"],
  },
  {
    title: "It Drafts the Paperwork.",
    body: "Contracts, letters and intake files start from your own templates, and every date that matters gets tracked.",
    robot: "law",
    message: "The office lease renews in 60 days. I drafted the notice from your template. Ready to review?",
    slugs: ["document-drafting", "client-intake", "renewal-outreach"],
  },
  {
    title: "It Chases the Money.",
    body: "Invoices go out on time, late ones get a polite nudge, and the numbers are ready before you ask.",
    robot: "cfo",
    message: "Three invoices are past due. The reminders are drafted, and your cash report is ready.",
    slugs: ["invoicing-collections", "month-end-close"],
  },
];

const TOOLS: { slug: string; name: string }[] = [
  { slug: "gmail", name: "Gmail" },
  { slug: "outlook", name: "Outlook" },
  { slug: "googlecalendar", name: "Google Calendar" },
  { slug: "slack", name: "Slack" },
  { slug: "hubspot", name: "HubSpot" },
  { slug: "salesforce", name: "Salesforce" },
  { slug: "quickbooks", name: "QuickBooks" },
  { slug: "docusign", name: "DocuSign" },
  { slug: "googledrive", name: "Google Drive" },
  { slug: "dropbox", name: "Dropbox" },
  { slug: "zoom", name: "Zoom" },
  { slug: "stripe", name: "Stripe" },
];

function jobLink(slug: string) {
  const uc = USE_CASES.find((u) => u.slug === slug);
  if (!uc) throw new Error(`/what-we-do: no use case "${slug}"`);
  return { href: `/use-cases/${slug}`, label: uc.label };
}

export default function WhatWeDoPage() {
  return (
    <>
      <section style={{ background: NAVY }} className="relative overflow-hidden">
        <TextureBackground />
        <div className="container relative z-10 mx-auto max-w-7xl px-5 pt-14 text-center md:px-8 md:pt-16">
          <h1
            className="font-heading mx-auto max-w-[56rem] text-[clamp(2.4rem,5.1vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight"
            style={{ color: PAPER, textWrap: "balance" }}
          >
            We Build AI Agents That Do the Work.
          </h1>
          <p className="font-body mx-auto mt-5 max-w-[40rem] text-[1.2rem] leading-[1.55]" style={{ color: PAPER_MUTED }}>
            Show us where the hours go. We build an agent for that job, connect it to your tools,
            and look after it from there.
          </p>
          <div className="mt-8">
            <PrimaryButton href={SCHEDULE_CONSULT_URL}>
              Book a Discovery Call
            </PrimaryButton>
          </div>
          <div className="mt-10 flex items-end justify-center">
            {LINEUP.map((r, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={r}
                src={`/agents/robots/${r}.webp`}
                alt=""
                fetchPriority={i === 2 ? "high" : undefined}
                className={`relative h-[230px] w-auto md:h-[clamp(250px,27vw,350px)] ${i === 0 || i === 4 ? "hidden md:block" : ""} ${i === 2 ? "z-10" : ""} ${i > 1 ? "-ml-6 md:-ml-3" : i === 1 ? "md:-ml-3" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>

      {JOBS.map((job, i) => (
        <Section key={job.title} bg={i % 2 === 0 ? "#FFFFFF" : TAN}>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className={i % 2 === 0 ? "" : "md:order-2"}>
              <H2 light>{job.title}</H2>
              <div className="mt-5 max-w-[30rem]">
                <BodyLarge light>{job.body}</BodyLarge>
              </div>
              <ul className="mt-7 max-w-[30rem]">
                {job.slugs.map(jobLink).map(({ href, label }) => (
                  <li key={href} className="border-t" style={{ borderColor: "rgba(11,23,41,0.14)" }}>
                    <Link
                      href={href}
                      className="font-heading flex items-center justify-between py-3.5 text-[17px] font-bold transition-opacity hover:opacity-70"
                      style={{ color: TAN_INK }}
                    >
                      {label}
                      <span aria-hidden style={{ color: RED }}>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto flex w-full max-w-[440px] justify-center">
              <Bracket side="left" />
              <Bracket side="right" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/agents/robots/${job.robot}.webp`}
                alt=""
                loading="lazy"
                className="relative h-[400px] w-auto md:h-[500px]"
              />
              <figure
                className="absolute bottom-[4.5rem] left-1/2 w-[88%] -translate-x-1/2 rounded-2xl bg-white p-5 md:bottom-24"
                style={{ boxShadow: "0 18px 50px rgba(11,23,41,0.22)", color: TAN_INK }}
              >
                <blockquote className="font-body text-[16px] leading-[1.5]">{job.message}</blockquote>
                <figcaption className="font-body mt-2 text-[13px]" style={{ color: TAN_INK_MUTED }}>
                  Example message from your agent
                </figcaption>
              </figure>
            </div>
          </div>
        </Section>
      ))}

      <Section bg={NAVY}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <H2>It Works in the Tools You Already Use.</H2>
          <SoftLink href="/integrations">See All Integrations →</SoftLink>
        </div>
        {/* Logos, not a list of names (David, Dec 25 2026), from the same source as /integrations. */}
        <ul className="mt-10 grid grid-cols-3 gap-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
          {TOOLS.map((t) => (
            <li key={t.slug} className="flex flex-col items-center justify-center gap-3 rounded-xl bg-white px-2 py-6 md:py-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={composioLogoUrl(t.slug)} alt="" loading="lazy" width={52} height={52} className="h-11 w-11 object-contain md:h-[52px] md:w-[52px]" />
              <span className="font-body text-center text-[13px] font-semibold leading-tight md:text-[14px]" style={{ color: "#000000" }}>{t.name}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
