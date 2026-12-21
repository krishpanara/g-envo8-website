import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion/reveal"
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections/primitives"
import { WorkGrid } from "@/components/sections/work-grid"
import { workCategories, workItems } from "@/lib/data/work"
import { products } from "@/lib/data/products"
import { ctas } from "@/lib/site"

export const metadata: Metadata = {
  title: "Our Work — Projects, Case Studies & Solution Demonstrations",
  description:
    "How G-enov8 turns technology opportunities into business outcomes across enterprise transformation, software development, digital payments, integrations and SME acceleration.",
  alternates: { canonical: "/our-work" },
}

export default function OurWorkPage() {
  const productNames = Object.fromEntries(products.map((p) => [p.slug, p.name]))
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Work" }]}
        eyebrow="Our Work"
        title={<>Turning Technology Opportunities Into <span className="text-gradient-brand">Business Outcomes.</span></>}
        description="Explore how we approach enterprise transformation, technology implementation, software development, digital payments, integrations and SME acceleration."
        actions={<Button asChild variant="brand" size="xl"><Link href={ctas.proposal.href}>{ctas.proposal.label} <ArrowRight /></Link></Button>}
      />

      <Section>
        <SectionHeading
          eyebrow="Portfolio"
          title="Business challenge → Solution → Implementation → Results."
          description="Every engagement follows a clear, outcome-driven structure."
        />
        <Reveal className="mb-10 flex gap-3 rounded-2xl border border-brand/20 bg-brand-50 p-5 text-sm leading-relaxed text-navy">
          <Info className="mt-0.5 size-5 shrink-0 text-brand" />
          <p>
            <strong>About these examples:</strong> The projects below are clearly labeled <em>solution demonstrations</em> showing how G-enov8 approaches each
            type of engagement. Client names, testimonials and measured results are published only with client approval; results shown are expected outcomes,
            not reported metrics.
          </p>
        </Reveal>
        <WorkGrid items={workItems} categories={workCategories} productNames={productNames} />
      </Section>

      <CtaBanner
        title="Have a project in mind?"
        description="Tell us about your challenge — we will propose the right combination of advisory, technology and delivery."
        actions={[
          { label: "Request a Proposal", href: ctas.proposal.href, variant: "brand" },
          { label: "Book a Consultation", href: ctas.consultation.href },
        ]}
      />
    </>
  )
}
