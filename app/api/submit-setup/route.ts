import { NextRequest, NextResponse } from "next/server";
import { enforceRateLimit, LIMITS } from "@/lib/rate-limit";
import { upsertPipelineDeal, findOrCreateCrmEntity } from "@/lib/crm";
import { encryptAnswerSecrets } from "@/lib/crypto/byo";
import { sendTelegram } from "@/lib/telegram";
import { storeSetupSecrets } from "@/lib/setup-secrets";
import { findAttioDealByEmail, addAttioNote, updateAttioDealStage } from "@/lib/attio";
import { upsertMailchimpContact, tagMailchimpContact } from "@/lib/mailchimp";
import { mailFetch, mailKey } from "@/lib/mail-transport";

/** "provided" or "" for a secret field: enough for a note to say it was given, nothing more. */
function given(value: string | undefined): string {
  return value && value.trim() ? "provided (not copied here)" : "";
}

const MANDRILL_KEY = mailKey();
const TO_EMAIL = "david@apolloclaw.ai";

// Apollo Claw dashboard Supabase (tbbzlloiigtepdwoquvy) — write setup credentials to agent_setup
const AC_SUPA_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://tbbzlloiigtepdwoquvy.supabase.co";
const AC_SUPA_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

async function upsertAgentSetup(email: string, agentType: string, answers: Record<string, unknown>): Promise<void> {
  if (!AC_SUPA_KEY) {
    console.warn("[upsertAgentSetup] SUPABASE_SERVICE_ROLE_KEY not set - skipping");
    return;
  }
  try {
    // Find workspace by owner email via auth.users lookup
    const usersRes = await fetch(`${AC_SUPA_URL}/auth/v1/admin/users?page=1&per_page=100`, {
      headers: {
        apikey: AC_SUPA_KEY,
        Authorization: `Bearer ${AC_SUPA_KEY}`,
      },
    });
    const usersData = usersRes.ok ? await usersRes.json() as { users: Array<{ id: string; email: string }> } : { users: [] };
    const user = usersData.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());

    if (!user) {
      // Client hasn't created their dashboard account yet — store in pending_setups table if exists,
      // otherwise log and continue (non-fatal)
      console.warn(`[upsertAgentSetup] No dashboard account for ${email} - skipping agent_setup write`);
      return;
    }

    // Find workspace for this user
    const wsRes = await fetch(
      `${AC_SUPA_URL}/rest/v1/memberships?user_id=eq.${user.id}&limit=1`,
      {
        headers: {
          apikey: AC_SUPA_KEY,
          Authorization: `Bearer ${AC_SUPA_KEY}`,
        },
      }
    );
    const memberships = wsRes.ok ? await wsRes.json() as Array<{ workspace_id: string }> : [];
    if (!memberships.length) {
      console.warn(`[upsertAgentSetup] No workspace found for ${email}`);
      return;
    }
    const workspaceId = memberships[0].workspace_id;

    // Upsert agent_setup
    const upsertRes = await fetch(`${AC_SUPA_URL}/rest/v1/agent_setup`, {
      method: "POST",
      headers: {
        apikey: AC_SUPA_KEY,
        Authorization: `Bearer ${AC_SUPA_KEY}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify({
        workspace_id: workspaceId,
        agent_type: agentType,
        // Customer-supplied API keys and tokens are enveloped before they touch Postgres, so a
        // database dump does not hand over their third-party accounts. See lib/crypto/byo.ts.
        answers: encryptAnswerSecrets(answers),
        updated_at: new Date().toISOString(),
      }),
    });
    if (!upsertRes.ok) {
      const txt = await upsertRes.text();
      console.error(`[upsertAgentSetup] Failed (${upsertRes.status}): ${txt}`);
    } else {
      console.log(`[upsertAgentSetup] Written for workspace ${workspaceId}`);
    }
  } catch (err) {
    console.error("[upsertAgentSetup] Error:", err);
  }
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function sendSummaryEmail(opts: {
  subject: string;
  html: string;
}): Promise<void> {
  if (!MANDRILL_KEY) {
    console.warn("[submit-setup] MANDRILL_API_KEY not set - skipping email");
    return;
  }
  const message: Record<string, unknown> = {
    from_email: "david@apolloclaw.ai",
    from_name: "Apollo[Claw] Setup",
    to: [{ email: TO_EMAIL, name: "David Oralevich", type: "to" }],
    subject: opts.subject,
    html: opts.html,
    important: true,
  };
  const res = await mailFetch("https://mandrillapp.com/api/1.0/messages/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key: MANDRILL_KEY, message }),
  });
  if (!res.ok) {
    const txt = await res.text();
    console.error(`[submit-setup] Mandrill send failed (${res.status}): ${txt}`);
  }
}

export async function POST(req: NextRequest) {
  // Rate limit before any work: this endpoint is public and unauthenticated.
  // Fails open if the limiter is unavailable (see lib/rate-limit.ts).
  const limited = await enforceRateLimit(req, "submit-setup", LIMITS.form);
  if (limited) return limited;

  try {
    const body = await req.json();
    const { source, email, fields } = body as {
      source?: string;
      email?: string;
      fields?: Record<string, string>;
    };

    if (!source || !email || !fields) {
      return NextResponse.json(
        { success: false, message: "Missing source, email, or fields." },
        { status: 400 }
      );
    }

    const name =
      [fields.first_name, fields.last_name].filter(Boolean).join(" ").trim() ||
      "Unknown";

    // ── STEP 1: silent CRM upsert ONLY — no email, no Telegram, no PDF ────────
    if (source === "apollo_setup_1") {
      try {
        await upsertPipelineDeal(email, {
          client_name: name,
          contact_name: name,
          contact_email: email,
          brand: "Apollo Claw",
          brand_color: "#E8342A",
          stage: "onboarding",
          onboarding_status: "awaiting_step2",
          notes: [
            "Setup Step 1 submitted",
            `Assistant Name: ${fields.assistant_name || ""}`,
            `Timezone: ${fields.timezone || ""}`,
            `Computer Name: ${fields.computer_name || ""}`,
          ].join("\n"),
          next_action: "Awaiting Step 2 (API credentials)",
        });
      } catch (err) {
        console.error("[submit-setup] Step 1 CRM upsert failed:", err);
      }
      try {
        await findOrCreateCrmEntity(
          name,
          email,
          "onboarding",
          "Setup Step 1 submitted"
        );
      } catch (err) {
        console.error("[submit-setup] Step 1 entity create failed:", err);
      }
      return NextResponse.json({ success: true });
    }

    // ── STEP 2: full flow (PDF, email, Telegram, CRM final state) ───────────
    if (source === "apollo_setup_2") {
      try {
        await upsertPipelineDeal(email, {
          client_name: name,
          contact_name: name,
          contact_email: email,
          brand: "Apollo Claw",
          brand_color: "#E8342A",
          stage: "onboarding",
          onboarding_status: "deployment_ready",
          notes: [
            "Setup completed (Step 2)",
            `Assistant Name: ${fields.assistant_name || ""}`,
            `Timezone: ${fields.timezone || ""}`,
            `Computer Name: ${fields.computer_name || ""}`,
            // Secrets never go into CRM notes: say whether each was given, not what it is.
            ...(fields.anthropic_api_key ? [`Anthropic API Key: ${given(fields.anthropic_api_key)}`] : []),
            `Telegram Bot Token: ${given(fields.telegram_bot_token)}`,
            `Telegram Bot Username: ${fields.telegram_bot_username || ""}`,
            ...(fields.telegram_bot_username_2
              ? [
                  `Second Telegram Bot For: ${fields.telegram2_for || ""}`,
                  `Second Telegram Bot Token: ${given(fields.telegram_bot_token_2)}`,
                  `Second Telegram Bot Username: ${fields.telegram_bot_username_2}`,
                ]
              : []),
          ].join("\n"),
          next_action: "Deploy assistant to client Mac Mini",
        });
      } catch (err) {
        console.error("[submit-setup] Step 2 CRM upsert failed:", err);
      }
      try {
        await findOrCreateCrmEntity(
          name,
          email,
          "onboarding",
          "Setup complete - deployment_ready"
        );
      } catch (err) {
        console.error("[submit-setup] Step 2 entity create failed:", err);
      }

      const F = fields;
      // The credentials, encrypted, where only Super Admin can read them (Setup keys). When that
      // works the email says which were given and links there instead of carrying them. When it
      // cannot (no encryption key on the server, or the write failed) the email carries them as
      // before, so a key is never lost.
      const storedId = await storeSetupSecrets({
        email,
        clientName: name,
        context: {
          assistant_name: F.assistant_name || "",
          computer_name: F.computer_name || "",
          timezone: F.timezone || "",
          telegram_bot_username: F.telegram_bot_username || "",
          telegram_bot_username_2: F.telegram_bot_username_2 || "",
        },
        fields: F,
      });
      const rowText = (label: string, val: string) =>
        val
          ? `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;width:42%;vertical-align:top;font-size:13px;">${escapeHtml(label)}</td><td style="padding:6px 0;font-size:13px;color:#1a1a1a;">${escapeHtml(val)}</td></tr>`
          : "";
      const rowCred = (label: string, val: string) =>
        val && storedId !== null
          ? `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;width:42%;vertical-align:top;font-size:13px;">${escapeHtml(label)}</td><td style="padding:6px 0;font-size:13px;color:#1a1a1a;">Provided</td></tr>`
          : val
          ? `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;width:42%;vertical-align:top;font-size:13px;">${escapeHtml(label)}</td><td style="padding:6px 0;font-size:13px;color:#1a1a1a;font-family:'Courier New',monospace;word-break:break-all;">${escapeHtml(val)}</td></tr>`
          : "";
      const sectionHead = (t: string) =>
        `<p style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#E8342A;margin:22px 0 4px;border-bottom:1px solid #f0f0f0;padding-bottom:4px;">${t}</p>`;
      const itBlock =
        F.it_contact_name || F.it_contact_email || F.it_notes
          ? `${sectionHead("IT Contact")}<table style="width:100%;border-collapse:collapse;">${rowText("IT Contact Name", F.it_contact_name || "")}${rowText("IT Contact Email", F.it_contact_email || "")}${rowText("IT Notes", F.it_notes || "")}</table>`
          : "";
      const summaryHtml = `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0;color:#1a1a1a;">
          <div style="border-bottom:2px solid #E8342A;padding-bottom:16px;margin-bottom:8px;">
            <span style="font-family:'Courier New',monospace;font-size:22px;font-weight:900;">Apollo<span style="color:#E8342A;">[</span>Claw<span style="color:#E8342A;">]</span></span>
            <span style="font-size:12px;color:#6b7280;margin-left:12px;text-transform:uppercase;letter-spacing:0.08em;">Technical Setup Complete</span>
          </div>
          ${sectionHead("Client")}
          <table style="width:100%;border-collapse:collapse;">
            ${rowText("Name", name)}
            ${rowText("Email", email)}
            ${rowText("Assistant Name", F.assistant_name || "")}
            ${rowText("Timezone", F.timezone || "")}
            ${rowText("Computer Name", F.computer_name || "")}
            ${rowText("Meeting Recorder", F.meeting_recorder || "")}
          </table>
          ${sectionHead("Credentials")}
          <table style="width:100%;border-collapse:collapse;">
            ${F.anthropic_api_key ? rowCred("Anthropic API Key", F.anthropic_api_key) : ""}
            ${rowCred("Telegram Bot Token", F.telegram_bot_token || "")}
            ${rowText("Telegram Bot Username", F.telegram_bot_username || "")}
            ${rowText("Second Telegram Bot For", F.telegram2_for || "")}
            ${rowCred("Second Telegram Bot Token", F.telegram_bot_token_2 || "")}
            ${rowText("Second Telegram Bot Username", F.telegram_bot_username_2 || "")}
            ${rowCred("Fireflies API Key", F.fireflies_api_key || "")}
            ${rowCred("Tavily API Key", F.tavily_api_key || "")}
            ${rowText("Calendly URL", F.calendly_url || "")}
          </table>
          ${
            storedId !== null
              ? `<p style="font-size:13px;margin:12px 0 0;"><a href="https://apolloclaw.ai/admin/setup-keys?email=${encodeURIComponent(email)}" style="color:#E8342A;font-weight:700;">View the keys in Super Admin</a> <span style="color:#6b7280;">(stored encrypted; each view is logged)</span></p>`
              : ""
          }
          ${itBlock}
        </div>
      `;
      try {
        await sendSummaryEmail({
          subject: `Technical Setup Complete: ${name}`,
          html: summaryHtml,
        });
      } catch (err) {
        console.error("[submit-setup] Email send failed:", err);
      }

      await sendTelegram(
        `<b>Technical Setup Complete - Apollo[Claw]</b>\n` +
          `<b>Name:</b> ${name}\n` +
          `<b>Email:</b> ${email}\n` +
          `<b>Assistant:</b> ${fields.assistant_name || ""}\n` +
          `<b>Computer:</b> ${fields.computer_name || ""}\n` +
          `<b>Timezone:</b> ${fields.timezone || ""}\n` +
          (storedId !== null ? `<i>Credentials in Super Admin, Setup keys.</i>` : `<i>Full credentials in inbox.</i>`)
      );

      // Write credentials to tbbz agent_setup (if client has a dashboard account)
      try {
        await upsertAgentSetup(email, "personal", {
          first_name: fields.first_name || "",
          last_name: fields.last_name || "",
          email,
          assistant_name: fields.assistant_name || "",
          timezone: fields.timezone || "",
          computer_name: fields.computer_name || "",
          meeting_recorder: fields.meeting_recorder || "",
          anthropic_api_key: fields.anthropic_api_key || "",
          telegram_bot_token: fields.telegram_bot_token || "",
          telegram_bot_username: fields.telegram_bot_username || "",
          telegram2_for: fields.telegram2_for || "",
          telegram_bot_token_2: fields.telegram_bot_token_2 || "",
          telegram_bot_username_2: fields.telegram_bot_username_2 || "",
          fireflies_api_key: fields.fireflies_api_key || "",
          tavily_api_key: fields.tavily_api_key || "",
          calendly_url: fields.calendly_url || "",
          it_contact_name: fields.it_contact_name || "",
          it_contact_email: fields.it_contact_email || "",
          it_notes: fields.it_notes || "",
          submitted_at: new Date().toISOString(),
        });
      } catch (setupErr) {
        console.error("[submit-setup] agent_setup write failed (non-fatal):", setupErr);
      }

      // Tag contact as setup-complete in Mailchimp — triggers Ready to Build email
      try {
        await upsertMailchimpContact(email, name.split(" ")[0] || name, name.split(" ").slice(1).join(" ") || "");
        await tagMailchimpContact(email, ["ac-setup-complete", "Bot-Client"]);
      } catch (mcErr) {
        console.error("[submit-setup] Mailchimp tag failed (non-fatal):", mcErr);
      }

      // Attach setup credentials as a note on the Attio deal
      try {
        const dealId = await findAttioDealByEmail(email);
        if (dealId) {
          const noteLines = [
            `Setup Complete - ${name}`,
            `Email: ${email}`,
            `Assistant Name: ${fields.assistant_name || ""}`,
            `Timezone: ${fields.timezone || ""}`,
            `Computer Name: ${fields.computer_name || ""}`,
            `Meeting Recorder: ${fields.meeting_recorder || "fathom"}`,
            // Attio is a third-party CRM: secrets are noted as given or not, never copied in.
            ...(fields.anthropic_api_key ? [`Anthropic API Key: ${given(fields.anthropic_api_key)}`] : []),
            `Telegram Bot Token: ${given(fields.telegram_bot_token)}`,
            `Telegram Bot Username: ${fields.telegram_bot_username || ""}`,
            `Second Telegram Bot For: ${fields.telegram2_for || ""}`,
            ...(fields.telegram_bot_token_2 ? [`Second Telegram Bot Token: ${given(fields.telegram_bot_token_2)}`] : []),
            `Second Telegram Bot Username: ${fields.telegram_bot_username_2 || ""}`,
            `Fireflies API Key: ${given(fields.fireflies_api_key)}`,
            `Tavily API Key: ${given(fields.tavily_api_key)}`,
            `Calendly URL: ${fields.calendly_url || ""}`,
          ].filter(l => !l.endsWith(": ")).join("\n");
          await addAttioNote(dealId, "Technical Setup", noteLines);
          await updateAttioDealStage(dealId, "Setup Complete", "deployment_ready");
        }
      } catch (attioErr) {
        console.error("[submit-setup] Attio note failed (non-fatal):", attioErr);
      }

      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { success: false, message: `Unknown source: ${source}` },
      { status: 400 }
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[submit-setup] error:", msg);
    return NextResponse.json(
      { success: false, message: msg },
      { status: 500 }
    );
  }
}
