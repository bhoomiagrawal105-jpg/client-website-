"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Split a stat like "₹52 Cr", "120+", "15+" into { prefix, target, suffix }.
function parseStat(value: string) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/);
  if (!m) return null;
  return { prefix: m[1], target: parseInt(m[2].replace(/,/g, ""), 10), suffix: m[3] };
}

export function Counter({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const hasRun = useRef(false);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseStat(value);
    if (reduce || !inView || !parsed || hasRun.current) {
      setDisplay(value);
      return;
    }
    hasRun.current = true;

    const { prefix, target, suffix } = parsed;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(target * eased);
      setDisplay(`${prefix}${current.toLocaleString("en-IN")}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value]);

  return (
    <div ref={ref}>
      <div className="font-display text-4xl font-medium tabular-nums text-forest-700 sm:text-5xl">
        {display}
      </div>
      <p className="mt-2 text-sm text-charcoal-700/70">{label}</p>
    </div>
  );
}
