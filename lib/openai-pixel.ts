// The ChatGPT Ads pixel (David, Dec 26 2026). It answers one question: did a ChatGPT ad lead to a
// booked call? Docs: https://developers.openai.com/ads/measurement-pixel
//
// Rules, all promised on /cookies and /privacy, so change those pages with this file:
//   - Nothing is downloaded from OpenAI until the visitor accepts in the cookie banner, and never when
//     the browser sends a Global Privacy Control signal.
//   - A booking is marked opt_out, which keeps it out of ad personalization. The SDK also reports each
//     page load (address, browser type) by itself; that has no opt_out, and /cookies says so.
//   - NEVER PASS PERSONAL DATA (names, emails, phone numbers), hashed or not. "Automatic advanced
//     matching" in Ads Manager would collect it from our forms, so it stays off.
const PIXEL_ID = "WRHRPLnCYhhCTHveTGNRS1";
const SDK_URL = "https://bzrcdn.openai.com/sdk/oaiq.min.js";

// Previews and local copies stay silent, so test clicks never count as conversions. Add
// ?pixel_debug=1 to any page to switch it on there and log its activity to the browser console.
const LIVE_HOSTS = ["apolloclaw.ai", "www.apolloclaw.ai"];
const DEBUG_PARAM = "pixel_debug";

/** Separate from ac-cookie-consent: an Accept given before Dec 26 2026 covered analytics only. */
export const ADS_CONSENT_KEY = "ac-ads-consent";
/** Sent by the cookie banner when the visitor chooses, so the pixel can start on the same page. */
export const CONSENT_EVENT = "ac-consent-change";

type Oaiq = { (...args: unknown[]): void; q?: unknown[][] };
type PixelWindow = Window & { oaiq?: Oaiq };

// The click reference ChatGPT adds to an ad's landing URL. Held in memory only, so a visitor who reads
// a second page before accepting is still matched to the ad; it is gone if they never accept.
let clickId: string | undefined;

export function rememberClickId(): void {
  const values = new URLSearchParams(window.location.search).getAll("oppref").filter((v) => v.trim());
  if (values.length === 1) clickId = values[0];
}

function allowed(): boolean {
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return false;
  try {
    return localStorage.getItem(ADS_CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

/** Starts the pixel if this visitor allows it. Safe to call repeatedly; returns whether it is running. */
export function startPixel(): boolean {
  const w = window as PixelWindow;
  if (!allowed()) return false;
  if (w.oaiq) return true;
  const debug = new URLSearchParams(window.location.search).has(DEBUG_PARAM);
  if (!debug && !LIVE_HOSTS.includes(window.location.hostname)) return false;

  // OpenAI's own loader: calls queue up until the script arrives.
  const queue: unknown[][] = [];
  const oaiq: Oaiq = (...args) => void queue.push(args);
  oaiq.q = queue;
  w.oaiq = oaiq;
  const script = document.createElement("script");
  script.async = true;
  script.src = SDK_URL;
  document.head.appendChild(script);

  oaiq("init", { pixelId: PIXEL_ID, ...(clickId ? { oppref: clickId } : {}), ...(debug ? { debug } : {}) });
  return true;
}

/** A booked call. `ref` identifies the booking without naming anyone, so a reload is counted once. */
export function measureAppointment(ref: string): void {
  (window as PixelWindow).oaiq?.("measure", "appointment_scheduled", { type: "customer_action" }, { event_id: ref, opt_out: true });
}
