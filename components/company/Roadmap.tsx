import { MapPin } from "lucide-react";
import { H2, Section, NAVY, RED, TAN, TAN_INK } from "@/components/home/ui";

// David's road from 1999 to today (Dec 26, 2026: "more of a roadmap than a straight line"). Every stop is
// real: 1999 confirmed by David, 2007 to 2024 from his Designs By Dave O about page, 2026 from the
// December 8 letter. Add a stop only with a date David can stand behind.
//
// Desktop: nine stops on a road that runs right, turns, runs back and turns again. Three rows of
// three, so keep the count a multiple of three. Phone and tablet: one winding road down the left.
const STOPS = [
  { when: "1999", title: "The First Agency", body: "David launches his first digital agency at the dawn of e-commerce." },
  { when: "2007", title: "Designs By Dave O", body: "He founds a digital agency on Long Island, building custom websites for New York businesses." },
  { when: "2010s", title: "The Whole Digital Side", body: "E-commerce, search, advertising and hosting join the work. One partner for everything online." },
  { when: "2020", title: "The Digital Shift", body: "Business goes digital-first almost overnight, and David's team carries its clients through." },
  { when: "Before ChatGPT", title: "Inside the AI Startups", body: "He works alongside senior engineers at leading Israeli AI startups, ahead of the headlines." },
  { when: "2024", title: "The AI Practice", body: "Custom AI agents and automation become core services." },
  { when: "February 2026", title: "Apollo Claw Takes Shape", body: "The work gets a name: AI agents designed around your business, your data and your team." },
  { when: "Spring 2026", title: "Private Environments", body: "A dedicated, managed and secure setup launches for agents across a whole organization." },
  { when: "Today", title: "An Agent for Every Role", body: "Law, finance, medicine, real estate, insurance and sales, each agent shaped around one person's work." },
] as const;

const ROAD = 30; // road thickness, desktop
const TOP = 44; // room above the road for the pin
const TURN = 64; // how far a turn swings out past the row

const LINE = "2px dashed rgba(255,255,255,0.75)";

/** One turn: a half loop from this row's road to the next row's. */
function Turn({ side }: { side: "left" | "right" }) {
  const right = side === "right";
  const edge = `${ROAD}px solid ${NAVY}`;
  return (
    <span
      aria-hidden
      className="absolute hidden lg:block"
      style={{
        top: TOP,
        [right ? "left" : "right"]: "calc(100% - 1px)",
        width: TURN,
        height: `calc(100% + ${ROAD}px)`,
        borderTop: edge,
        borderBottom: edge,
        [right ? "borderRight" : "borderLeft"]: edge,
        borderRadius: right ? "0 90px 90px 0" : "90px 0 0 90px",
      }}
    >
      <span
        className="absolute"
        style={{
          inset: -ROAD / 2 - 1,
          [right ? "left" : "right"]: 0,
          borderTop: LINE,
          borderBottom: LINE,
          [right ? "borderRight" : "borderLeft"]: LINE,
          borderRadius: right ? "0 76px 76px 0" : "76px 0 0 76px",
        }}
      />
    </span>
  );
}

export function Roadmap() {
  return (
    <Section bg={TAN}>
      <H2 light>The Road From 1999 to Today.</H2>
      <ol className="mt-10 grid grid-cols-1 lg:mt-8 lg:grid-cols-3 lg:px-16">
        {STOPS.map((s, i) => {
          const row = Math.floor(i / 3);
          const back = row % 2 === 1;
          const col = back ? 3 - (i % 3) : (i % 3) + 1;
          const last = i === STOPS.length - 1;
          const x = i % 2 ? 50 : 18;
          const next = i % 2 ? 18 : 50;
          const curve = `M${x},0 C${x},55 ${next},45 ${next},100`;
          return (
            <li
              key={s.when}
              className="relative pb-9 pl-24 last:pb-0 lg:pb-12 lg:pl-0 lg:last:pb-0 lg:[grid-column:var(--col)] lg:[grid-row:var(--row)]"
              style={{ "--col": col, "--row": row + 1 } as React.CSSProperties}
            >
              {/* Phone and tablet: this stop's bend in the road */}
              {!last && (
                <svg aria-hidden className="absolute left-0 top-3 h-full w-[68px] overflow-visible lg:hidden" viewBox="0 0 68 100" preserveAspectRatio="none" fill="none">
                  <path d={curve} stroke={NAVY} strokeWidth={22} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  <path d={curve} stroke="rgba(255,255,255,0.75)" strokeWidth={2} strokeDasharray="7 7" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
              <MapPin aria-hidden className="absolute z-10 lg:hidden" size={36} fill={RED} stroke="#FFFFFF" strokeWidth={1.5} style={{ left: x - 18, top: -20 }} />

              {/* Desktop: the straight, its pin, and the turn at the end of a row */}
              <span aria-hidden className="absolute inset-x-0 hidden items-center lg:flex" style={{ top: TOP, height: ROAD, background: NAVY, borderRadius: i === 0 ? "15px 0 0 15px" : last ? "0 15px 15px 0" : 0 }}>
                <span className="w-full" style={{ borderTop: LINE }} />
              </span>
              <MapPin aria-hidden className="absolute z-10 hidden lg:block" size={48} fill={RED} stroke="#FFFFFF" strokeWidth={1.5} style={{ left: 12, top: TOP + ROAD / 2 - 44 }} />
              {i % 3 === 2 && !last && <Turn side={back ? "left" : "right"} />}

              <div className="lg:pl-4 lg:pr-8 lg:pt-[92px]">
                <p className="font-heading text-[1.5rem] font-bold leading-none" style={{ color: RED }}>{s.when}</p>
                <h3 className="font-heading mt-2 text-[1.25rem] font-bold leading-[1.25]" style={{ color: TAN_INK }}>{s.title}</h3>
                <p className="font-body mt-1.5 max-w-[30rem] text-[17px] leading-[1.55]" style={{ color: TAN_INK }}>{s.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
