import { AD_EVENTS, AD_ID_PATTERN, isCountablePath, type AdEvent } from "@/lib/ad-visit";
import { checkRateLimit, LIMITS } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";

// Adds one to a daily ad total (lib/ad-visit.ts). Stores the day, ad id, event, landing path and
// count, nothing about the caller. The User-Agent is only tested for bots, and the IP only goes
// to the shared rate limiter.
//
// Every same-origin request gets an empty 204, counted or not: nothing here should ever show up
// as an error to a visitor.

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|curl|wget|python/i;
const MAX_BODY = 512;

const done = () => new Response(null, { status: 204 });

function isSameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  try {
    return new URL(request.headers.get("origin") ?? "").host === request.headers.get("host");
  } catch {
    return false;
  }
}

function parse(body: string): { event: AdEvent; adId: string; path: string } | null {
  if (body.length > MAX_BODY) return null;
  try {
    const data: unknown = JSON.parse(body);
    if (!data || typeof data !== "object" || Object.keys(data).length !== 3) return null;
    const { event, ad_id: adId, path } = data as Record<string, unknown>;
    if (!AD_EVENTS.includes(event as AdEvent)) return null;
    if (typeof adId !== "string" || !AD_ID_PATTERN.test(adId)) return null;
    if (typeof path !== "string" || !isCountablePath(path)) return null;
    return { event: event as AdEvent, adId, path };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return new Response(null, { status: 403 });
  const userAgent = request.headers.get("user-agent");
  if (!userAgent || BOTS.test(userAgent)) return done();

  try {
    const hit = parse(await request.text());
    if (!hit) return done();
    if (!(await checkRateLimit(request, "visit-count", LIMITS.visitCount))) return done();

    const { error } = await createAdminClient().rpc("record_ad_event", {
      p_ad_id: hit.adId,
      p_event: hit.event,
      p_path: hit.path,
    });
    if (error) console.error("[visit-count]", error.message);
  } catch (err) {
    console.error("[visit-count]", (err as Error).message);
  }
  return done();
}
