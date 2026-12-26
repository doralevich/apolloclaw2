import type { Metadata } from "next";
import CallBookedConversion from "@/components/CallBookedConversion";
import PageHero from "@/components/PageHero";
import { H2, Section, SoftLink } from "@/components/home/ui";

export const metadata: Metadata = {
  title: { absolute: "Your Call Is Booked | Apollo Claw" },
  robots: { index: false, follow: true },
  alternates: { canonical: "https://apolloclaw.ai/call-booked/thanks" },
};

// Reached only from cal.com after a booking (app/call-booked/route.ts). The ChatGPT Ads conversion fires
// here (components/CallBookedConversion.tsx).
export default function CallBookedPage() {
  return (
    <>
      <CallBookedConversion />
      <PageHero
        title="Your Call Is"
        titleAccent="Booked"
        description="The details are on their way to your inbox. The call takes 30 minutes to an hour. Bring the work that eats your week."
      />
      <Section bg="#FFFFFF">
        <H2 light>While You Wait.</H2>
        <div className="mt-7 flex flex-wrap gap-x-9 gap-y-4">
          <SoftLink light href="/ai-agents">See the Agents →</SoftLink>
          <SoftLink light href="/use-cases">Read the Case Studies →</SoftLink>
          <SoftLink light href="/faq">Browse the FAQ →</SoftLink>
        </div>
      </Section>
    </>
  );
}
