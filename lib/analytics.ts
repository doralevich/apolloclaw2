// GA4 events. The gtag shim and the Consent Mode defaults live in app/layout.tsx; everything here
// goes through that shim, so the visitor's consent choice applies to these events as it does to
// page views. Nothing here reads or changes consent.
//
// NEVER PASS PERSONAL DATA. No names, emails, phone numbers, company names, message text or link
// URLs (a booking link can carry ?name= and ?email=). The types below allow only fixed strings.

export type LeadFormName = "contact" | "enterprise" | "chat" | "newsletter";

type LeadEvent =
  | [name: "book_call_click"]
  | [name: "generate_lead", params: { form_name: LeadFormName }];

export function trackEvent(...[name, params]: LeadEvent): void {
  const { gtag } = window as unknown as { gtag?: (...args: unknown[]) => void };
  gtag?.("event", name, params ?? {});
}
