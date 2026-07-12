import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { sendReplyEmail, isEmailConfigured } from "@/lib/email";
import { sendSms, sendWhatsapp, isSmsConfigured, isWhatsappConfigured } from "@/lib/messaging";
import { listInquiries, saveReply } from "@/lib/inquiries";

const SUBJECT = "Re: Your inquiry to CBG Consultant";

// Tells the dashboard which server-side channels are ready.
export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    channels: {
      email: isEmailConfigured(),
      sms: isSmsConfigured(),
      whatsapp: isWhatsappConfigured(),
    },
  });
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const { id, reply, channel = "email" } = await req.json().catch(() => ({}));
  if (!id || !reply?.trim()) {
    return NextResponse.json({ ok: false, error: "Missing id or reply." }, { status: 400 });
  }

  const all = await listInquiries();
  const inquiry = all.find((i) => i.id === String(id));
  if (!inquiry) {
    return NextResponse.json({ ok: false, error: "Inquiry not found." }, { status: 404 });
  }

  // Route to the requested channel. In every case the SENDER is the business
  // identity (set inside email.ts / messaging.ts) and the RECIPIENT is the user.
  let result;
  if (channel === "sms") {
    result = await sendSms(inquiry.phone, String(reply));
  } else if (channel === "whatsapp") {
    result = await sendWhatsapp(inquiry.phone, String(reply));
  } else {
    const r = await sendReplyEmail({ to: inquiry.email, subject: SUBJECT, body: String(reply) });
    result = r.ok ? { ok: true as const, sid: r.id } : r;
  }

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 502 });
  }

  // Record the reply and mark responded (once, regardless of channel).
  await saveReply(String(id), String(reply));
  return NextResponse.json({ ok: true });
}
