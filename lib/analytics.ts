// GA4 and OpenAI ad pixel events. The gtag shim and the Consent Mode defaults live in
// app/layout.tsx, the pixel loader in lib/openai-pixel.ts; everything here goes through those, so
// the visitor's consent choice applies to these events. Nothing here reads or changes consent.
//
// NEVER PASS PERSONAL DATA. No names, emails, phone numbers, company names, message text or link
// URLs (a booking link can carry ?name= and ?email=). The types below allow only fixed strings.

import { isPrivatePath } from "@/lib/openai-pixel";

export type LeadFormName = "contact" | "enterprise" | "chat" | "newsletter";

type LeadEvent =
  | [name: "book_call_click"]
  | [name: "generate_lead", params: { form_name: LeadFormName }];

export function trackEvent(...[name, params]: LeadEvent): void {
  const { gtag } = window as unknown as { gtag?: (...args: unknown[]) => void };
  gtag?.("event", name, params ?? {});
  sendToOpenAI(name, params?.form_name);
}

// Newsletter signups are not leads for ad measurement, so they are not sent.
function sendToOpenAI(name: LeadEvent[0], formName?: LeadFormName): void {
  const { oaiq } = window as unknown as { oaiq?: (...args: unknown[]) => void };
  if (!oaiq || isPrivatePath(window.location.pathname)) return;
  if (name === "book_call_click") {
    oaiq("measure", "custom", { type: "custom" }, { custom_event_name: "book_call_click" });
  } else if (formName !== "newsletter") {
    oaiq("measure", "lead_created", { type: "customer_action" });
  }
}
