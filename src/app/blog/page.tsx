import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, Reveal } from "@/components/ui/Primitives";
import { PageHero, CtaBand } from "@/components/sections/Blocks";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { posts } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Blog — Bioenergy, CBG & Waste to Energy Insights",
  description:
    "Policy, feedstock, carbon, and engineering guidance for building Compressed Bio Gas, Bio-CNG, and waste-to-energy projects in India.",
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <PageHero
        eyebrow="Blog"
        title="Insights from the bioenergy frontline"
        intro="Practical, engineering-grounded writing on policy, feedstock, carbon, and technology for anyone building in India's CBG sector."
      />

      <Section className="bg-white">
        <Container>
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid gap-8 overflow-hidden rounded-3xl border border-forest-100 lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                <Image src={featured.img} alt={featured.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8">
                <div className="flex items-center gap-2 text-xs text-forest-600">
                  <span className="rounded-full bg-forest-50 px-2.5 py-1 font-semibold">{featured.category}</span>
                  <time>{new Date(featured.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time>
                </div>
                <h2 className="mt-4 font-display text-3xl leading-tight text-charcoal-900 group-hover:text-forest-700 transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-3 leading-relaxed text-charcoal-700/75">{featured.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-forest-600">
                  Read article <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <Link href={`/blog/${post.slug}`} className="group block overflow-hidden rounded-2xl border border-forest-100">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={post.img} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-forest-600">
                      <span className="font-semibold">{post.category}</span>
                      <span className="text-charcoal-700/40">·</span>
                      <time>{new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
                    </div>
                    <h3 className="mt-2 font-display text-lg leading-snug text-charcoal-900 group-hover:text-forest-700 transition-colors">{post.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-700/70 line-clamp-3">{post.excerpt}</p>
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
