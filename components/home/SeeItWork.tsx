import BriefingVideo from "@/components/home/BriefingVideo";
import { BodyLarge, H2, RED, Section, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";

// The demo video as structured data, so it can be read without being played.
const BRIEFING_VIDEO_LD = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Donna's morning briefing for Harvey",
  description: "A 46-second phone recording: Donna, an Apollo[Claw] agent, gives Harvey his morning briefing on Telegram.",
  thumbnailUrl: "https://apolloclaw.ai/video/donna-briefing-poster.jpg",
  contentUrl: "https://apolloclaw.ai/video/donna-briefing.mp4",
  uploadDate: "2026-10-04T00:00:00-04:00",
  duration: "PT46S",
};

// How we work with a client, in four short steps. They were a page of their own, /how-it-works,
// until David took it down (Dec 25 2026); that address now lands on this list.
const STEPS = [
  { title: "Discovery Call", desc: "A free conversation, 30 minutes to an hour, about your business and your biggest time drains." },
  { title: "Plan", desc: "We map out which work your agent takes on and which tools it connects to." },
  { title: "Build", desc: "We build it, connect your tools, and test it on real scenarios before go-live." },
  { title: "Support", desc: "We monitor it, tune it, and add to it as your needs change." },
];

// The product, shown rather than described: the Donna demo at phone size, second on the page, with
// the four steps beside it.
export function SeeItWork() {
  return (
    <Section bg="#FFFFFF">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <H2 light>Your Day, Handled Before You Wake Up.</H2>
          <div className="mt-6 max-w-[30rem]">
            <BodyLarge light>
              Donna is an Apollo Claw agent. In this demo she tells Harvey, an attorney, what she
              finished overnight and the four things that need him.
            </BodyLarge>
          </div>
          <h3
            id="how-it-works"
            className="font-heading mt-10 scroll-mt-40 text-[1.375rem] font-bold leading-[1.2]"
            style={{ color: TAN_INK }}
          >
            How You Get One
          </h3>
          <ol className="mt-5 max-w-[32rem]">
            {STEPS.map(({ title, desc }, i) => (
              <li key={title} className="flex gap-5 border-t py-4" style={{ borderColor: "rgba(11,23,41,0.12)" }}>
                <span aria-hidden className="font-heading w-5 shrink-0 text-[1.5rem] font-extrabold leading-none" style={{ color: RED }}>
                  {i + 1}
                </span>
                <span>
                  <span className="font-heading block text-[17px] font-bold leading-[1.3]" style={{ color: TAN_INK }}>{title}</span>
                  <span className="font-body mt-1 block text-[16px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>{desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <BriefingVideo />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BRIEFING_VIDEO_LD) }} />
    </Section>
  );
}
