import type { Metadata } from "next";
import Link from "next/link";
import PageDates from "@/components/PageDates";
import PageHero from "@/components/PageHero";
import { BodyLarge, H2, RED, Section, SoftLink, TAN, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";
import { SCHEDULE_CONSULT_CTA, SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import { pageDate } from "@/lib/page-dates";
import { OG_IMAGES, PERSON_REF, breadcrumbJsonLd } from "@/lib/seo";

const URL = "https://apolloclaw.ai/company";
const TITLE = "About Apollo Claw | AI Consulting & Implementation";
const DESCRIPTION =
  "Apollo Claw builds custom, private AI agents for businesses and law firms. Headquartered in Roslyn Heights, NY, serving clients across the United States.";

// The crumb trail is inline because components/seo/Breadcrumbs.tsx leaves one-level pages alone.
const crumbJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", url: "https://apolloclaw.ai/" },
      { name: "About Apollo Claw", url: URL },
    ]),
  ],
};

export const metadata: Metadata = {
  // /about redirects here permanently.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: OG_IMAGES, title: TITLE, description: DESCRIPTION, url: URL },
};

const WORK = [
  {
    title: "Custom AI Agents",
    body: "An agent shaped around one person or one department. It learns how you work, then drafts, schedules, follows up and reports, and waits for your approval before anything goes out.",
    link: { label: "See the Agents", href: "/ai-agents" },
  },
  {
    title: "Agents Across the Organization",
    body: "A department, a practice or a whole firm, each agent with its own role, its own access and its own approval rules.",
    link: { label: "See Enterprise", href: "/enterprise" },
  },
  {
    title: "Custom Software",
    body: "Case management, billing and client pipelines built around the way your business runs, and connected to your agent.",
    link: { label: "See Custom Software", href: "/custom-software" },
  },
  {
    title: "Training and Support",
    body: "We teach your team to hand work to their agent, answer when they have a question, and keep refining the agent as your business changes.",
    link: { label: "Talk to Us", href: "/contact" },
  },
];

const SERVES = [
  { name: "Law Firms", body: "Intake, deadlines, drafting and client updates.", href: "/industries/law-firms" },
  { name: "Personal Injury", body: "Case intake, records and settlement follow-up.", href: "/industries/personal-injury-law" },
  { name: "Medical Practices", body: "Scheduling, reminders and front desk questions.", href: "/industries/medical-practices" },
  { name: "Real Estate", body: "Lead follow-up, showings and deal tracking.", href: "/industries/real-estate" },
  { name: "Insurance", body: "Renewals, quotes and policyholder questions.", href: "/industries/insurance" },
  { name: "Accounting Firms", body: "Document chasing, month-end and client emails.", href: "/industries/accounting-firms" },
];

const PANELS = [
  {
    title: "Headquartered in Roslyn Heights, New York.",
    body: (
      <>
        We serve <Link href="/ai-consulting-nyc" className="underline">New York City</Link>,{" "}
        <Link href="/ai-consulting-long-island" className="underline">Long Island</Link> and businesses across the United States.
      </>
    ),
    link: { label: "Contact Us", href: "/contact" },
  },
  {
    title: "Join the Team.",
    body: "We're hiring in engineering, client onboarding and business development.",
    link: { label: "See Open Roles", href: "/careers" },
  },
];

// Real people only, each of whom has agreed to be here. The founder has his own section above.
// Photos show in black and white, to match his, on one light grey background with the eyes at the same height.
const TEAM: { first: string; last: string; role: string; line: string; photo?: string }[] = [
  {
    first: "Sonia",
    last: "Gupta Anand",
    role: "Strategic Advisor",
    line: "Advisory Board member, guiding our brand positioning and go\u2011to\u2011market strategy. Principal of Sonia Anand Consulting.",
    photo: "/team/sonia-gupta-anand.webp",
  },
  {
    first: "Avidor",
    last: "Rabinovich",
    role: "Chief Technologist",
    line: "An engineer and founder based in Israel, with a background in software, connected devices and AI.",
    photo: "/team/avidor-rabinovich.webp",
  },
  {
    first: "Atachart (James)",
    last: "Changtroraleke",
    role: "Senior Software Engineer",
    line: "A full-stack engineer who turns what a business needs into working software, data pipelines and AI tools.",
    photo: "/team/james-changtroraleke.webp",
  },
];

