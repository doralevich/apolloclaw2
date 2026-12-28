import { pageDate } from "@/lib/page-dates";
import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: { absolute: "Cookie Policy | Apollo Claw" },
  description:
    "The cookies apolloclaw.ai sets: which ones are strictly necessary, which ones need your consent, how long each lasts, and how to change your choice at any time.",
  alternates: { canonical: "https://apolloclaw.ai/cookies" },
};

const EFFECTIVE = "2026-08-03";

const SECTIONS: LegalSection[] = [
  {
    heading: "What cookies we use",
    blocks: [
      {
        kind: "prose",
        text: "A cookie is a small file a site stores in your browser. We use very few. This page describes them, split into the ones the site cannot work without and the ones you choose.",
      },
      {
        kind: "prose",
        text: "We count visits, clicks and form submissions from our ads as anonymous daily totals, with no cookie and nothing that identifies you, whether or not you accept.",
      },
    ],
  },
  {
    heading: "Strictly necessary",
    blocks: [
      {
        kind: "prose",
        text: "These are set regardless of your choice, because without them the site cannot do what you asked it to do. They are not used for advertising or tracking across other sites.",
      },
      {
        kind: "table",
        head: ["Cookie", "Purpose"],
        rows: [
          ["Authentication session (set by Supabase)", "Keeps you signed in to the dashboard as you move between pages. Set only if you log in. Cleared when you sign out."],
          ["ac-cookie-consent-v2 (browser local storage)", "Remembers whether you accepted or declined analytics and advertising measurement, so we stop asking. Strictly speaking this is local storage rather than a cookie, but it is listed here because it works the same way from your point of view."],
          ["ac-booked-call (browser session storage)", "Holds the time, booking number and meeting link of the call you just booked, so the confirmation page can show them. That copy stays in your browser, and it goes when you close the tab."],
        ],
      },
      {
        kind: "prose",
        text: "Our booking page shows a calendar run by Cal.com, which may set its own cookies to run the calendar and protect it from abuse. They come from Cal.com, not from us, and only on that page.",
      },
    ],
  },
  {
    heading: "Remembering what you have seen",
    blocks: [
      {
        kind: "table",
        head: ["Cookie", "Purpose"],
        rows: [
          ["ac-weekly-claw-seen (browser local storage)", "Remembers that our newsletter invitation has been shown, so it appears once rather than on every visit. It stays in your browser and is never sent to us."],
        ],
      },
    ],
  },
  {
    heading: "Analytics, only with your consent",
    blocks: [
      {
        kind: "prose",
        text: "We use Google Analytics to see which pages people find useful. It is switched off by default. Until you press Accept, Google Analytics is loaded in a consent-denied state and writes no analytics cookie and no identifier. If you press Accept, the following are set.",
      },
      {
        kind: "table",
        head: ["Cookie", "Purpose"],
        rows: [
          ["_ga", "Distinguishes one visitor from another so visits can be counted. Expires after two years."],
          ["_ga_<container id>", "Maintains the session state for Google Analytics 4. Expires after two years."],
        ],
      },
      {
        kind: "prose",
        text: "We use analytics only in aggregate, to understand traffic. We do not use it to build advertising profiles, and we have not enabled Google Ads features, ad personalization, or ad data sharing.",
      },
    ],
  },
  {
    heading: "Advertising measurement, only with your consent",
    blocks: [
      {
        kind: "prose",
        text: "Only after you press Accept, we use the OpenAI advertising pixel to measure whether ChatGPT ads lead to enquiries, booking clicks or booked calls. The pixel's script loads on public pages before you choose. Until you accept, or if you decline, consent is switched off: OpenAI receives a technical notice that consent is off, but no visit or enquiry events. It is not loaded on sign-in, dashboard or onboarding pages. The pixel can also detect contact details you enter in our forms, such as your email address, convert them in your browser into a one-way code (a SHA-256 hash) and include that code with these events.",
      },
      {
        kind: "table",
        head: ["Cookie", "Purpose"],
        rows: [
          ["__oaiq_consent", "Set by the OpenAI pixel to remember whether measurement is allowed. Can be set before you choose."],
          ["__obref", "Set by the OpenAI pixel after you accept, used in measuring ad results."],
        ],
      },
    ],
  },
  {
    heading: "What we do not use",
    blocks: [
      {
        kind: "bullets",
        items: [
          "No social media tracking pixels.",
          "We do not sell your data.",
        ],
      },
    ],
  },
  {
    heading: "Changing your mind",
    blocks: [
      {
        kind: "prose",
        text: "If you declined and want to accept, or accepted and want to withdraw, clear this site's cookies and site data in your browser settings. That removes the stored choice and the banner will appear again on your next visit, letting you choose differently. Declining leaves the site fully usable; nothing is withheld from you for saying no.",
      },
      {
        kind: "prose",
        text: "You can also block or delete cookies entirely in your browser settings. If you block the authentication cookie you will not be able to stay signed in to the dashboard.",
      },
    ],
  },
  {
    heading: "Questions",
    blocks: [
      {
        kind: "prose",
        text: "Our Privacy Policy explains what we do with personal information more broadly. For anything not answered there, email hello@apolloclaw.ai.",
      },
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      label="Legal"
      title="Cookie"
      titleAccent="Policy"
      description="The cookies this site uses, which ones you control, and how to change your mind."
      effective={EFFECTIVE}
      updated={pageDate("/cookies")}
      url="https://apolloclaw.ai/cookies"
      sections={SECTIONS}
    />
  );
}
