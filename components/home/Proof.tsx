import { H2, HAIRLINE, NAVY, PAPER, PAPER_MUTED, Section, SoftLink } from "@/components/home/ui";

// Proven Results (David's spec, Sept 27 2026), cut from four stories to three outcomes in the
// visual rebuild of Dec 2026. The figures are the ones the stories already carried; the stories
// themselves live with the rest of the case studies on /use-cases.
const RESULTS = [
  { figure: "12 to 15", unit: "Hours a Week", body: "handed back to a senior executive within the first month." },
  { figure: "2 Days", unit: "To Close the Month", body: "for a multi-location professional services firm." },
  { figure: "Over 50%", unit: "Less Time to Interview", body: "for a boutique staffing agency in the first month." },
];

export function Proof() {
  return (
    <Section bg={NAVY}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <H2>10 to 20 Hours a Week, Back in Your Hands.</H2>
        <SoftLink href="/use-cases#results">Read the Case Studies →</SoftLink>
      </div>
      <dl className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {RESULTS.map((r) => (
          <div key={r.figure} className="flex flex-col pt-6" style={{ borderTop: `1px solid ${HAIRLINE}`, color: PAPER }}>
            <dt className="font-heading text-[1.15rem] font-bold">{r.unit}</dt>
            <dd className="-order-1 font-heading whitespace-nowrap text-[3.25rem] md:text-[clamp(2.5rem,5.4vw,4.75rem)] font-extrabold leading-none tracking-tight">
              {r.figure}
            </dd>
            <dd className="font-body mt-2 max-w-[20rem] text-[16px] leading-[1.55]" style={{ color: PAPER_MUTED }}>
              {r.body}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
