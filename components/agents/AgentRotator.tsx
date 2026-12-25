"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { PAPER, PAPER_MUTED, PrimaryButton, RED } from "@/components/home/ui";
import { Bracket } from "@/components/Bracket";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";

type Slide = { label: string; line: string; to: string; robot: string };

// The order is David's (Dec 25 2026: the CEO, then the CFO, then the Medical). The receptionist has no
// robot of its own yet, so it borrows the general Apollo Claw one.
const SLIDES: Slide[] = [
  { label: "The CEO Agent", line: "Runs your inbox and calendar, tracks every follow-up, and briefs you before every meeting.", to: "/ai-agents/ceo", robot: "/agents/robots/ceo.webp" },
  { label: "The CFO Agent", line: "Watches your cash, follows up on invoices, and has the reports ready for close.", to: "/ai-agents/cfo", robot: "/agents/robots/cfo.webp" },
  { label: "The Medical Agent", line: "Keeps the schedule full, chases referrals, and answers what your front desk answers all day.", to: "/industries/medical-practices", robot: "/agents/robots/medical.webp" },
  { label: "The Law Agent", line: "Screens intake, drafts from your templates, and keeps every deadline in view.", to: "/industries/law-firms", robot: "/agents/robots/law.webp" },
  { label: "The Sales Agent", line: "Answers every lead, follows up on schedule, and keeps going until the meeting is booked.", to: "/ai-agents/sales", robot: "/agents/robots/sales.webp" },
  { label: "The Insurance Agent", line: "Tracks every renewal, chases quotes, and keeps clients posted on their claims.", to: "/industries/insurance", robot: "/agents/robots/insurance.webp" },
  { label: "The Real Estate Agent", line: "Answers leads in minutes, schedules showings, and drafts your listings.", to: "/industries/real-estate", robot: "/agents/robots/real-estate.webp" },
  { label: "The Recruiting Agent", line: "Screens candidates, schedules interviews, and keeps every applicant moving.", to: "/ai-agents/recruiting", robot: "/agents/robots/recruiting.webp" },
  { label: "The Personal Agent", line: "Handles your inbox, calendar and research, so your attention stays on what matters.", to: "/ai-agents/personal-assistant", robot: "/agents/robots/personal.webp" },
  { label: "The AI Receptionist", line: "Answers every call, takes the details that matter, and books the appointment.", to: "/ai-agents/receptionist", robot: "/images/create-an-agent-how-built.png" },
];

const HOLD_MS = 4500;

// The outgoing agent fades out first and the incoming one fades in after it, so two robots are
// never on top of each other.
const FADE = "transition-[opacity,visibility] duration-[400ms] motion-reduce:transition-none";
const shown = (on: boolean) => (on ? "visible opacity-100 delay-[400ms]" : "invisible opacity-0");

// The rotating banner on /ai-agents: one agent at a time, the robot on the right and the words on the
// left changing together. It was the home page's for a day; David moved it here (Dec 25 2026). Every
// agent's words are in the page from the start, stacked in one grid cell, so the banner never changes
// height and a crawler reads them all. It starts on the CEO Agent, holds
// while the pointer or keyboard is on the link, and stays put for reduced motion.
export function AgentRotator({ title }: { title: string }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  // The other robots load after the page has settled, so the first one paints fast.
  const [loadRest, setLoadRest] = useState(false);
  const held = useRef(false);
  const robots = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const t = setTimeout(() => setLoadRest(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      if (held.current || document.hidden) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const next = (current + 1) % SLIDES.length;
      const img = robots.current[next];
      if (img?.complete && img.naturalWidth > 0) setCurrent(next);
    }, HOLD_MS);
    return () => clearInterval(t);
  }, [playing, current]);

  const hold = {
    onMouseEnter: () => { held.current = true; },
    onMouseLeave: () => { held.current = false; },
    onFocus: () => { held.current = true; },
    onBlur: () => { held.current = false; },
  };

  return (
    <div className="grid items-center gap-8 pt-12 md:grid-cols-[1.35fr_1fr] md:pt-0">
      <div className="min-w-0 md:py-14">
        <h1 className="font-heading text-[clamp(1.2rem,1.9vw,1.6rem)] font-bold leading-[1.3]" style={{ color: PAPER }}>
          {title}
        </h1>

        <div className="mt-4 grid">
          {SLIDES.map((s, i) => (
            <div key={s.label} aria-hidden={i !== current} className={`[grid-area:1/1] ${FADE} ${shown(i === current)}`}>
              <h2
                className="font-heading text-[clamp(2.9rem,6.4vw,3.6rem)] font-extrabold leading-[1] tracking-tight lg:whitespace-nowrap lg:text-[clamp(2.8rem,4.5vw,3.8rem)]"
                style={{ color: PAPER }}
              >
                {s.label}
              </h2>
              <p className="font-body mt-5 max-w-[30rem] text-[1.2rem] leading-[1.55]" style={{ color: PAPER_MUTED }}>
                {s.line}{" "}
                <Link href={s.to} {...hold} className="whitespace-nowrap font-semibold underline underline-offset-4" style={{ color: PAPER }}>
                  See {s.label.replace(/^The /, "the ")}
                </Link>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <PrimaryButton href={SCHEDULE_CONSULT_URL} external>
            Book a Discovery Call
          </PrimaryButton>
        </div>

        <div className="mt-7 flex items-center">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause the agents" : "Play the agents"}
            className="-ml-2 mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full motion-reduce:hidden"
            style={{ color: PAPER }}
          >
            {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          </button>
          {SLIDES.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => { setLoadRest(true); setPlaying(false); setCurrent(i); }}
              aria-label={`Show ${s.label}`}
              aria-current={i === current}
              className="flex h-9 min-w-0 max-w-7 flex-1 items-center justify-center"
            >
              <span
                className="block h-[4px] w-[72%] rounded-full transition-colors"
                style={{ background: i === current ? RED : "rgba(245,246,248,0.38)" }}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto h-[320px] w-full max-w-[400px] self-end md:mt-10 md:h-[clamp(340px,33vw,440px)]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 55% at 50% 55%, rgba(225,46,48,0.32) 0%, transparent 70%)" }}
        />
        <Bracket side="left" />
        <Bracket side="right" />
        {SLIDES.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.label}
            ref={(el) => { robots.current[i] = el; }}
            src={i === 0 || loadRest ? s.robot : undefined}
            alt={`${s.label}, an Apollo Claw robot`}
            aria-hidden={i !== current}
            fetchPriority={i === 0 ? "high" : "low"}
            className={`absolute inset-0 h-full w-full object-contain object-bottom ${FADE} ${shown(i === current)}`}
          />
        ))}
      </div>
    </div>
  );
}
