import { H2, RED, Section } from "@/components/home/ui";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";

// The closing call to action (David's spec, Sept 27 2026), on red with the thumbs-up robot since
// the visual rebuild of Dec 2026. The sitewide PreFooter CTA is skipped on "/"
// (components/layout/RootShell.tsx) so the page ends on this one instead of two in a row.
export function FinalCta() {
  return (
    <Section bg={RED}>
      <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:gap-12 md:text-left">
        <div>
          <H2>Your Chief of Staff Is Ready When You Are.</H2>
          <p className="font-body mt-4 text-[1.125rem] leading-[1.6] text-white">
            A relaxed 30 minutes to an hour. You&apos;ll walk away with real ideas either way.
          </p>
          <a
            href={SCHEDULE_CONSULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-7 py-4 text-[14px] font-bold tracking-[0.02em] transition-opacity hover:opacity-90"
            style={{ color: "#000000" }}
          >
            Book a Discovery Call
          </a>
        </div>
        {/* Stands on the band's bottom edge: the negative margin is Section's bottom padding. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/create-an-agent-how-built.png"
          alt=""
          loading="lazy"
          width={243}
          height={468}
          className="-mb-14 h-[280px] w-auto shrink-0 md:-mb-20 md:-mt-10 md:mr-16 md:h-[380px]"
        />
      </div>
    </Section>
  );
}
