import { Container, Section, SectionHeading, Reveal } from "@/components/ui/Primitives";
import { PageHero, CtaBand } from "@/components/sections/Blocks";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { industries } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Industries — Bioenergy Solutions by Sector",
  description:
    "Bioenergy and waste-to-energy consulting tailored to agriculture, municipal waste, industrial waste, food processing, sugar mills, dairy farms, hotels, and municipal corporations.",
  path: "/industries",
});

const detail: Record<string, string> = {
  Agriculture:
    "Crop residue and press mud are abundant but seasonal. We design CBG plants that convert paddy straw, husk, and farm waste into revenue while ending stubble burning, backed by contract-farming feedstock security.",
  "Municipal Waste":
    "Urban local bodies face mounting segregated wet waste. We deliver bankable DPRs, PPP structures, and CPCB-compliant plant designs that turn city organic waste into gas and compost at scale.",
  "Industrial Waste":
    "Process effluent and organic sludge become compliance headaches — or energy assets. We advise on anaerobic digestion systems that cut disposal costs and generate captive energy.",
  "Food Processing":
    "High-strength organic waste from processing lines is ideal biogas feedstock. We help plants install on-site digesters that offset energy bills and simplify effluent management.",
  "Sugar Mills":
    "Press mud and spent wash are perfect for integrated biogas. We structure systems that monetise by-products and return digestate as bio-fertiliser.",
  "Dairy Farms":
    "Under GOBARdhan, cattle dung becomes Bio-CNG and enriched manure. We design cluster models that pool feedstock across farms for viable plant scale.",
  "Hotels & Resorts":
    "Decentralised digesters cut waste-handling costs and carbon footprint while producing cooking gas on-site — a strong sustainability and savings story.",
  "Municipal Corporations":
    "Large civic energy projects need bankable structuring. We prepare DPRs, manage subsidy applications, and structure PPPs that survive lender scrutiny.",
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
      <PageHero
        eyebrow="Industries"
        title="Bioenergy solutions tuned to your sector"
        intro="Feedstock, regulation, and economics differ across industries. Our advisory is tailored to the realities of each."
      />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={(i % 2) * 0.08}>
                <div className="flex h-full gap-5 rounded-3xl border border-forest-100 p-7 transition-colors hover:border-forest-200 hover:bg-forest-50/40">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest-50 text-forest-700">
                    <ind.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl text-charcoal-900">{ind.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-700/75">
                      {detail[ind.title] ?? ind.desc}
                    </p>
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
