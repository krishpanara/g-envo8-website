import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BadgeCheck, FlaskConical, Info, Sparkles } from "lucide-react"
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
    "How G-enov8 turns technology opportunities into business outcomes: Enterprise AI demonstrations (customer service, document processing, reporting, predictive analytics, knowledge assistants), transformation, software, payments and SME acceleration.",
  alternates: { canonical: "/our-work" },
}

export default function OurWorkPage() {
  const productNames = Object.fromEntries(products.map((p) => [p.slug, p.name]))
  const aiDemos = workItems.filter((w) => w.category === "Enterprise AI & automation")
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Work" }]}
        eyebrow="Our Work"
        title={<>Turning Technology Opportunities Into <span className="text-gradient-brand">Business Outcomes.</span></>}
        description="Explore how we approach Enterprise AI and intelligent automation, enterprise transformation, software development, digital payments, integrations and SME acceleration."
        actions={
          <>
            <Button asChild variant="brand" size="xl"><Link href={ctas.proposal.href}>{ctas.proposal.label} <ArrowRight /></Link></Button>
            <Button asChild variant="outline-light" size="xl"><Link href={ctas.aiConsultation.href}>{ctas.aiConsultation.label}</Link></Button>
          </>
        }
      >
        <div className="mt-10">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">
            <Sparkles className="size-3.5 text-brand" /> Featured Enterprise AI demonstrations
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {aiDemos.map((w) => (
              <a key={w.slug} href="#portfolio" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:border-brand hover:bg-brand hover:text-white">
                {w.title.split(" for ")[0]}
              </a>
            ))}
          </div>
        </div>
      </PageHero>

      <Section id="portfolio">
        <SectionHeading
          eyebrow="Portfolio"
          title="Business challenge → Solution → Implementation → Results."
          description="Every engagement follows a clear, outcome-driven structure."
        />
        <Reveal className="mb-10 rounded-2xl border border-brand/20 bg-brand-50 p-5 text-sm leading-relaxed text-navy sm:p-6">
          <p className="flex items-center gap-2 font-bold"><Info className="size-5 shrink-0 text-brand" /> How to read these examples</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3 rounded-xl bg-white p-4 ring-1 ring-navy/5">
              <FlaskConical className="mt-0.5 size-5 shrink-0 text-brand" />
              <p>
                <strong>Illustrative demonstration:</strong> a realistic scenario showing how G-enov8 would approach this type of engagement. It is not a client
                deployment, and results are expected outcomes, not reported metrics.
              </p>
            </div>
            <div className="flex gap-3 rounded-xl bg-white p-4 ring-1 ring-navy/5">
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" />
              <p>
                <strong>Verified client project:</strong> an actual client deployment, published with the client’s approval. Verified projects will be added here
                as clients approve them.
              </p>
            </div>
          </div>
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
