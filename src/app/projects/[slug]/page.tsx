import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Calendar, Building2 } from "lucide-react";
import { Container, Section, Button } from "@/components/ui/Primitives";
import { CtaBand } from "@/components/sections/Blocks";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} — ${project.tag} Project`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: project.img,
  });
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />

      <header className="relative overflow-hidden bg-forest-950 pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
        <div className="absolute inset-0 eco-grid opacity-50" />
        <Container className="relative">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-forest-200 hover:text-lime-400 transition-colors">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <span className="mt-6 inline-block rounded-full bg-lime-500 px-3 py-1 text-xs font-semibold text-charcoal-900">
            {project.tag}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight text-balance sm:text-5xl">
            {project.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-forest-100/80">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-lime-400" /> {project.location}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4 text-lime-400" /> {project.year}</span>
            <span className="inline-flex items-center gap-1.5"><Building2 className="h-4 w-4 text-lime-400" /> {project.client}</span>
          </div>
        </Container>
      </header>

      <Container className="relative -mt-8 sm:-mt-12">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl sm:aspect-[21/9]">
          <Image src={project.img} alt={project.title} fill priority sizes="(max-width: 1240px) 100vw, 1240px" className="object-cover" />
        </div>
      </Container>

      {/* Stats */}
      <Section className="bg-white !pb-0">
        <Container>
          <div className="grid grid-cols-2 gap-6 rounded-3xl border border-forest-100 p-8 sm:grid-cols-4">
            {project.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl text-forest-700 sm:text-3xl">{s.value}</div>
                <p className="mt-1 text-sm text-charcoal-700/70">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Narrative */}
      <Section className="bg-white">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            <div>
              <h2 className="font-display text-2xl text-charcoal-900">The challenge</h2>
              <p className="mt-4 leading-relaxed text-charcoal-700/85">{project.challenge}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-charcoal-900">Our approach</h2>
              <p className="mt-4 leading-relaxed text-charcoal-700/85">{project.approach}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-charcoal-900">The outcome</h2>
              <p className="mt-4 leading-relaxed text-charcoal-700/85">{project.outcome}</p>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div>
                <h2 className="font-display text-2xl text-charcoal-900">Gallery</h2>
                <p className="mt-2 text-sm text-charcoal-700/50">Replace these with real site photos in <code className="rounded bg-forest-50 px-1.5 py-0.5 text-xs">/src/lib/content.ts</code>.</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((g, i) => (
                    <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={g} alt={`${project.title} photo ${i + 1}`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </Section>

      {/* Other projects */}
      <Section className="bg-charcoal-900 text-white">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-2xl sm:text-3xl">More of our work</h2>
            <Button href="/projects" variant="outline" className="border-forest-700 text-white hover:bg-forest-900">
              View all <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="group block overflow-hidden rounded-2xl bg-charcoal-800">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.img} alt={p.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-lime-500 px-3 py-1 text-xs font-semibold text-charcoal-900">{p.tag}</span>
                </div>
                <div className="p-6">
                  <p className="text-xs text-forest-200/60">{p.location}</p>
                  <h3 className="mt-1 font-display text-lg">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
