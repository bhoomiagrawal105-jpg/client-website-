import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Calendar } from "lucide-react";
import { Container, Section, Button } from "@/components/ui/Primitives";
import { CtaBand } from "@/components/sections/Blocks";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { posts } from "@/lib/content";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.img,
  });
}

function articleSchema(post: (typeof posts)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.img,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.domain}/images/logo.png` },
    },
    mainEntityOfPage: `${SITE.domain}/blog/${post.slug}`,
  };
}

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const dateStr = new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <article>
        {/* Header */}
        <header className="relative overflow-hidden bg-forest-950 pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
          <div className="absolute inset-0 eco-grid opacity-50" />
          <Container className="relative">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-forest-200 hover:text-lime-400 transition-colors">
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
            <div className="mt-6 flex items-center gap-3 text-sm text-lime-400">
              <span className="rounded-full bg-forest-900/60 px-3 py-1 font-semibold">{post.category}</span>
              <span className="inline-flex items-center gap-1.5 text-forest-200/70">
                <Calendar className="h-3.5 w-3.5" /> {dateStr}
              </span>
              <span className="inline-flex items-center gap-1.5 text-forest-200/70">
                <Clock className="h-3.5 w-3.5" /> {post.readTime}
              </span>
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight text-balance sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-forest-100/80">{post.excerpt}</p>
          </Container>
        </header>

        {/* Cover image */}
        <Container className="relative -mt-8 sm:-mt-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl sm:aspect-[21/9]">
            <Image src={post.img} alt={post.title} fill priority sizes="(max-width: 1240px) 100vw, 1240px" className="object-cover" />
          </div>
        </Container>

        {/* Body */}
        <Section className="bg-white">
          <Container>
            <div className="mx-auto max-w-3xl">
              <p className="font-display text-xl leading-relaxed text-charcoal-800">{post.intro}</p>

              {post.sections.map((sec) => (
                <div key={sec.heading} className="mt-10">
                  <h2 className="font-display text-2xl text-charcoal-900">{sec.heading}</h2>
                  {sec.body.map((para, i) => (
                    <p key={i} className="mt-4 leading-relaxed text-charcoal-700/85">
                      {para}
                    </p>
                  ))}
                </div>
              ))}

              <div className="mt-12 rounded-2xl border-l-4 border-lime-500 bg-forest-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest-600">Key takeaway</p>
                <p className="mt-2 font-display text-lg leading-relaxed text-charcoal-900">{post.takeaway}</p>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-charcoal-900 p-6 text-white sm:p-8">
                <div>
                  <p className="font-display text-xl">Planning a project like this?</p>
                  <p className="mt-1 text-sm text-forest-100/70">Talk to our consultants about your feedstock and goals.</p>
                </div>
                <Button href="/contact" className="bg-lime-500 text-charcoal-900 hover:bg-lime-400">
                  Contact to Buy <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        {/* Related */}
        <Section className="bg-forest-50/50">
          <Container>
            <h2 className="font-display text-2xl text-charcoal-900 sm:text-3xl">Keep reading</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest-100">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={r.img} alt={r.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-forest-600">{r.category}</span>
                    <h3 className="mt-2 font-display text-lg leading-snug text-charcoal-900 group-hover:text-forest-700 transition-colors">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      </article>

      <CtaBand />
    </>
  );
}
