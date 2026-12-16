import { NextRequest, NextResponse } from "next/server";
import { enforceRateLimit, LIMITS } from "@/lib/rate-limit";
import { subscribe as sendySubscribe } from "@/lib/sendy";

export async function POST(req: NextRequest) {
  // Rate limit before any work: this endpoint is public and unauthenticated.
  // Fails open if the limiter is unavailable (see lib/rate-limit.ts).
  const limited = await enforceRateLimit(req, "subscribe", LIMITS.newsletter);
  if (limited) return limited;

  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    // Newsletter opt-in: NOT silent, so Sendy applies the list's own opt-in setting (the AI Edge
    // list is single opt-in, which matches the old Mailchimp "subscribed" behaviour). The helper
    // logs the specific cause (missing env var, bad key, rejected address) for us.
    const result = await sendySubscribe(email, "", "aiEdge");
    if (result.ok) {
      return NextResponse.json(
        result.alreadySubscribed ? { success: true, alreadySubscribed: true } : { success: true }
      );
    }
    if (result.reason === "not configured") {
      return NextResponse.json({ error: "Service unavailable" }, { status: 500 });
    }
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  } catch (err) {
    console.error("Subscribe route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
