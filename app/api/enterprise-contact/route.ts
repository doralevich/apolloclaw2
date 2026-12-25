import { saveWebLead } from "@/lib/crm";
import { ApiError, json, readJson, route } from "@/lib/http";
import { enforceRateLimit, LIMITS } from "@/lib/rate-limit";
import { sendTelegram } from "@/lib/telegram";

// POST /api/enterprise-contact - the "Custom corporate builds. Contact us." form on /pricing.
//
// Saved to the Command Center (company, note, follow-up task, pipeline deal) and alerted to David
// on Telegram. Public and rate limited like every other form here.

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export const POST = route(async (request: Request) => {
  const limited = await enforceRateLimit(request, "enterprise_contact", LIMITS.form);
  if (limited) return limited;

  const body = await readJson<Record<string, unknown>>(request);
  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const company = clean(body.company, 160);
  const message = clean(body.message, 4000);
  if (!name) throw new ApiError(400, "invalid_request", "Tell us your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "invalid_request", "A valid work email is required.");

  const saved = await saveWebLead({
    contactName: name,
    cardName: company || name,
    email,
    source: "Enterprise inquiry from /pricing",
    details: [`${name} <${email}>`, company, message].filter(Boolean).join("\n"),
    addToPipeline: true,
  }).catch((e) => {
    console.error("[enterprise-contact] Command Center save failed:", e);
    return false;
  });

  await sendTelegram(
    `Enterprise inquiry from /pricing\n${name} <${email}>${company ? `\n${company}` : ""}${message ? `\n\n${message.slice(0, 800)}` : ""}${saved ? "" : "\n\nNOT fully saved to the Command Center. Add it by hand."}`
  ).catch(() => {});

  return json({ ok: true });
});
