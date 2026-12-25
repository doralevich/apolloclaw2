import type { Metadata } from "next";
import { Bracket } from "@/components/Bracket";
import {
  BodyLarge, H2, NAVY, PAPER, PAPER_MUTED, PrimaryButton, RED, Section, TAN_INK, TAN_INK_MUTED,
  TextureBackground,
} from "@/components/home/ui";
import { OG_IMAGES } from "@/lib/seo";

// Careers (David, Dec 25 2026: "Let's add a careers page"). Three open roles, which David
// confirmed on Dec 25 2026 that they are ready to interview and hire for. Take a role off the day it
// is filled. No JobPosting structured data yet: Google requires a job location, and David has not
// given locations, hours or pay. Add those here first, then the markup.

const URL = "https://apolloclaw.ai/careers";
const TITLE = "Careers | Apollo Claw";
const DESCRIPTION =
  "Open roles at Apollo Claw: AI Agent Engineer, Client Onboarding Lead and Business Development. Help build private AI agents for businesses.";
const EMAIL = "hello@apolloclaw.ai";
const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
const MAILTO = mailto("Careers at Apollo Claw");

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: OG_IMAGES, title: TITLE, description: DESCRIPTION, url: URL, type: "website" },
};

const OPEN_ROLES = [
  {
    name: "AI Agent Engineer",
    body: "Build each agent around how a client works, connect it to their tools, and keep it private and running.",
  },
  {
    name: "Client Onboarding Lead",
    body: "Learn a client's day, set up their agent with them, and teach their team to hand work to it.",
  },
  {
    name: "Business Development",
    body: "Meet owners and firms, learn where their time goes, and find where an agent helps first.",
  },
];

const INTRO = [
  { title: "What You Do", body: "The work you're best at, in a few sentences." },
  { title: "Something You've Made", body: "A link, a file or a story about a problem you solved." },
  { title: "Where You'd Start", body: "The part of our work you'd want to take on." },
];

export default function CareersPage() {
  return (
    <>
      <section style={{ background: NAVY }} className="relative overflow-hidden">
        <TextureBackground />
        <div className="container relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pt-14 md:grid-cols-[1.2fr_1fr] md:gap-14 md:px-8 md:pt-16">
          <div className="md:pb-16">
            <h1
              className="font-heading text-[clamp(2.4rem,5.1vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight"
              style={{ color: PAPER, textWrap: "balance" }}
            >
              Come Build AI Agents With Us.
            </h1>
            <p className="font-body mt-5 max-w-[34rem] text-[1.2rem] leading-[1.55]" style={{ color: PAPER_MUTED }}>
              Apollo Claw builds private AI agents that take real work off people&apos;s desks. If
              that&apos;s the kind of work you want to do, we&apos;re hiring.
            </p>
            <div className="mt-8">
              <PrimaryButton href="#open-roles">See Open Roles</PrimaryButton>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-[420px] justify-center">
            <Bracket side="left" />
            <Bracket side="right" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/agents/robots/recruiting.webp" alt="" fetchPriority="high" className="relative h-[340px] w-auto md:h-[clamp(360px,38vw,480px)]" />
          </div>
        </div>
      </section>

      <Section bg="#FFFFFF">
        <div id="open-roles" className="scroll-mt-32">
          <H2 light>Open Roles.</H2>
        </div>
        <div className="mt-5 max-w-[40rem]">
          <BodyLarge light>
            Pick the one that fits and send us a note. We&apos;ll share the details and set up a time to
            talk.
          </BodyLarge>
        </div>
        <ul className="mt-9">
          {OPEN_ROLES.map((role) => (
            <li key={role.name} className="border-t last:border-b" style={{ borderColor: "rgba(11,23,41,0.14)" }}>
              <a
                href={mailto(`Application: ${role.name}`)}
                className="grid gap-x-8 gap-y-2 py-6 transition-opacity hover:opacity-70 md:grid-cols-[minmax(0,2fr)_3fr_auto] md:items-baseline"
                style={{ color: TAN_INK, textDecoration: "none" }}
              >
                <h3 className="font-heading text-[clamp(1.5rem,2.2vw,1.9rem)] font-bold leading-[1.15] tracking-tight">{role.name}</h3>
                <p className="font-body text-[17px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>{role.body}</p>
                <span className="font-heading text-[15px] font-bold">
                  Apply <span aria-hidden style={{ color: RED }}>→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section bg={RED}>
        <H2>What to Send Us.</H2>
        <ul className="mt-9 grid gap-8 md:grid-cols-3">
          {INTRO.map((s) => (
            <li key={s.title} className="border-t border-white/40 pt-5 text-white">
              <h3 className="font-heading text-[1.3rem] font-bold">{s.title}</h3>
              <p className="font-body mt-2 text-[17px] leading-[1.5]">{s.body}</p>
            </li>
          ))}
        </ul>
        <a
          href={MAILTO}
          className="mt-10 inline-flex items-center justify-center rounded-[8px] bg-white px-7 py-4 text-[15px] font-bold transition-opacity hover:opacity-90"
          style={{ color: "#0B1729" }}
        >
          {EMAIL}
        </a>
      </Section>
    </>
  );
}
