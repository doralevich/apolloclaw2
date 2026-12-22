import { PRICING_FAQ_ANSWER } from "@/config/agent-plans";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";

// "What does it cost?" answered in the page itself (AEO brief, Dec 21, 2026): the same sentence
// as every pricing FAQ (config/agent-plans.ts PRICING_FAQ_ANSWER), server-rendered so a crawler
// without JavaScript reads it, with the call as the next step rather than the only answer.
// On /how-it-works and /ai-agent-for-business.
export default function PricingAnswer() {
  return (
    <section className="py-20" style={{ background: "#ffffff" }} aria-labelledby="pricing-answer">
      <div className="container mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2 id="pricing-answer" className="font-display text-3xl font-bold md:text-4xl" style={{ color: "#0B1729" }}>
          What Does It Cost?
        </h2>
        <p className="font-body mx-auto mt-5 text-[1.0625rem] leading-[1.7]" style={{ color: "rgba(11,23,41,0.75)" }}>
          {PRICING_FAQ_ANSWER}
        </p>
        <div className="mt-8">
          <a
            href={SCHEDULE_CONSULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono inline-flex items-center justify-center text-[13px] font-bold uppercase tracking-[0.1em] text-white transition-all hover:brightness-110"
            style={{ background: "#D72B2B", padding: "16px 34px", borderRadius: 4, textDecoration: "none" }}
          >
            Book a Discovery Call
          </a>
        </div>
      </div>
    </section>
  );
}
