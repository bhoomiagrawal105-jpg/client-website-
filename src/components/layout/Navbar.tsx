"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, Leaf } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { services } from "@/lib/content";
import { Button } from "@/components/ui/Primitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-container items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="CBG Consultant home">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-forest-700 text-white">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-medium text-charcoal-900">
            CBG<span className="text-forest-600"> Consultant</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) =>
            item.label === "Services" ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith("/services") ? "text-forest-700" : "text-charcoal-800 hover:text-forest-700"
                  }`}
                >
                  {item.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`} />
                </Link>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3"
                    >
                      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-forest-100 bg-white p-3 shadow-xl">
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services#${s.slug}`}
                            className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-forest-50"
                          >
                            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-forest-100 text-forest-700 group-hover:bg-forest-700 group-hover:text-white transition-colors">
                              <s.icon className="h-4 w-4" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-charcoal-900">{s.title}</span>
                              <span className="mt-0.5 block text-xs leading-snug text-charcoal-700/70 line-clamp-2">
                                {s.excerpt}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  pathname === item.href ? "text-forest-700" : "text-charcoal-800 hover:text-forest-700"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:block">
          <Button href="/contact" variant="primary">
            Contact to Buy
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg text-charcoal-900 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-forest-100 bg-white lg:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-charcoal-800 hover:bg-forest-50"
                >
                  {item.label}
                </Link>
              ))}
              <Button href="/contact" variant="primary" className="mt-3 w-full">
                Contact to Buy
              </Button>
              <p className="pt-3 text-center text-sm text-charcoal-700/70">{SITE.phone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
