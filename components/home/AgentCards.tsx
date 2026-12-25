import Link from "next/link";
import { AGENTS } from "@/config/navigation";
import { agentBrand, onLightCard } from "@/lib/agentBrand";
import { H2, Section, SoftLink, TAN } from "@/components/home/ui";

// The agents (David's spec, Sept 27 2026: every one in AGENTS except The College Agent, each with
// its own mascot), as large robots on their own brand colours with one short line each (visual
// rebuild, Dec 2026). Destinations come from AGENTS in config/navigation.ts, so a tile always goes
// where the menu row goes. The tenth tile is for the business that is none of the nine.
//
// `robot` names a file in public/agents/robots: large versions from David's originals, for this
// page. The small PNGs in agents/mascots stay as they are, because customers' agents use those
// files as their saved avatars.
const HOME_AGENTS: { label: string; line: string; robot: string }[] = [
  { label: "The CEO Agent", line: "Briefs you before every meeting.", robot: "ceo" },
  { label: "The Law Agent", line: "Drafts, redlines and tracks dates.", robot: "law" },
  { label: "The CFO Agent", line: "Has the reports ready for close.", robot: "cfo" },
  { label: "The Medical Agent", line: "Keeps the schedule full.", robot: "medical" },
  { label: "The Sales Agent", line: "Follows up until it's booked.", robot: "sales" },
  { label: "The Insurance Agent", line: "Tracks every renewal.", robot: "insurance" },
  { label: "The Real Estate Agent", line: "Answers leads in minutes.", robot: "real-estate" },
  { label: "The Recruiting Agent", line: "Screens and schedules candidates.", robot: "recruiting" },
  { label: "The Personal Agent", line: "Runs your inbox and calendar.", robot: "personal" },
];

const TILES = [
  ...HOME_AGENTS.map((h) => {
    const agent = AGENTS.find((a) => a.label === h.label);
    if (!agent) throw new Error(`AgentCards: no AGENTS entry named "${h.label}"`);
    return {
      label: h.label,
      line: h.line,
      to: agent.to,
      image: `/agents/robots/${h.robot}.webp`,
      // onLightCard: dark enough against white to carry white text.
      ground: onLightCard(agentBrand(agent.agentTypeId).color),
    };
  }),
  {
    label: "Your Agent",
    line: "Built around what you do.",
    to: "/create-an-agent",
    image: "/images/create-an-agent-how-built.png",
    ground: "#0B1729",
  },
];

// Phones get one swipeable row with the next tile showing at the edge; from sm up, a grid. In the
// three-column grid the tenth tile takes the whole last row.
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
        {TILES.map(({ label, line, to, image, ground }) => (
          <li key={label} className="w-[68vw] shrink-0 snap-start sm:w-auto sm:max-lg:last:col-span-3">
            <Link
              href={to}
              className="group flex h-full flex-col overflow-hidden rounded-2xl text-white"
              style={{ background: ground, textDecoration: "none" }}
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
                <span className="font-body mt-1.5 block text-[14.5px] leading-[1.45]">{line}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
