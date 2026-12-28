import type { Metadata } from "next";
import { Check } from "lucide-react";
import { BookedCallActions, BookedTime } from "@/components/BookedCall";
import CallBookedConversion from "@/components/CallBookedConversion";
import PageHero from "@/components/PageHero";
import { H2, PrimaryButton, RED, Section, TAN } from "@/components/home/ui";

export const metadata: Metadata = {
  title: { absolute: "Your Call Is Booked | Apollo Claw" },
  robots: { index: false, follow: true },
  alternates: { canonical: "https://apolloclaw.ai/call-booked/thanks" },
};

// The form is the same one the pre-call email links to (lib/consultation-booking.ts).
const STEPS = [
  {
    title: "Check Your Inbox",
    line: "Your confirmation has the Zoom link, and a link to change the time if you need to.",
  },
  {
    title: "Fill Out the Pre-Call Form",
    line: "Two or three minutes on your business and where your time goes, so we come prepared.",
    cta: { label: "Start the Form", href: "/pre-call" },
  },
  {
    title: "Join the Call",
    line: "30 minutes to an hour. Bring the work that eats your week, and we'll map what an agent could take on.",
  },
];

// Reached only after a booking on /book (app/call-booked/route.ts). The ChatGPT Ads conversion fires
// here (components/CallBookedConversion.tsx).
export default function CallBookedPage() {
  return (
    <>
      <CallBookedConversion />
      <PageHero
        mark={
          <span
            aria-hidden
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
            style={{ background: RED }}
          >
            <Check size={34} strokeWidth={3} color="#FFFFFF" />
          </span>
        }
        title="Your Call Is"
        titleAccent="Booked"
        description={
          <>
            <BookedTime />
            Thank you. We look forward to talking with you.
          </>
        }
      >
        <BookedCallActions />
      </PageHero>

      <Section bg={TAN}>
        <H2 light>Here&apos;s What Happens Next.</H2>
        <ol className="mt-9 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex flex-col items-start rounded-2xl bg-white p-7">
              <span aria-hidden className="font-heading text-[2.25rem] font-bold leading-none" style={{ color: RED }}>
                {i + 1}
              </span>
              <h3 className="font-heading mt-4 text-[1.375rem] font-semibold leading-[1.2]" style={{ color: "#000000" }}>
                {s.title}
              </h3>
              <p className="font-body mt-3 text-[1rem] leading-[1.7]" style={{ color: "#000000" }}>
                {s.line}
              </p>
              {s.cta && (
                <div className="mt-6">
                  <PrimaryButton href={s.cta.href}>{s.cta.label}</PrimaryButton>
                </div>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section bg="#FFFFFF">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center sm:flex-row sm:gap-10 sm:text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/david-oralevich.png"
            alt="David Oralevich, Founder of Apollo Claw"
            className="h-40 w-40 shrink-0 rounded-full object-cover object-top"
          />
          <div>
            <H2 light>You&apos;ll Be Talking With David.</H2>
            <p className="font-body mt-4 text-[1.125rem] leading-[1.65]" style={{ color: "#000000" }}>
              David Oralevich founded Apollo Claw, and has worked where business meets technology since 1999.
              Questions before then? Call{" "}
              <a href="tel:+15168149976" className="whitespace-nowrap font-semibold underline underline-offset-4">
                516-814-9976
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
