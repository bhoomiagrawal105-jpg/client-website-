import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { Container, Section, Reveal } from "@/components/ui/Primitives";
import { PageHero, CtaBand } from "@/components/sections/Blocks";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { projects } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Projects — CBG, Bio-CNG & Waste to Energy Plants Across India",
  description:
    "A selection of Compressed Bio Gas, Bio-CNG, waste-to-energy, and Napier grass feedstock projects advised and delivered by CBG Consultant across India.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }])} />
      <PageHero
        eyebrow="Projects"
        title="Plants advised, built, and running"
        intro="A cross-section of our work across feedstocks, geographies, and scales. Click any project to read the full story."
      />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.08}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-forest-100 transition-all duration-300 hover:-translate-y-1 hover:border-forest-200 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={p.img}
                      alt={p.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-forest-700 px-3 py-1 text-xs font-semibold text-white">
                      {p.tag}
                    </span>
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-1.5 text-sm text-forest-600">
                      <MapPin className="h-4 w-4" /> {p.location} · {p.year}
                    </div>
                    <h2 className="mt-2 font-display text-2xl text-charcoal-900">{p.title}</h2>
                    <p className="mt-2 leading-relaxed text-charcoal-700/75">{p.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest-600">
                      Read case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
