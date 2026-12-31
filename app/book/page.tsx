import type { Metadata } from "next";
import BookingCalendar from "@/components/BookingCalendar";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/home/ui";
import { OG_IMAGES } from "@/lib/seo";

const DESCRIPTION =
  "Pick a time for a free discovery call with Apollo Claw. 30 minutes to an hour on what eats your week and what an AI agent could take on.";

export const metadata: Metadata = {
  title: { absolute: "Book a Discovery Call | Apollo Claw" },
  description: DESCRIPTION,
  alternates: { canonical: "https://apolloclaw.ai/book" },
  openGraph: { images: OG_IMAGES, title: "Book a Discovery Call | Apollo Claw", description: DESCRIPTION, url: "https://apolloclaw.ai/book" },
};

// Every "Book a Discovery Call" button leads here (config/scheduling.ts).
export default function BookPage() {
  return (
    <>
      <PageHero
        title="Book a"
        titleAccent="Discovery Call"
        description="Pick a time that works for you. The call is free and takes 30 minutes to an hour."
      />
      <Section bg="#FFFFFF">
        <BookingCalendar />
      </Section>
    </>
  );
}
