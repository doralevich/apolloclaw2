import BriefingVideo from "@/components/home/BriefingVideo";
import { BodyLarge, H2, Section, SoftLink } from "@/components/home/ui";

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

// The product, shown rather than described: the Donna demo at phone size, second on the page.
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
          <div className="mt-8">
            <SoftLink light href="/how-it-works">
              See How It Works →
            </SoftLink>
          </div>
        </div>
        <BriefingVideo />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BRIEFING_VIDEO_LD) }} />
    </Section>
  );
}
