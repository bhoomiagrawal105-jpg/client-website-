import { Target, Eye, ShieldCheck, Users, TrendingUp, Handshake } from "lucide-react";
import { Container, Section, SectionHeading, Reveal } from "@/components/ui/Primitives";
import { PageHero, CtaBand } from "@/components/sections/Blocks";
import { Counter } from "@/components/ui/Counter";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { benefits } from "@/lib/content";

export const metadata = buildMetadata({
  title: "About Us — Compressed Bio Gas & Renewable Energy Consultants",
  description:
    "Learn about CBG Consultant: India's specialist advisory team for Compressed Bio Gas, Bio-CNG, and waste-to-energy projects, with 15+ years and 120+ projects behind us.",
  path: "/about",
});

const whyChoose = [
  { icon: ShieldCheck, title: "Bankable rigor", desc: "Our feasibility reports and DPRs are built to satisfy lenders, not just tick boxes. Verified feedstock, honest financials, clear risk." },
  { icon: TrendingUp, title: "End-to-end delivery", desc: "One team from first sample to commissioning and carbon credits — no handoffs, no gaps, no finger-pointing." },
  { icon: Users, title: "Deep sector network", desc: "Relationships across OMCs, technology vendors, lenders, and regulators that move projects forward faster." },
  { icon: Handshake, title: "Aligned incentives", desc: "We succeed when your plant runs profitably. Our advice is designed for long-term plant economics, not short-term fees." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="About us"
        title="The specialist team behind India's cleanest energy projects"
        intro="We are a focused consultancy that does one thing exceptionally well: turn organic waste and energy crops into bankable, running Compressed Bio Gas and waste-to-energy plants."
      />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHeading eyebrow="Who we are" title="Consultants who have been in the plant, not just the boardroom" />
              <div className="mt-6 space-y-4 text-charcoal-700/80 leading-relaxed">
                <p>
                  CBG Consultant was founded on a simple frustration: too many bioenergy projects in India stalled
                  between a good idea and a running plant. Feasibility studies were optimistic, subsidy paperwork was
                  mishandled, and feedstock assumptions collapsed on contact with reality.
                </p>
                <p>
                  We built a consultancy to close that gap — combining process engineering, project finance, and
                  regulatory know-how under one roof. Over 15 years we have advised on more than 120 projects, from
                  farm-scale digesters to 200+ TPD municipal plants.
                </p>
                <p>
                  Our work spans Compressed Bio Gas, Bio-CNG, waste to energy, organic waste management, and Napier
                  grass feedstock programmes — the full renewable bioenergy value chain.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-forest-50 p-7">
                  <Target className="h-9 w-9 text-forest-700" />
                  <h3 className="mt-4 font-display text-xl text-charcoal-900">Our Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-700/70">
                    To make bioenergy projects in India bankable, buildable, and profitable — accelerating the shift
                    from waste and stubble burning to clean, distributed energy.
                  </p>
                </div>
                <div className="rounded-2xl bg-charcoal-900 p-7 text-white">
                  <Eye className="h-9 w-9 text-lime-400" />
                  <h3 className="mt-4 font-display text-xl">Our Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-100/70">
                    A India where every tonne of organic waste is an energy asset, and where clean bio-methane is a
                    mainstream fuel powering homes, vehicles, and industry.
                  </p>
                </div>
                <div className="rounded-2xl bg-lime-500/15 p-7 sm:col-span-2">
                  <p className="font-display text-lg text-charcoal-900">
                    &ldquo;We measure success in commissioned plants and sanctioned loans — not slide decks.&rdquo;
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-forest-50/50">
        <Container>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {benefits.map((b) => (
              <Counter key={b.label} value={b.stat} label={b.label} />
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading eyebrow="Why choose us" title="What sets our advisory apart" align="center" />
          <div className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-2">
            {whyChoose.map((w, i) => (
              <Reveal key={w.title} delay={(i % 2) * 0.08}>
                <div className="flex gap-4 rounded-2xl border border-forest-100 p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-forest-50 text-forest-700">
                    <w.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-charcoal-900">{w.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal-700/70">{w.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
