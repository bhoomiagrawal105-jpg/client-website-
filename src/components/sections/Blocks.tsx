import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, Section, SectionHeading, Reveal, Button } from "@/components/ui/Primitives";
import { services, industries, processSteps, projects, posts } from "@/lib/content";

/* ---------- Page hero (interior pages) ---------- */
export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-950 pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
      <div className="absolute inset-0 eco-grid opacity-50" />
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-forest-700/30 blur-3xl" />
      <Container className="relative">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-lime-400">
          <span className="h-px w-6 bg-lime-500" />
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight text-balance sm:text-5xl md:text-[3.5rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-forest-100/80">{intro}</p>
      </Container>
    </section>
  );
}

/* ---------- Services grid ---------- */
export function ServicesGrid({ compact = false }: { compact?: boolean }) {
  const list = compact ? services.slice(0, 6) : services;
  return (
    <Section className="bg-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What we do"
            title="Full-lifecycle bioenergy consultancy"
            intro="From the first feedstock sample to a commissioned, subsidy-backed, carbon-earning plant — one specialist team across every stage."
          />
          {compact && (
            <Button href="/services" variant="outline">
              All services <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link
                href={`/services#${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-forest-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-forest-200 hover:shadow-lg"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-50 text-forest-700 transition-colors group-hover:bg-forest-700 group-hover:text-white">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl text-charcoal-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-700/70">{s.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-forest-600">
                  Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Industries ---------- */
export function IndustriesGrid() {
  return (
    <Section className="bg-forest-50/50">
      <Container>
        <SectionHeading
          eyebrow="Industries we serve"
          title="Every organic waste stream is an energy opportunity"
          intro="We tailor bioenergy solutions to the realities of each sector's feedstock, regulation, and economics."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={(i % 4) * 0.06}>
              <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-forest-100">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-lime-500/15 text-forest-700">
                  <ind.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg text-charcoal-900">{ind.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-700/70">{ind.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Process timeline ---------- */
export function ProcessTimeline() {
  return (
    <Section className="bg-white">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title="A disciplined path from biomass to bankable plant"
          intro="No two projects are identical, but every one moves through the same rigorous five stages."
        />
        <div className="mt-14">
          <div className="relative border-l border-forest-100 pl-8 sm:pl-10">
            {processSteps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.05}>
                <div className="relative pb-10 last:pb-0">
                  <span className="absolute -left-[41px] grid h-8 w-8 place-items-center rounded-full bg-forest-700 font-display text-xs font-medium text-white sm:-left-[49px] sm:h-10 sm:w-10 sm:text-sm">
                    {step.n}
                  </span>
                  <h3 className="font-display text-xl text-charcoal-900">{step.title}</h3>
                  <p className="mt-2 max-w-xl text-charcoal-700/70">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Projects preview ---------- */
export function ProjectsPreview({ compact = false }: { compact?: boolean }) {
  const list = compact ? projects.slice(0, 3) : projects;
  return (
    <Section className="bg-charcoal-900 text-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-lime-400">
              <span className="h-px w-6 bg-lime-500" /> Latest projects
            </span>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-[2.75rem] text-balance">
              Plants advised, built, and running across India
            </h2>
          </div>
          {compact && (
            <Button href="/projects" variant="outline" className="border-forest-700 text-white hover:bg-forest-900">
              View all projects <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <Link href={`/projects/${p.slug}`} className="group block overflow-hidden rounded-2xl bg-charcoal-800">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-lime-500 px-3 py-1 text-xs font-semibold text-charcoal-900">
                    {p.tag}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs text-forest-200/60">{p.location}</p>
                  <h3 className="mt-1 font-display text-xl">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-100/60">{p.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Blog preview ---------- */
export function BlogPreview() {
  return (
    <Section className="bg-forest-50/50">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Insights"
            title="From the CBG Consultant desk"
            intro="Policy, feedstock, and engineering guidance for anyone building in India's bioenergy sector."
          />
          <Button href="/blog" variant="outline">
            Read the blog <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link href={`/blog/${post.slug}`} className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest-100">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-forest-600">
                    <span className="font-semibold">{post.category}</span>
                    <span className="text-charcoal-700/40">·</span>
                    <time>{new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
                  </div>
                  <h3 className="mt-2 font-display text-lg leading-snug text-charcoal-900 group-hover:text-forest-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-700/70 line-clamp-2">{post.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- CTA band ---------- */
export function CtaBand() {
  return (
    <Section className="bg-white">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-forest-900 px-8 py-14 text-center text-white sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0 eco-grid opacity-40" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lime-500/15 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl leading-tight sm:text-4xl md:text-[2.75rem] text-balance">
              Ready to turn your waste into a bankable energy project?
            </h2>
            <p className="mt-4 text-lg text-forest-100/80">
              Book a consultation and get a clear-eyed read on feasibility, subsidy, and returns — from a team that has done it 120+ times.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/contact" className="bg-lime-500 text-charcoal-900 hover:bg-lime-400">
                Contact to Buy <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/projects" variant="outline" className="border-forest-700 text-white hover:bg-forest-800">
                See our work
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
