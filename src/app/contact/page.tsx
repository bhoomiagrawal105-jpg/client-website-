import { Mail } from "lucide-react";
import { Container, Section } from "@/components/ui/Primitives";
import { PageHero } from "@/components/sections/Blocks";
import { ContactForm } from "@/components/sections/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact to Buy — Green Energy Domains",
  description:
    "Contact us to buy this portfolio of compressed bio gas, bio-CNG, and waste-to-energy domain names.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHero
        eyebrow="Contact to Buy"
        title="Interested in acquiring these domains?"
        intro="Send us your inquiry and we will get back to you. All questions and offers are handled directly over email."
      />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
              ].map((c) => (
                <div key={c.label} className="flex gap-4 rounded-2xl border border-forest-100 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-forest-50 text-forest-700">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-700/50">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="mt-0.5 block text-charcoal-900 hover:text-forest-700">
                        {c.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-charcoal-900">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="rounded-2xl bg-forest-50 p-5 text-sm leading-relaxed text-charcoal-700/80">
                Fill in the form and your inquiry reaches us directly. Prefer email? Write to{" "}
                <a href={`mailto:${SITE.email}`} className="font-semibold text-forest-700 hover:underline">
                  {SITE.email}
                </a>{" "}
                and we will respond as soon as possible.
              </div>
            </div>

            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
