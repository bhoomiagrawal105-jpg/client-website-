"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/content";

export function TestimonialSlider() {
  const [i, setI] = useState(0);
  const go = (dir: number) => setI((prev) => (prev + dir + testimonials.length) % testimonials.length);
  const t = testimonials[i];

  return (
    <div className="relative rounded-3xl bg-forest-900 p-8 text-white sm:p-12">
      <Quote className="h-10 w-10 text-lime-400" />
      <div className="mt-6 min-h-[160px] sm:min-h-[120px]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            <p className="font-display text-xl leading-relaxed sm:text-2xl">“{t.quote}”</p>
            <footer className="mt-6">
              <div className="font-semibold text-lime-400">{t.name}</div>
              <div className="text-sm text-forest-200">{t.role}</div>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center gap-3">
        <button
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="grid h-10 w-10 place-items-center rounded-full border border-forest-700 hover:border-lime-400 hover:text-lime-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="grid h-10 w-10 place-items-center rounded-full border border-forest-700 hover:border-lime-400 hover:text-lime-400 transition-colors"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
        <div className="ml-auto flex gap-1.5">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === i ? "w-6 bg-lime-400" : "w-1.5 bg-forest-700"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
