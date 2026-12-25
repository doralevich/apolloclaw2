import { NextRequest, NextResponse } from "next/server";
import { saveWebLead } from "@/lib/crm";
import { sendTelegram } from "@/lib/telegram";
import { checkRateLimit, LIMITS } from "@/lib/rate-limit";

// Rate limiting now goes through the shared Postgres limiter (lib/rate-limit.ts). The previous
// in-memory Map reset on cold start and was not shared between concurrent serverless instances,
// so the effective limit was "5 per warm lambda" rather than 5 per IP.

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    // Bot defenses: a filled-in honeypot, or a submission that came back
    // faster than a human could plausibly fill the form (< 2s), or an IP that's
    // rate-limited — all fake a normal success so bots don't learn to adapt,
    // but skip every downstream write (CRM, task, Telegram).
    const tooFast = typeof data.loadedAt === "number" && Date.now() - data.loadedAt < 2000;
    // Note this deliberately returns a fake success rather than a 429: unlike the other public
    // endpoints, this one is a bot target, and a distinct error teaches a bot what to avoid.
    const withinLimit = await checkRateLimit(req, "submit-contact", LIMITS.form);
    if (data.website || tooFast || !withinLimit) {
      return NextResponse.json({ ok: true });
    }

    const name = [data.firstName, data.lastName].filter(Boolean).join(" ") || data.name || "Unknown";

    const notesLines = [
      `Contact form submission`,
      data.company      ? `Company: ${data.company}`           : null,
      data.industry     ? `Industry: ${data.industry}`         : null,
      data.companySize  ? `Size: ${data.companySize}`          : null,
      data.phone        ? `Phone: ${data.phone}`               : null,
      data.howHeard     ? `How heard: ${data.howHeard}`        : null,
      data.tasksToAutomate?.length
        ? `Wants to automate: ${data.tasksToAutomate.join(", ")}` : null,
      data.challenge    ? `Message: ${data.challenge}`         : null,
    ].filter(Boolean).join("\n");

    const saved = await saveWebLead({
      contactName: name,
      cardName: name,
      email: data.email,
      source: "Contact form on apolloclaw.ai",
      details: notesLines,
    }).catch((e) => {
      console.error("[submit-contact] Command Center save failed:", e);
      return false;
    });

    await sendTelegram(
      `<b>New Contact Form - Apollo Claw</b>\n<b>Name:</b> ${name}\n<b>Email:</b> ${data.email}${data.company ? `\n<b>Company:</b> ${data.company}` : ""}${data.challenge ? `\n<b>Message:</b> ${data.challenge.substring(0, 200)}` : ""}${saved ? "" : "\n<b>NOT fully saved to the Command Center. Add it by hand.</b>"}`,
    );

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("submit-contact error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
