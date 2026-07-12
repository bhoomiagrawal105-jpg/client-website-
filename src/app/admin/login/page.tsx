"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf, Lock, Loader2 } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Login failed.");
        setLoading(false);
      }
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-forest-950 px-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center justify-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-forest-600 text-white">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-xl text-white">CBG Consultant</span>
        </div>
        <div className="rounded-2xl bg-white p-8 shadow-xl">
          <h1 className="font-display text-2xl text-charcoal-900">Admin sign in</h1>
          <p className="mt-1 text-sm text-charcoal-700/60">Enter your password to access the inquiry dashboard.</p>

          <div className="mt-6">
            <label htmlFor="pw" className="mb-1.5 block text-sm font-medium text-charcoal-800">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-700/40" />
              <input
                id="pw"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                className="w-full rounded-xl border border-forest-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/20"
                placeholder="••••••••"
                autoFocus
              />
            </div>
            {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
          </div>

          <button
            onClick={submit}
            disabled={loading || !password}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-forest-700 py-3 text-sm font-semibold text-white transition hover:bg-forest-800 disabled:opacity-60"
          >
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Signing in...</> : "Sign in"}
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-forest-200/50">
          Set the password via the ADMIN_PASSWORD environment variable.
        </p>
      </div>
    </div>
  );
}