// The company: the founder, the team, what we build, who we serve, where we are and
// who we are hiring. "How We Work", the FAQ link, the client results, the row of AI agents and "What We
// Stand For" all came off (David, Dec 25 and 26 2026), and the 1999 road when the team went on (Dec 29).
export default function CompanyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbJsonLd) }} />
      {/* The AboutPage node, about David's Person node (app/layout.tsx). The visible date is the
          sitewide one at the end of the page. */}
      <PageDates
        url={URL}
        name="About Apollo Claw"
        description={DESCRIPTION}
        type="AboutPage"
        mainEntity={PERSON_REF}
        dateModified={pageDate("/company")}
      />

      <PageHero
        title="The Team Behind"
        titleAccent="Your AI Agent"
        description="Apollo Claw builds custom, private AI agents for businesses and law firms, and looks after them from the first call on."
        cta={{ label: SCHEDULE_CONSULT_CTA, href: SCHEDULE_CONSULT_URL }}
      />

      <Section bg="#FFFFFF">
        <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr] lg:grid-cols-[380px_1fr] md:gap-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/david-oralevich.png"
            alt="David Oralevich, Founder of Apollo Claw"
            className="aspect-square w-full rounded-2xl object-cover object-top"
          />
          <div>
            <H2 light>Nearly Thirty Years at the Edge of What&apos;s Next.</H2>
            <div className="mt-5 max-w-[38rem] space-y-4">
              <BodyLarge light>
                David Oralevich launched his first digital agency in 1999, at the dawn of e-commerce, and
                has worked where business meets technology ever since. In 2007 he founded Designs By
                Dave O, and has spent nearly two decades helping businesses grow online.
              </BodyLarge>
              <BodyLarge light>
                Before ChatGPT became a household name, he was working alongside senior engineers at
                leading AI startups. What he saw there was bigger than a chatbot: an assistant that works
                inside your business, learns how it runs and acts on your behalf.
              </BodyLarge>
              <BodyLarge light>
                Apollo Claw is that idea, built. David sits down with owners and executives, finds what is
                eating their time, and puts an agent on it. He also writes a letter on AI every week.
              </BodyLarge>
            </div>
            <p className="font-heading mt-7 text-[18px] font-bold" style={{ color: TAN_INK }}>David Oralevich</p>
            <p className="font-body text-[15px]" style={{ color: TAN_INK_MUTED }}>Founder</p>
            <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
              <SoftLink light href="/podcast">Watch the Podcast →</SoftLink>
              <SoftLink light href="/notes">Read Notes From Dave O →</SoftLink>
            </div>
          </div>
        </div>
      </Section>

      <Section bg={TAN}>
        <H2 light>Meet the Team.</H2>
        <ul className="mt-9 grid gap-6 lg:grid-cols-3">
          {TEAM.map((t) => (
            <li key={t.last} className="rounded-2xl bg-white px-6 py-8 text-center">
              {t.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.photo} alt={`${t.first} ${t.last}`} width={160} height={160} loading="lazy" className="mx-auto h-40 w-40 rounded-xl object-cover object-top grayscale" />
              ) : (
                <div aria-hidden className="font-heading mx-auto flex h-40 w-40 items-center justify-center rounded-xl text-[2.5rem] font-bold" style={{ background: "#0B1729", color: "#FFFFFF" }}>
                  {t.first[0]}{t.last[0]}
                </div>
              )}
              {/* Sized so the longest name stays on one line in a card and on a phone (David, Dec 30). */}
              <h3 className="font-heading mt-5 whitespace-nowrap text-[clamp(0.8rem,4.3vw,1.2rem)] font-bold leading-[1.2] lg:text-[clamp(0.85rem,1.4vw,1.15rem)]" style={{ color: TAN_INK }}>{t.first} {t.last}</h3>
              <p className="font-body mt-1 text-[15px] font-semibold" style={{ color: RED }}>{t.role}</p>
              <p className="font-body mx-auto mt-3 max-w-[26rem] text-[17px] leading-[1.5]" style={{ color: TAN_INK_MUTED, textWrap: "balance" }}>{t.line}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section bg="#FFFFFF">
        <H2 light>What We Build.</H2>
        <ul className="mt-10 grid gap-x-14 gap-y-11 md:grid-cols-2">
          {WORK.map((w) => (
            <li key={w.title} className="pt-6" style={{ borderTop: `3px solid ${RED}` }}>
              <h3 className="font-heading text-[clamp(1.4rem,2vw,1.75rem)] font-bold leading-[1.15] tracking-tight" style={{ color: TAN_INK }}>
                {w.title}
              </h3>
              <p className="font-body mb-5 mt-3 text-[17px] leading-[1.6]" style={{ color: TAN_INK_MUTED }}>{w.body}</p>
              <SoftLink light href={w.link.href}>{w.link.label} →</SoftLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section bg={TAN}>
        <H2 light>Who We Serve.</H2>
        <div className="mt-4 max-w-[44rem]">
          <BodyLarge light>
            Owners, executives and firms whose days fill up with work only they seem able to do. We know
            these fields best, and build for many others.
          </BodyLarge>
        </div>
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVES.map((v) => (
            <li key={v.name}>
              <Link
                href={v.href}
                className="group block h-full rounded-2xl bg-white p-7 transition-shadow hover:shadow-[0_14px_40px_rgba(11,23,41,0.1)]"
                style={{ textDecoration: "none" }}
              >
                <h3 className="font-heading text-[1.3rem] font-bold leading-[1.2]" style={{ color: TAN_INK }}>
                  {v.name} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1" style={{ color: RED }}>→</span>
                </h3>
                <p className="font-body mt-2 text-[17px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>{v.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section bg="#FFFFFF">
        <div className="grid gap-6 md:grid-cols-2">
          {PANELS.map((p) => (
            // Not one big <a>: a body may hold its own links. The bottom link stretches over the card.
            <div
              key={p.title}
              className="relative flex flex-col rounded-2xl p-8 transition-shadow hover:shadow-[0_14px_40px_rgba(11,23,41,0.1)] md:p-10"
              style={{ background: TAN }}
            >
              <h2 className="font-heading text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-[1.12] tracking-tight" style={{ color: TAN_INK, textWrap: "balance" }}>
                {p.title}
              </h2>
              <p className="font-body mb-8 mt-3 max-w-[28rem] text-[17px] leading-[1.55] [&_a]:relative [&_a]:z-10" style={{ color: TAN_INK_MUTED }}>{p.body}</p>
              <Link
                href={p.link.href}
                className="font-heading mt-auto text-[15px] font-bold after:absolute after:inset-0 after:rounded-2xl"
                style={{ color: TAN_INK, textDecoration: "none" }}
              >
                {p.link.label} <span aria-hidden style={{ color: RED }}>→</span>
              </Link>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
