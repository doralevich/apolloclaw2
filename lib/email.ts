import "server-only";

// Shared SMTP sender (xCloud Elastic Email relay, via lib/smtp.ts) - the same transport the
// intake/pre-call/setup routes use, so storefront notifications (agent purchased, agent setup
// completed) land in the same inbox with the same from/bcc identity. Best-effort: never throws,
// returns whether it sent. Named sendMandrillEmail until Dec 22, 2026, from before the move off
// Mandrill; renamed to sendEmail once nothing used Mandrill any more.
//
// Requires SMTP_PASS in the environment (set on Vercel). When absent it logs and no-ops so a
// missing key never breaks a checkout or a setup submission.
import { sendSmtpMail, SMTP_PASS_SET } from "@/lib/smtp";

// Internal notifications go here; the storefront isn't a per-customer confirmation flow.
export const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "david@apolloclaw.ai";

// A readable plaintext version of the HTML we are sending.
//
// Not a general HTML-to-text converter and not trying to be: these are our own templates, so
// this only has to handle the tags they use. Blocks become line breaks, links keep their URL in
// brackets (a plaintext part that says "Add credits" with no address is useless to anyone
// actually reading it), and entities we emit are decoded.
function htmlToText(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    // Keep the destination. Someone reading the text part has no other way to reach it.
    .replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_m, href, label) =>
      `${String(label).replace(/<[^>]+>/g, "").trim()} (${href})`
    )
    .replace(/<\/(p|div|h[1-6]|li|tr|table)>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "- ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&middot;/g, "-")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export interface EmailAttachment {
  filename: string;
  /** Raw file bytes. */
  content: Buffer;
  type?: string;
}

export async function sendEmail(opts: {
  to?: string;
  toName?: string;
  subject: string;
  html: string;
  attachments?: EmailAttachment[];
}): Promise<boolean> {
  if (!SMTP_PASS_SET()) {
    console.warn("[email] SMTP_PASS not set - skipping:", opts.subject);
    return false;
  }
  const to = opts.to || NOTIFY_EMAIL;
  try {
    await sendSmtpMail({
      fromEmail: "david@apolloclaw.ai",
      // "Apollo[Claw] Storefront" before. Two problems for a message a CUSTOMER reads:
      // "Storefront" is internal language nobody outside this repo would recognise, and square
      // brackets in a display name are unusual enough that filters treat them as a weak
      // negative. The wordmark keeps its brackets; the envelope does not.
      fromName: "Apollo Claw",
      to: [{ email: to, name: opts.toName || to }],
      subject: opts.subject,
      html: opts.html,
      // A PLAINTEXT ALTERNATIVE: "HTML with no text part" is one of the oldest and most reliable
      // spam heuristics (SpamAssassin MIME_HTML_ONLY), so every message carries both parts.
      text: htmlToText(opts.html),
      attachments: opts.attachments?.map((a) => ({
        filename: a.filename,
        content: a.content,
        contentType: a.type || "application/pdf",
      })),
    });
    return true;
  } catch (err) {
    console.error("[email] SMTP send failed:", err);
    return false;
  }
}
