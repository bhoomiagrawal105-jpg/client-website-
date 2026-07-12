import { Container, Section, SectionHeading } from "@/components/ui/Primitives";
import { Hero } from "@/components/sections/Hero";
import {
  ServicesGrid,
  IndustriesGrid,
  ProcessTimeline,
  ProjectsPreview,
  BlogPreview,
  CtaBand,
} from "@/components/sections/Blocks";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/lib/content";
import { faqSchema } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Hero />
      <ServicesGrid compact />
      <IndustriesGrid />
      <ProcessTimeline />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeading
              eyebrow="Client voices"
              title="Trusted by developers, mills, and municipalities"
              intro="Our value shows up where it matters — sanctioned loans, commissioned plants, and revenue that lasts."
            />
            <TestimonialSlider />
          </div>
        </Container>
      </Section>

      <ProjectsPreview compact />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow="FAQ"
              title="Answers to the questions we hear most"
              intro="Still unsure about something? Reach out and we will walk you through it."
            />
            <FaqAccordion items={faqs} />
          </div>
        </Container>
      </Section>

      <BlogPreview />
      <CtaBand />
    </>
  );
}
