import { pageDate } from "@/lib/page-dates";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import PageHero from "@/components/PageHero";
import PageDates from "@/components/PageDates";

// The day these words last changed. Metadata edits since (Oct 9 and 12, 2026) leave it alone.
const UPDATED = pageDate("/accessibility");

export const metadata: Metadata = {
  alternates: { canonical: "https://apolloclaw.ai/accessibility" },
  title: "Accessibility Statement",
  description:
    "How Apollo Claw keeps its website usable for everyone: the standards we build to, what we have checked, known gaps, and how to reach us if something blocks you.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        label="Accessibility"
        title="Accessibility"
        titleAccent="Statement"
        description="Our commitment to inclusive design for everyone."
      />
      <div className="bg-background py-16">
      <div className="container mx-auto max-w-3xl px-4 md:px-8">
        <div className="mb-6">
          <PageDates url="https://apolloclaw.ai/accessibility" name="Accessibility Statement" dateModified={UPDATED} show />
        </div>

        <div className="bauhaus-card p-8 md:p-12 space-y-6">
          <ScrollReveal>
            <p className="font-body text-base text-foreground/80 leading-relaxed">
              Apollo[Claw] is committed to ensuring digital accessibility for people with disabilities.
              We are continually improving the user experience for everyone and applying the relevant
              accessibility standards.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="font-display text-xl text-foreground">Conformance Status</h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed mt-2">
              We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.
              These guidelines explain how to make web content more accessible to people with
              disabilities.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <h2 className="font-display text-xl text-foreground">Technical Specifications</h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed mt-2">
              This site relies on the following technologies for conformance: HTML, CSS, JavaScript,
              and WAI-ARIA where appropriate.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h2 className="font-display text-xl text-foreground">Feedback</h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed mt-2">
              We welcome feedback on the accessibility of this site. Please contact us at{" "}
              <a
                href="mailto:hello@apolloclaw.ai"
                className="text-primary underline hover:no-underline"
              >
                hello@apolloclaw.ai
              </a>{" "}
              if you experience any barriers.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </div>
    </>
  );
}
