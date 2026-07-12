import { Resend } from "resend";
import { SITE } from "./site";

/*
 * Server-side email sending via Resend.
 *
 * Setup (see README section 11):
 *  1. Create a free account at https://resend.com
 *  2. Verify your domain (cbgconsultant.com) in the Resend dashboard so mail
 *     can be sent FROM info@cbgconsultant.com and pass SPF/DKIM.
 *  3. Create an API key and set it in .env.local as RESEND_API_KEY.
 *  4. (Optional) set MAIL_FROM to override the sender; defaults to SITE.email.
 *
 * Until a domain is verified, Resend only allows sending from its shared
 * onboarding@resend.dev address and only to your own account email. That's
 * fine for testing; for production you must verify the domain.
 */

export type SendResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

const FROM_NAME = SITE.name; // "CBG Consultant"
const FROM_ADDRESS = process.env.MAIL_FROM || SITE.email; // info@cbgconsultant.com

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendReplyEmail(params: {
  to: string;
  subject: string;
  body: string;
}): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "Email is not configured. Set RESEND_API_KEY in your environment." };
  }

  const resend = new Resend(apiKey);

  // Convert the plain-text body to simple HTML (preserve line breaks).
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#141614;">
    ${params.body
      .split("\n")
      .map((line) => (line.trim() ? escapeHtml(line) : "<br/>"))
      .join("<br/>")}
    <hr style="border:none;border-top:1px solid #dcecdf;margin:24px 0"/>
    <p style="color:#245335;font-size:13px;margin:0"><strong>${FROM_NAME}</strong><br/>
    Compressed Bio Gas &amp; Waste to Energy Consultants<br/>
    ${SITE.phone} &middot; ${SITE.email}</p>
  </div>`;

  try {
    const { data, error } = await resend.emails.send({
      from: `${FROM_NAME} <${FROM_ADDRESS}>`,
      to: [params.to],
      replyTo: FROM_ADDRESS,
      subject: params.subject,
      html,
      text: params.body,
    });

    if (error) return { ok: false, error: error.message || "Failed to send email." };
    return { ok: true, id: data?.id || "" };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to send email." };
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
