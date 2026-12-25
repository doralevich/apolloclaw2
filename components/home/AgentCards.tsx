import Link from "next/link";
import { HOME_AGENTS } from "@/components/home/agents";
import { H2, Section, SoftLink, TAN, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";

// The agents, as large robots on plain white cards (David, Dec 25 2026: "I don't like all the
// colors"; the robots carry the color). The tenth card is for the business that is none of the
// nine.
const CARDS = [
  ...HOME_AGENTS.map(({ label, line, to, robot }) => ({ label, line, to, image: robot })),
  {
    label: "Your Agent",
    line: "Built around what you do.",
    to: "/create-an-agent",
    image: "/images/create-an-agent-how-built.png",
  },
];

// Phones get one swipeable row with the next card showing at the edge; from sm up, a grid. In the
// three-column grid the tenth card takes the whole last row.
export function AgentCards() {
  return (
    <Section bg={TAN}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <H2 light>Start With a Specialist. We Tailor It to You.</H2>
        <SoftLink light href="/ai-agents">
          See All Agents →
        </SoftLink>
      </div>

      <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
        {CARDS.map(({ label, line, to, image }) => (
          <li key={label} className="w-[68vw] shrink-0 snap-start sm:w-auto sm:max-lg:last:col-span-3">
            <Link
              href={to}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-shadow hover:shadow-lg"
              style={{ borderColor: "rgba(11,23,41,0.1)", color: TAN_INK, textDecoration: "none" }}
            >
              <span className="flex h-[350px] items-end justify-center px-3 pt-5 sm:h-[320px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none"
                />
              </span>
              <span className="block p-5">
                <span className="font-heading block text-[17px] font-bold leading-[1.25]">{label}</span>
                <span className="font-body mt-1.5 block text-[14.5px] leading-[1.45]" style={{ color: TAN_INK_MUTED }}>{line}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
