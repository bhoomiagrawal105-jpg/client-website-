"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Primitives";

type Fields = { name: string; company: string; phone: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", company: "", phone: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const validate = (): boolean => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!values.phone.trim()) e.phone = "Please enter a phone number.";
    else if (!/^[\d+\-\s()]{7,15}$/.test(values.phone.trim())) e.phone = "Enter a valid phone number.";
    if (!values.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = "Enter a valid email address.";
    if (!values.message.trim()) e.message = "Please tell us about your project.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const update = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = async () => {
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
      setValues(empty);
    } catch {
      setStatus("idle");
      setErrors((e) => ({ ...e, message: "Something went wrong. Please try again or call us." }));
    }
  };

  const field =
    "w-full rounded-xl border border-forest-200 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-700/40 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/20 transition";

  return (
    <div className="rounded-3xl border border-forest-100 bg-white p-6 shadow-sm sm:p-8">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <CheckCircle2 className="h-14 w-14 text-forest-600" />
            <h3 className="mt-4 font-display text-2xl text-charcoal-900">Thank you — message received</h3>
            <p className="mt-2 max-w-sm text-charcoal-700/70">
              We have received your inquiry and will get back to you by email as soon as possible.
            </p>
            <Button className="mt-6" variant="outline" onClick={() => setStatus("idle")}>
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal-800">
                  Name <span className="text-forest-600">*</span>
                </label>
                <input id="name" className={field} value={values.name} onChange={update("name")} placeholder="Your full name" />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-charcoal-800">Company</label>
                <input id="company" className={field} value={values.company} onChange={update("company")} placeholder="Company name" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-charcoal-800">
                  Phone <span className="text-forest-600">*</span>
                </label>
                <input id="phone" className={field} value={values.phone} onChange={update("phone")} placeholder="+91 ..." inputMode="tel" />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal-800">
                  Email <span className="text-forest-600">*</span>
                </label>
                <input id="email" className={field} value={values.email} onChange={update("email")} placeholder="you@company.com" inputMode="email" />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal-800">
                Your inquiry or offer <span className="text-forest-600">*</span>
              </label>
              <textarea
                id="message"
                rows={5}
                className={`${field} resize-none`}
                value={values.message}
                onChange={update("message")}
                placeholder="Let us know which domains you are interested in and any offer you would like to make."
              />
              {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
            </div>

            <Button type="submit" onClick={submit} disabled={status === "sending"} className="w-full sm:w-auto">
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                </>
              ) : (
                "Send message"
              )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
