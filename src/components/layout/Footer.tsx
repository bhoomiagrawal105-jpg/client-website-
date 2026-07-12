import Link from "next/link";
import { Leaf, Mail, Linkedin, Twitter, Youtube } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { services } from "@/lib/content";
import { Container } from "@/components/ui/Primitives";

export function Footer() {
  return (
    <footer className="bg-charcoal-900 text-forest-100">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-forest-600 text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-display text-lg text-white">CBG Consultant</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-forest-200/70">
              India&apos;s specialist consultants for Compressed Bio Gas, Bio-CNG, and waste-to-energy
              projects — from feasibility to commissioning to carbon credits.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={SITE.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full border border-forest-800 hover:border-lime-400 hover:text-lime-400 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href={SITE.social.twitter} aria-label="Twitter" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full border border-forest-800 hover:border-lime-400 hover:text-lime-400 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href={SITE.social.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full border border-forest-800 hover:border-lime-400 hover:text-lime-400 transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-forest-200/70 hover:text-lime-400 transition-colors">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="text-forest-200/70 hover:text-lime-400 transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-lime-400" />
                <a href={`mailto:${SITE.email}`} className="text-forest-200/70 hover:text-lime-400">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-forest-800 pt-8 text-xs text-forest-200/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Compressed Bio Gas · Bio-CNG · Waste to Energy · Napier Grass · Renewable Energy Consulting</p>
        </div>
      </Container>
    </footer>
  );
}
