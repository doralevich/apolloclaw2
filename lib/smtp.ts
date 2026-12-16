import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

// Shared SMTP sender (xCloud Elastic Email relay). Replaces the old Mandrill HTTP API.
// Env: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS (SMTP_PASS is required; without it callers skip).

export const SMTP_PASS_SET = () => !!process.env.SMTP_PASS;

export interface SmtpAttachment {
  filename: string;
  /** Buffer, or a base64 string (decoded here). */
  content: Buffer | string;
  contentType?: string;
}

export interface SmtpMessage {
  fromEmail?: string;
  fromName?: string;
  to: Array<{ email: string; name?: string }>;
  bcc?: string | string[];
  replyTo?: string;
  subject: string;
  html: string;
  text?: string;
  attachments?: SmtpAttachment[];
}

let transporter: Transporter | null = null;
function getTransporter(): Transporter {
  if (transporter) return transporter;
  const port = Number(process.env.SMTP_PORT || 2525);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.elasticemail.com",
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: {
      user: process.env.SMTP_USER || "team_21751@xcloud.email",
      pass: process.env.SMTP_PASS || "",
    },
    connectionTimeout: 15000,
    socketTimeout: 30000,
  });
  return transporter;
}

function fmt(name: string | undefined, email: string): string {
  if (!name) return email;
  return `"${name.replace(/["\\\r\n]/g, "")}" <${email}>`;
}

/** Sends one message. Throws on failure; callers keep their own error handling. */
export async function sendSmtpMail(msg: SmtpMessage): Promise<{ messageId: string; response: string }> {
  if (!process.env.SMTP_PASS) throw new Error("SMTP_PASS not set");
  const info = await getTransporter().sendMail({
    from: fmt(msg.fromName, msg.fromEmail || "david@apolloclaw.ai"),
    to: msg.to.map((t) => fmt(t.name, t.email)),
    bcc: msg.bcc,
    replyTo: msg.replyTo,
    subject: msg.subject,
    html: msg.html,
    text: msg.text,
    attachments: msg.attachments?.map((a) => ({
      filename: a.filename,
      content: typeof a.content === "string" ? Buffer.from(a.content, "base64") : a.content,
      contentType: a.contentType,
    })),
  });
  return { messageId: info.messageId, response: String(info.response || "") };
}
