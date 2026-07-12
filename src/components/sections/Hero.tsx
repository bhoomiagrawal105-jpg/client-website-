"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone, Leaf } from "lucide-react";
import { Container, Button } from "@/components/ui/Primitives";
import { benefits } from "@/lib/content";

const chips = ["Compressed Bio Gas", "Bio-CNG", "Waste to Energy", "Napier Grass", "Carbon Credits"];

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative overflow-hidden bg-forest-950 pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 eco-grid opacity-60" />
      <div className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full bg-forest-700/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-lime-500/10 blur-3xl" />

      <Container className="relative">
        <motion.div {...rise(0)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-forest-700 bg-forest-900/60 px-4 py-1.5 text-xs font-medium text-lime-400">
            <Leaf className="h-3.5 w-3.5" />
            SATAT · GOBARdhan · MNRE aligned advisory
          </span>
        </motion.div>

        <motion.h1
          {...rise(0.08)}
          className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl md:text-6xl lg:text-[4.25rem]"
        >
          Leading Consultants for Compressed Bio Gas & Waste to Energy Projects
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-6 max-w-2xl text-lg leading-relaxed text-forest-100/80">
          We turn agricultural residue, municipal waste, and energy crops into bankable CBG and Bio-CNG
          plants. From feasibility and subsidy to commissioning and carbon credits, we are the technical
          partner behind India&apos;s cleanest energy projects.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
          <Button href="/contact" variant="primary" className="bg-lime-500 text-charcoal-900 hover:bg-lime-400">
            Contact to Buy <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/contact" variant="outline" className="border-forest-700 text-white hover:bg-forest-900 hover:border-forest-600">
            <Phone className="h-4 w-4" /> Email to Buy
          </Button>
        </motion.div>

        <motion.div {...rise(0.32)} className="mt-10 flex flex-wrap gap-2">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-forest-800 bg-forest-900/50 px-3.5 py-1.5 text-xs text-forest-100/70">
              {c}
            </span>
          ))}
        </motion.div>

        <motion.div
          {...rise(0.4)}
          className="mt-16 grid grid-cols-2 gap-8 border-t border-forest-800 pt-10 sm:grid-cols-4"
        >
          {benefits.map((b) => (
            <div key={b.label}>
              <div className="font-display text-3xl font-medium text-lime-400 sm:text-4xl">{b.stat}</div>
              <p className="mt-1 text-sm text-forest-100/60">{b.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
