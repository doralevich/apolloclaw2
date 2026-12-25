import Link from "next/link";
import { HOME_AGENTS } from "@/components/home/agents";
import { BodyLarge, BracketLabel, H2, Section, SoftLink, TAN, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";

// Specialist Agents (David's spec, Sept 27 2026): nine white cards on cream, a small robot beside
// each one's words. Large robots stood here for a day until David asked for these back (Dec 25 2026:
// "make the agent cards how they were").
export function AgentCards() {
  return (
    <Section bg={TAN}>
      <div className="mx-auto max-w-7xl text-center">
        <BracketLabel light>Specialist Agents</BracketLabel>
        <H2 light>Start With a Specialist. We Tailor It to You.</H2>
        <div className="mt-6">
          <BodyLarge light>Each agent is a proven starting point, shaped around your business from day one.</BodyLarge>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {HOME_AGENTS.map(({ label, line, to, robot, ink }) => (
          <Link
            key={label}
            href={to}
            className="group flex items-start gap-4 rounded-xl bg-white p-6 transition-shadow hover:shadow-[0_10px_30px_rgba(11,23,41,0.08)]"
            style={{ border: "1px solid rgba(11,23,41,0.1)", textDecoration: "none" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={robot} alt="" loading="lazy" className="h-16 w-16 shrink-0 object-contain" />
            <span className="flex min-w-0 flex-1 flex-col self-stretch">
              <span className="font-heading text-[17px] font-bold leading-[1.3]" style={{ color: TAN_INK }}>
                {label}
              </span>
              <span className="mt-2 flex-1 text-[14px] leading-[1.65]" style={{ color: TAN_INK_MUTED }}>
                {line}
              </span>
              <span
                className="font-mono mt-5 text-[11px] font-bold uppercase tracking-[0.12em] transition-opacity group-hover:opacity-80"
                style={{ color: ink }}
              >
                Explore &rarr;
              </span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-12 text-center">
        <SoftLink light href="/ai-agents">See All Agents →</SoftLink>
      </div>
    </Section>
  );
}
