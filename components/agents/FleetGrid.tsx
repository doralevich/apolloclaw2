import Link from "next/link";
import { AGENTS, externalLinkProps, type NavItem } from "@/config/navigation";
import { agentBrand, onLightCard } from "@/lib/agentBrand";
import { TAN_INK } from "@/components/home/ui";

// The fleet, one card per agent, for /ai-agents.
//
// NOT a second copy of components/home/AgentCards.tsx, which renders the same list as flat
// icon tiles inside the homepage's rhythm. This is the page whose whole subject is the fleet,
// so the mascots carry it: each agent has a character and a colour of its own, and a directory
// that shows neither is a list of links pretending to be a product line.
//
// Derived from AGENTS, like the footer and the homepage grid. Adding an agent to
// config/navigation.ts puts it here with no edit to this file - which is the point, and is
// the thing that had gone wrong everywhere these lists were retyped by hand.
//
// Four across (David, Dec 25 2026). Flex rather than grid, so a last row that is not full sits centered.
//
// `items` defaults to AGENTS but takes any NavItem list, so a page with its own smaller roster
// can reuse this card rather than keep a second copy of this markup. (The retired /agent-invite
// picker was the first to; nothing passes it today.)
export function FleetGrid({ items = AGENTS }: { items?: NavItem[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {items.map((item) => {
        const brand = agentBrand(item.agentTypeId);
        const { Icon } = item;
        return (
          <Link
            key={item.to}
            href={item.to}
            {...(item.external ? externalLinkProps : {})}
            className="group flex w-full flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-[0_10px_30px_rgba(11,23,41,0.1)] sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
            style={{
              borderColor: "rgba(11,23,41,0.1)",
              background: "#FFFFFF",
              textDecoration: "none",
            }}
          >
            {/* Brand wash behind the mascot. The colour is the agent's own, read off its
                wordmark, so the card matches the site the customer may have arrived from. */}
            <div
              className={`relative flex h-[220px] justify-center ${brand.mascot ? "items-end" : "items-center"}`}
              style={{
                background: `linear-gradient(180deg, rgba(${brand.colorRgb},0.16) 0%, rgba(${brand.colorRgb},0.04) 100%)`,
                borderBottom: `1px solid rgba(${brand.colorRgb},0.18)`,
              }}
            >
              {brand.mascot ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={brand.robot ?? brand.mascot}
                  alt=""
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-1"
                  loading="lazy"
                  style={{ height: 196, width: "auto", display: "block" }}
                />
              ) : (
                // The documented fallback for an agent with no artwork yet (lib/agentBrand.ts):
                // ApolloClaw red and no mascot. The nav icon stands in so the card still reads
                // as a card rather than as a hole in the grid.
                <div
                  className="flex h-20 w-20 items-center justify-center rounded-2xl"
                  style={{ background: `rgba(${brand.colorRgb},0.15)`, border: `1px solid rgba(${brand.colorRgb},0.3)` }}
                >
                  <Icon size={34} style={{ color: brand.color }} />
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <span className="font-heading text-[17px] font-bold leading-[1.3]" style={{ color: TAN_INK }}>
                {item.label}
              </span>
              <span className="mt-2 flex-1 text-[13.5px] leading-[1.65]" style={{ color: TAN_INK }}>
                {item.description}
              </span>
              <span
                // onLightCard, not brand.color: it keeps every agent's colour readable at 11px.
                className="font-mono mt-5 text-[11px] font-bold uppercase tracking-[0.12em]"
                style={{ color: onLightCard(brand.color) }}
              >
                {item.cta ?? (item.external ? "Visit the site →" : "Explore →")}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
