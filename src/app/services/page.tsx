import { Container, Section, Reveal, Button } from "@/components/ui/Primitives";
import { PageHero, CtaBand } from "@/components/sections/Blocks";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { services } from "@/lib/content";
import { ArrowRight, Check } from "lucide-react";

export const metadata = buildMetadata({
  title: "Services — CBG, Bio-CNG, Waste to Energy & Subsidy Consulting",
  description:
    "Compressed Bio Gas, Bio-CNG, waste-to-energy, organic waste, Napier grass, feasibility reports, subsidy, DPR, carbon credit, and technical consultancy across India.",
  path: "/services",
});

const highlights = [
  "Bankable feasibility & DPRs",
  "SATAT off-take structuring",
  "Every eligible subsidy unlocked",
  "Carbon credit monetisation",
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      {services.map((s) => (
        <JsonLd key={s.slug} data={serviceSchema(s.title, s.excerpt, `/services#${s.slug}`)} />
      ))}

      <PageHero
        eyebrow="Services"
        title="Full-lifecycle consulting for bioenergy projects"
        intro="Ten specialist services covering every stage of a Compressed Bio Gas or waste-to-energy project — feasibility, funding, engineering, and beyond."
      />

      <Section className="bg-white">
        <Container>
          <div className="mb-14 flex flex-wrap gap-3">
            {highlights.map((h) => (
              <span key={h} className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-2 text-sm font-medium text-forest-800">
                <Check className="h-4 w-4 text-forest-600" /> {h}
              </span>
            ))}
          </div>

          <div className="space-y-4">
            {services.map((s, i) => (
              <Reveal key={s.slug}>
                <div
                  id={s.slug}
                  className="scroll-mt-28 grid gap-6 rounded-3xl border border-forest-100 p-7 sm:grid-cols-[auto_1fr] sm:p-9 md:grid-cols-[auto_1fr_auto] md:items-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest-700 text-white">
                    <s.icon className="h-7 w-7" />
                  </span>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm text-forest-600">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-2xl text-charcoal-900">{s.title}</h2>
                    </div>
                    <p className="mt-3 max-w-2xl leading-relaxed text-charcoal-700/75">{s.body}</p>
                  </div>
                  <Button href="/contact" variant="outline" className="justify-self-start md:justify-self-end">
                    Enquire <ArrowRight className="h-4 w-4" />
                  </Button>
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
