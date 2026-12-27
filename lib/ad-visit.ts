// Cookie-free, first-party count of ChatGPT ad visits, booking clicks and lead forms.
//
// GA4 and the OpenAI pixel report nothing until a visitor presses Accept, so this counts daily
// totals on our own server whatever the banner says. It reads and changes no consent state.
// "This tab came from an ad" lives in one module variable: it survives client-side navigation and
// is gone on any full page load. No cookie, no storage, no visitor id.
//
// Imported by app/api/visit-count/route.ts too, so both sides validate the same way.

import { isPrivatePath } from "@/lib/openai-pixel";

export const AD_EVENTS = ["landing", "booking_click", "lead"] as const;
export type AdEvent = (typeof AD_EVENTS)[number];

export const AD_ID_PATTERN = /^ad_[a-f0-9]{8,64}$/;
// A path alone: no query or hash, and no "@", "." or "%" that could smuggle in an address.
const PATH_PATTERN = /^\/[A-Za-z0-9_\/-]{0,127}$/;

export function isCountablePath(path: string): boolean {
  return PATH_PATTERN.test(path) && !isPrivatePath(path);
}

let visit: { adId: string; path: string } | null = null;
let checked = false;

/** Reads the address once per page load and counts the landing if it came from a ChatGPT ad. */
export function startAdVisit(): void {
  if (checked) return;
  checked = true;
  const { pathname, search } = window.location;
  const params = new URLSearchParams(search);
  const adId = params.get("utm_content") ?? "";
  if (params.get("utm_source") !== "chatgpt" || !AD_ID_PATTERN.test(adId)) return;
  if (!isCountablePath(pathname)) return;
  visit = { adId, path: pathname };
  countAdEvent("landing");
}

/** Does nothing unless this page load started from an ad. Never throws. */
export function countAdEvent(event: AdEvent): void {
  if (!visit || isPrivatePath(window.location.pathname)) return;
  // keepalive lets the request finish if the click leaves the page. No cookies are sent.
  void fetch("/api/visit-count", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, ad_id: visit.adId, path: visit.path }),
    credentials: "omit",
    keepalive: true,
  }).catch(() => {});
}
