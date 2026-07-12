"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SITE } from "@/lib/site";
import {
  Leaf, LogOut, Mail, Phone, Building2, Search, Trash2,
  Inbox, CheckCheck, Eye, Archive, RefreshCw, Loader2,
} from "lucide-react";

type Status = "new" | "read" | "responded" | "archived";
type Inquiry = {
  id: string; name: string; company: string; phone: string;
  email: string; message: string; status: Status; createdAt: string;
  reply?: string; repliedAt?: string;
};

const STATUS_META: Record<Status, { label: string; cls: string }> = {
  new: { label: "New", cls: "bg-lime-500/20 text-forest-800" },
  read: { label: "Read", cls: "bg-blue-100 text-blue-700" },
  responded: { label: "Responded", cls: "bg-forest-100 text-forest-700" },
  archived: { label: "Archived", cls: "bg-charcoal-700/10 text-charcoal-700" },
};

const FILTERS: (Status | "all")[] = ["all", "new", "read", "responded", "archived"];

export function AdminDashboard() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Status | "all">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");
  const [savingReply, setSavingReply] = useState(false);
  const [toast, setToast] = useState<{ kind: "ok" | "err"; msg: string } | null>(null);

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/inquiries", { cache: "no-store" });
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    const data = await res.json();
    setInquiries(data.inquiries || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-dismiss toast.
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const counts = useMemo(() => {
    const c = { total: inquiries.length, new: 0, responded: 0, archived: 0 };
    inquiries.forEach((i) => {
      if (i.status === "new") c.new++;
      if (i.status === "responded") c.responded++;
      if (i.status === "archived") c.archived++;
    });
    return c;
  }, [inquiries]);

  const filtered = useMemo(() => {
    return inquiries.filter((i) => {
      if (filter !== "all" && i.status !== filter) return false;
      if (query) {
        const q = query.toLowerCase();
        return [i.name, i.company, i.email, i.phone, i.message].some((f) => f.toLowerCase().includes(q));
      }
      return true;
    });
  }, [inquiries, filter, query]);

  const setStatus = async (id: string, status: Status) => {
    setBusy(id);
    await fetch("/api/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    setSelected((s) => (s && s.id === id ? { ...s, status } : s));
    setBusy(null);
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this inquiry permanently?")) return;
    setBusy(id);
    await fetch("/api/inquiries", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    setSelected((s) => (s && s.id === id ? null : s));
    setBusy(null);
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const openInquiry = (inq: Inquiry) => {
    setSelected(inq);
    setReplyDraft(inq.reply ?? "");
    if (inq.status === "new") setStatus(inq.id, "read");
  };

  const submitReply = async () => {
    if (!selected || !replyDraft.trim()) return;
    setSavingReply(true);
    await fetch("/api/inquiries", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: selected.id, reply: replyDraft }),
    });
    const repliedAt = new Date().toISOString();
    setInquiries((prev) =>
      prev.map((i) => (i.id === selected.id ? { ...i, reply: replyDraft, repliedAt, status: "responded" } : i))
    );
    setSelected((s) => (s ? { ...s, reply: replyDraft, repliedAt, status: "responded" } : s));
    setSavingReply(false);
  };

  // Open the owner's email (Gmail) addressed to the buyer, with the answer.
  // Signing into Gmail as the business address makes replies come from it.
  const handleEmail = () => {
    if (!selected) return;
    const body = replyDraft.trim() || selected.reply || "";
    // Open synchronously (within the click) so the browser doesn't block it.
    window.open(emailLink(selected, body), "_blank", "noopener,noreferrer");
    if (replyDraft.trim()) submitReply(); // record the answer as a note
  };

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

  const SUBJECT = "Re: Your inquiry about the domains";

  // Gmail compose link addressed to the buyer.
  const emailLink = (inq: Inquiry, body: string) =>
    `https://mail.google.com/mail/?view=cm&fs=1&authuser=${encodeURIComponent(SITE.email)}` +
    `&to=${encodeURIComponent(inq.email)}` +
    `&su=${encodeURIComponent(SUBJECT)}` +
    `&body=${encodeURIComponent(body || "")}`;

  return (
    <div className="min-h-screen bg-forest-50/40">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-forest-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest-700 text-white">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="font-display text-lg text-charcoal-900">CBG Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={load} className="grid h-9 w-9 place-items-center rounded-lg text-charcoal-700 hover:bg-forest-50" aria-label="Refresh">
              <RefreshCw className="h-4 w-4" />
            </button>
            <button onClick={logout} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-charcoal-700 hover:bg-forest-50">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        <h1 className="font-display text-2xl text-charcoal-900">Inquiries</h1>
        <p className="mt-1 text-sm text-charcoal-700/60">Every message from the contact form lands here.</p>

        {/* Stat cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Total", value: counts.total, icon: Inbox },
            { label: "New", value: counts.new, icon: Eye },
            { label: "Responded", value: counts.responded, icon: CheckCheck },
            { label: "Archived", value: counts.archived, icon: Archive },
          ].map((c) => (
            <div key={c.label} className="rounded-2xl border border-forest-100 bg-white p-5">
              <c.icon className="h-5 w-5 text-forest-600" />
              <div className="mt-3 font-display text-3xl text-charcoal-900">{c.value}</div>
              <p className="text-sm text-charcoal-700/60">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium capitalize transition ${
                  filter === f ? "bg-forest-700 text-white" : "bg-white text-charcoal-700 ring-1 ring-forest-100 hover:bg-forest-50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-700/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search inquiries..."
              className="w-full rounded-full border border-forest-200 bg-white py-2 pl-9 pr-4 text-sm focus:border-forest-600 focus:outline-none sm:w-64"
            />
          </div>
        </div>

        {/* List */}
        <div className="mt-5 space-y-3">
          {loading ? (
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-forest-100 bg-white py-16 text-charcoal-700/60">
              <Loader2 className="h-5 w-5 animate-spin" /> Loading inquiries...
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-forest-200 bg-white py-16 text-center">
              <Inbox className="mx-auto h-8 w-8 text-forest-300" />
              <p className="mt-3 font-medium text-charcoal-900">No inquiries here yet</p>
              <p className="mt-1 text-sm text-charcoal-700/60">
                {inquiries.length === 0 ? "Submissions from the contact form will appear here." : "Try a different filter or search."}
              </p>
            </div>
          ) : (
            filtered.map((inq) => (
              <button
                key={inq.id}
                onClick={() => openInquiry(inq)}
                className="flex w-full items-start gap-4 rounded-2xl border border-forest-100 bg-white p-5 text-left transition hover:border-forest-200 hover:shadow-sm"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest-100 font-display text-sm text-forest-700">
                  {inq.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-charcoal-900">{inq.name}</span>
                    {inq.company && <span className="text-sm text-charcoal-700/60">· {inq.company}</span>}
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_META[inq.status].cls}`}>
                      {STATUS_META[inq.status].label}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-sm text-charcoal-700/70">{inq.message}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="text-xs text-charcoal-700/40">{fmtDate(inq.createdAt)}</p>
                    {inq.reply && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-forest-600">
                        <CheckCheck className="h-3.5 w-3.5" /> Answered
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </main>

      {/* Detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-30 flex justify-end">
          <div className="absolute inset-0 bg-charcoal-900/40" onClick={() => setSelected(null)} />
          <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-forest-100 p-5">
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_META[selected.status].cls}`}>
                {STATUS_META[selected.status].label}
              </span>
              <button onClick={() => setSelected(null)} className="text-sm text-charcoal-700/60 hover:text-charcoal-900">Close</button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <h2 className="font-display text-2xl text-charcoal-900">{selected.name}</h2>
              <p className="text-xs text-charcoal-700/50">{fmtDate(selected.createdAt)}</p>

              <div className="mt-5 space-y-3 text-sm">
                {selected.company && (
                  <div className="flex items-center gap-3">
                    <Building2 className="h-4 w-4 text-forest-600" /> <span>{selected.company}</span>
                  </div>
                )}
                <a href={`mailto:${selected.email}`} className="flex items-center gap-3 text-forest-700 hover:underline">
                  <Mail className="h-4 w-4 text-forest-600" /> {selected.email}
                </a>
                <a href={`tel:${selected.phone}`} className="flex items-center gap-3 text-forest-700 hover:underline">
                  <Phone className="h-4 w-4 text-forest-600" /> {selected.phone}
                </a>
              </div>

              <div className="mt-5 rounded-xl bg-forest-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest-600">Message</p>
                <p className="mt-2 whitespace-pre-wrap leading-relaxed text-charcoal-800">{selected.message}</p>
              </div>

              <div className="mt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-charcoal-700/50">Set status</p>
                <div className="flex flex-wrap gap-2">
                  {(["new", "read", "responded", "archived"] as Status[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatus(selected.id, s)}
                      disabled={busy === selected.id}
                      className={`rounded-full px-3 py-1.5 text-sm font-medium capitalize transition ${
                        selected.status === s ? "bg-forest-700 text-white" : "bg-forest-50 text-charcoal-700 hover:bg-forest-100"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reply composer */}
              <div className="mt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-charcoal-700/50">
                  Your answer
                </p>

                {/* Who this goes from / to */}
                <div className="mb-3 rounded-xl bg-forest-50 p-3 text-xs text-charcoal-700/80">
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-forest-600" />
                    <span>Reply from <strong>{SITE.email}</strong> → {selected.email}</span>
                  </div>
                </div>

                {selected.reply && selected.repliedAt && (
                  <div className="mb-3 rounded-xl border border-forest-100 bg-white p-3">
                    <p className="text-[11px] font-medium text-forest-600">
                      Replied {fmtDate(selected.repliedAt)}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-charcoal-800">
                      {selected.reply}
                    </p>
                  </div>
                )}
                <textarea
                  value={replyDraft}
                  onChange={(e) => setReplyDraft(e.target.value)}
                  rows={4}
                  placeholder="Write your response to this inquiry..."
                  className="w-full resize-none rounded-xl border border-forest-200 bg-white p-3 text-sm text-charcoal-900 placeholder:text-charcoal-700/40 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/20"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={submitReply}
                    disabled={savingReply || !replyDraft.trim()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-4 py-2 text-sm font-semibold text-forest-800 hover:bg-forest-100 disabled:opacity-60"
                  >
                    {savingReply ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : <>{selected.reply ? "Update note" : "Save note"}</>}
                  </button>

                  {/* Reply by email — opens Gmail addressed to the buyer with your answer */}
                  <button
                    onClick={handleEmail}
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-800"
                  >
                    <Mail className="h-4 w-4" /> Reply by email
                  </button>
                </div>

                <p className="mt-2 text-[11px] leading-relaxed text-charcoal-700/50">
                  &ldquo;Reply by email&rdquo; opens your email addressed to <strong>{selected.email}</strong> with your answer.
                  Sign in as {SITE.email} so replies come from the business inbox. &ldquo;Save note&rdquo; keeps a copy here.
                </p>
              </div>
            </div>

            <div className="border-t border-forest-100 p-5">
              <button
                onClick={() => remove(selected.id)}
                disabled={busy === selected.id}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-red-600 ring-1 ring-red-200 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" /> Delete inquiry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
          <div
            className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white shadow-lg ${
              toast.kind === "ok" ? "bg-forest-700" : "bg-red-600"
            }`}
          >
            {toast.kind === "ok" ? <CheckCheck className="h-4 w-4" /> : <span className="font-bold">!</span>}
            {toast.msg}
          </div>
        </div>
      )}
    </div>
  );
}
