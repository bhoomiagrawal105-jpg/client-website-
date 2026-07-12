import { SITE } from "./site";

/*
 * Server-side SMS + WhatsApp sending via Twilio.
 *
 * This guarantees the SENDER is always the business number configured for the
 * site — never the user's number. The user's number is only ever the recipient.
 *
 * Setup (see README §12):
 *   1. Create a Twilio account: https://www.twilio.com
 *   2. Get your Account SID and Auth Token.
 *   3. For SMS: buy/verify a Twilio phone number -> set TWILIO_SMS_FROM.
 *   4. For WhatsApp: enable the WhatsApp sender (sandbox or approved business
 *      number) -> set TWILIO_WHATSAPP_FROM (e.g. "whatsapp:+14155238886").
 *   5. Set TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN in .env.local.
 *
 * If Twilio isn't configured, these report unconfigured and the dashboard uses
 * the click-to-chat wa.me link instead (which opens on the owner's own device).
 */

export type SendResult = { ok: true; sid: string } | { ok: false; error: string };

const SID = () => process.env.TWILIO_ACCOUNT_SID || "";
const TOKEN = () => process.env.TWILIO_AUTH_TOKEN || "";
const SMS_FROM = () => process.env.TWILIO_SMS_FROM || "";
const WA_FROM = () => process.env.TWILIO_WHATSAPP_FROM || ""; // "whatsapp:+1..."

export function isSmsConfigured(): boolean {
  return Boolean(SID() && TOKEN() && SMS_FROM());
}
export function isWhatsappConfigured(): boolean {
  return Boolean(SID() && TOKEN() && WA_FROM());
}

// Normalise a phone number to E.164 (+<countrycode><number>).
// Indian 10-digit numbers get +91. Numbers already starting with + are kept.
export function toE164(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("+")) return "+" + trimmed.slice(1).replace(/[^\d]/g, "");
  let digits = trimmed.replace(/[^\d]/g, "").replace(/^0+/, "");
  if (digits.length === 10) digits = "91" + digits;
  return "+" + digits;
}

async function twilioSend(to: string, from: string, body: string): Promise<SendResult> {
  const sid = SID();
  const token = TOKEN();
  const url = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;
  const params = new URLSearchParams({ To: to, From: from, Body: body });

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${sid}:${token}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: data?.message || `Twilio error (${res.status}).` };
    }
    return { ok: true, sid: data.sid };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to send message." };
  }
}

// SMS: from business Twilio number -> to the user's number.
export async function sendSms(toPhone: string, body: string): Promise<SendResult> {
  if (!isSmsConfigured()) return { ok: false, error: "SMS is not configured (set Twilio env vars)." };
  return twilioSend(toE164(toPhone), SMS_FROM(), body);
}

// WhatsApp: from business WhatsApp sender -> to the user's number.
export async function sendWhatsapp(toPhone: string, body: string): Promise<SendResult> {
  if (!isWhatsappConfigured()) return { ok: false, error: "WhatsApp API is not configured (set Twilio env vars)." };
  return twilioSend(`whatsapp:${toE164(toPhone)}`, WA_FROM(), body);
}

export const BUSINESS_PHONE = SITE.phone;
