import { NextRequest, NextResponse } from "next/server";
import {
  listInquiries,
  createInquiry,
  updateInquiryStatus,
  saveReply,
  deleteInquiry,
  type InquiryStatus,
} from "@/lib/inquiries";
import { isAuthenticated } from "@/lib/auth";

// Public: contact form submits here.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });

  const { name, company, phone, email, message } = body;
  if (!name?.trim() || !phone?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return NextResponse.json({ ok: false, error: "Invalid email." }, { status: 400 });
  }

  const inquiry = await createInquiry({
    name: String(name),
    company: String(company ?? ""),
    phone: String(phone),
    email: String(email),
    message: String(message),
  });
  return NextResponse.json({ ok: true, id: inquiry.id });
}

// Admin: list all inquiries.
export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  const inquiries = await listInquiries();
  return NextResponse.json({ ok: true, inquiries });
}

// Admin: update status.
export async function PATCH(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  const { id, status } = await req.json().catch(() => ({}));
  const valid: InquiryStatus[] = ["new", "read", "responded", "archived"];
  if (!id || !valid.includes(status)) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const ok = await updateInquiryStatus(String(id), status);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}

// Admin: save a reply to an inquiry.
export async function PUT(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  const { id, reply } = await req.json().catch(() => ({}));
  if (!id || !reply?.trim()) {
    return NextResponse.json({ ok: false, error: "Missing id or reply." }, { status: 400 });
  }
  const ok = await saveReply(String(id), String(reply));
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}

// Admin: delete.
export async function DELETE(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await req.json().catch(() => ({}));
  if (!id) return NextResponse.json({ ok: false, error: "Missing id." }, { status: 400 });
  const ok = await deleteInquiry(String(id));
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}
