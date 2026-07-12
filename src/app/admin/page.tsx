import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin — Inquiries",
  robots: { index: false, follow: false },
};

// Admin data must never be statically cached.
export const dynamic = "force-dynamic";

export default function AdminPage() {
  return <AdminDashboard />;
}
