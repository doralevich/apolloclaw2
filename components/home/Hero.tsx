import { NAVY, PAPER, PAPER_MUTED, PrimaryButton, RED, TextureBackground } from "@/components/home/ui";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";

// The dark navy hero (David, Sept 27 2026), cut to one line, one button and one large robot in
// the visual rebuild of Dec 2026 (David: "too much content, not enough imagery"). The robot
// stands inside the brackets from the logo. The chat card that sat here came out with it; the
// chat bubble in the corner is still on every page.
export function Hero() {
  return (
    <section style={{ background: NAVY }} className="relative overflow-hidden">
      <TextureBackground />
      <div className="container relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-10 pt-14 md:grid-cols-[1.35fr_1fr] md:gap-8 md:pt-0">
          <div className="md:py-24">
            {/* The H1 is David's exact words (Oct 19 2026). */}
            <h1
              className="font-heading text-[clamp(2.4rem,5.1vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight"
              style={{ color: PAPER }}
            >
              <span className="block">Custom AI Agents,</span> Built for Your&nbsp;Business
            </h1>
            <p className="font-body mt-6 max-w-[30rem] text-[1.2rem] leading-[1.55]" style={{ color: PAPER_MUTED }}>
              Private, secure AI agents for businesses and law firms, trained on how you work and
              connected to the tools you already use.
            </p>
            <div className="mt-9">
              <PrimaryButton href={SCHEDULE_CONSULT_URL} external>
                Book a Discovery Call
              </PrimaryButton>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[460px] items-end justify-center self-end md:pt-10">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "radial-gradient(ellipse 60% 55% at 50% 55%, rgba(225,46,48,0.32) 0%, transparent 70%)" }}
            />
            <Bracket side="left" />
            <Bracket side="right" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/agents/mascots/ceo.png"
              alt="An Apollo Claw agent, a white and red robot standing with its arms crossed"
              width={240}
              height={520}
              fetchPriority="high"
              className="relative h-[360px] w-auto md:h-[clamp(420px,42vw,540px)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// The logo's red bracket, drawn large enough to stand in.
function Bracket({ side }: { side: "left" | "right" }) {
  const edge = side === "left" ? { left: 0, borderRight: "none" } : { right: 0, borderLeft: "none" };
  return (
    <span
      aria-hidden
      className="absolute bottom-10 top-6 w-[52px] border-[12px] md:bottom-14 md:top-20 md:w-[76px] md:border-[18px]"
      style={{ borderColor: RED, ...edge }}
    />
  );
}
