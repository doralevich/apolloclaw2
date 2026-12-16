/**
 * Sendy contact sync. Replaces the old Mailchimp helper.
 *
 * Sendy (https://sendy.dbdodev.com) holds the Apollo Claw audience. Every contact the site
 * collects (newsletter signups, bookings, intake, checkout, invitations) lands on the same
 * list, "Apollo Claw: The AI Edge". There are no tags and no automatic journeys: onboarding
 * emails are Sendy templates that David sends by hand.
 *
 * Env:
 *   SENDY_URL                  e.g. https://sendy.dbdodev.com
 *   SENDY_API_KEY              Sendy API key (Settings page). Never log it.
 *   SENDY_LIST_ID_AI_EDGE      the list's HASHED id (the one Sendy shows in the list's view page),
 *                              not the numeric id.
 */

export type SendyListKey = "aiEdge";

const LIST_ENV: Record<SendyListKey, string> = {
  aiEdge: "SENDY_LIST_ID_AI_EDGE",
};

export interface SendySubscribeOptions {
  /**
   * Transactional contacts (bookings, intake, checkout, invitations) are added silently: they
   * are subscribed without a confirmation email. The public newsletter form leaves this false
   * so Sendy applies the list's own opt-in setting (double opt-in sends its confirmation mail).
   */
  silent?: boolean;
}

export type SendyResult =
  | { ok: true; alreadySubscribed: boolean }
  | { ok: false; reason: string };

/**
 * Subscribe (or update) one contact on a Sendy list. Never throws: callers sit on paths where
 * the real deliverable is a booking, an account or a checkout, and a Sendy outage must not fail
 * a webhook into a Stripe retry. Failures are logged and returned.
 *
 * Sendy answers 200 with a plain-text body, "1" on success or an error string such as
 * "Already subscribed." or "Invalid email address.". A non-2xx status is a transport or
 * Cloudflare problem. Both are checked.
 */
export async function subscribe(
  email: string,
  name: string = "",
  listKey: SendyListKey = "aiEdge",
  opts: SendySubscribeOptions = {}
): Promise<SendyResult> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) return { ok: false, reason: "no email" };

  const url = (process.env.SENDY_URL || "").replace(/\/+$/, "");
  const apiKey = process.env.SENDY_API_KEY || "";
  const list = process.env[LIST_ENV[listKey]] || "";
  if (!url || !apiKey || !list) {
    // Loud on purpose: a missing variable on one deployment is otherwise invisible.
    const missing = [!url && "SENDY_URL", !apiKey && "SENDY_API_KEY", !list && LIST_ENV[listKey]]
      .filter(Boolean)
      .join(", ");
    console.warn(`[sendy] not configured (${missing}) - skipping subscribe for`, cleanEmail);
    return { ok: false, reason: "not configured" };
  }

  const params = new URLSearchParams({
    api_key: apiKey,
    list,
    email: cleanEmail,
    boolean: "true",
  });
  // Only send a name we actually have, so a blank never overwrites a good one already on file.
  if (name.trim()) params.set("name", name.trim());
  if (opts.silent) params.set("silent", "true");

  try {
    const res = await fetch(`${url}/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "text/plain" },
      body: params.toString(),
      signal: AbortSignal.timeout(10_000),
    });
    const text = (await res.text()).trim();
    if (!res.ok) {
      console.error("[sendy] subscribe failed:", cleanEmail, res.status, text.slice(0, 200));
      return { ok: false, reason: `HTTP ${res.status}` };
    }
    if (text === "1" || text.toLowerCase() === "true") return { ok: true, alreadySubscribed: false };
    if (/already subscribed/i.test(text)) return { ok: true, alreadySubscribed: true };
    console.error("[sendy] subscribe rejected:", cleanEmail, text.slice(0, 200));
    return { ok: false, reason: text.slice(0, 200) || "unknown response" };
  } catch (err) {
    console.error("[sendy] subscribe error:", err instanceof Error ? err.message : err);
    return { ok: false, reason: "network error" };
  }
}

/** Join first and last name into the single "name" field Sendy stores. */
export function fullName(first?: string, last?: string): string {
  return [first, last].map((s) => (s || "").trim()).filter(Boolean).join(" ");
}
