// The "Last step: complete your Technical Setup" email.
//
// This used to live in Mandrill as the hosted template "apolloclaw-setup-link"
// and was sent with messages/send-template. It is in the repo now so the email
// no longer depends on anything stored in a Mandrill account and can go out over
// any transport. The markup is the Mandrill template as exported on 13 December
// 2026; the only change is that *|FNAME|* is filled in here.

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[c]!);

export function setupLinkEmailHtml(firstName: string): string {
  const fname = escapeHtml(firstName);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Last step: your Technical Setup — Apollo[Claw]</title>
</head>
<body style="margin:0;padding:0;background-color:#f0ede8;font-family:&#039;Inter&#039;,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0ede8;padding:40px 20px;">
 <tr>
 <td align="center">
 <table width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;background-color:#faf8f3;border:1px solid #e8e4dc;">
 <tr>
 <td style="padding:32px 40px 0 40px;">
 <table width="100%" cellpadding="0" cellspacing="0" border="0">
 <tr>
 <td><span style="font-family:&#039;Courier New&#039;,Courier,monospace;font-size:22px;font-weight:900;color:#1a1a1a;letter-spacing:-0.5px;">APOLLO<span style="color:#E8342A;">[</span>CLAW<span style="color:#E8342A;">]</span></span></td>
 <td align="right"><span style="font-family:&#039;Courier New&#039;,Courier,monospace;font-size:10px;font-weight:400;color:#999;letter-spacing:0.12em;text-transform:uppercase;">AI Consulting</span></td>
 </tr>
 </table>
 <div style="height:2px;background-color:#E8342A;margin-top:12px;"></div>
 </td>
 </tr>
 <tr>
 <td style="padding:28px 40px 0 40px;">
 <span style="font-family:&#039;Courier New&#039;,Courier,monospace;font-size:9px;font-weight:700;color:#E8342A;letter-spacing:0.2em;text-transform:uppercase;">Technical Setup</span>
 </td>
 </tr>
 <tr>
 <td style="padding:10px 40px 0 40px;">
 <p style="margin:0;font-size:24px;font-weight:700;color:#1a1a1a;line-height:1.25;letter-spacing:-0.3px;">One last step.<br>Then your AI is ready to deploy.</p>
 </td>
 </tr>
 <tr>
 <td style="padding:20px 40px 0 40px;">
 <p style="margin:0;font-size:15px;color:#333;line-height:1.75;">Hi ${fname},</p>
 <p style="margin:12px 0 0 0;font-size:15px;color:#333;line-height:1.75;">We have everything we need from our conversation. Now I just need a few technical details to get your AI assistant configured and deployed on your machine.</p>
 <p style="margin:12px 0 0 0;font-size:15px;color:#333;line-height:1.75;">Takes less than five minutes. Once you submit, we handle the rest.</p>
 </td>
 </tr>
 <tr>
 <td style="padding:32px 40px;">
 <table cellpadding="0" cellspacing="0" border="0">
 <tr>
 <td style="background-color:#E8342A;border-radius:3px;">
 <a href="https://apolloclaw.ai/setup" style="display:inline-block;padding:14px 28px;font-family:&#039;Courier New&#039;,Courier,monospace;font-size:13px;font-weight:700;color:#ffffff;text-decoration:none;letter-spacing:0.05em;text-transform:uppercase;">Complete Technical Setup &rarr;</a>
 </td>
 </tr>
 </table>
 <p style="margin:16px 0 0 0;font-size:12px;color:#999;line-height:1.6;">Or copy this link: <a href="https://apolloclaw.ai/setup" style="color:#E8342A;text-decoration:none;">https://apolloclaw.ai/setup</a></p>
 </td>
 </tr>
 <tr>
 <td style="padding:0 40px 32px 40px;border-top:1px solid #e8e4dc;">
 <p style="margin:24px 0 4px 0;font-size:14px;font-weight:600;color:#1a1a1a;">David Oralevich</p>
 <p style="margin:0;font-size:12px;color:#999;">APOLLO[CLAW]&nbsp;&middot;&nbsp;AI Consulting&nbsp;&middot;&nbsp;<a href="https://apolloclaw.ai" style="color:#E8342A;text-decoration:none;">apolloclaw.ai</a></p>
 </td>
 </tr>
 </table>
 </td>
 </tr>
</table>
</body>
</html>`;
}
