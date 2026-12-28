import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Code2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections/primitives"
import { ProductMockup } from "@/components/sections/product-mockup"
import { productFamilies, productsByFamily, getProduct, type ProductFamily } from "@/lib/data/products"
import { ctas } from "@/lib/site"
import { cn } from "@/lib/utils"
import { EnterpriseQuality } from "@/components/sections/trust"
import { GenAiqSpotlight } from "@/components/sections/enterprise-ai"
import { MaturityBadge, ProductMaturity } from "@/components/sections/maturity"

export const metadata: Metadata = {
  title: "Solutions & Products — GEN Suite SaaS, ERP, CRM, E-commerce, IoT & GIS",
  description:
    "Intelligent technology solutions from G-enov8: GEN AIQ enterprise AI platform and the GEN Suite (cloud cost intelligence, portfolio management, payments, SME growth), ERP, CRM, portals, e-commerce, IoT and GIS.",
  alternates: { canonical: "/solutions" },
}

export default function SolutionsPage() {
  const aiq = getProduct("gen-aiq")!
  return (
    <>
      <PageHero
        crumbs={[{ label: "Solutions & Products" }]}
        eyebrow="Solutions & Products"
        title={<>Intelligent Technology Solutions for <span className="text-gradient-brand">Modern Businesses.</span></>}
        description="From enterprise AI to intelligent digital ecosystems, G-enov8 develops and delivers technology solutions that help organizations operate smarter, connect better and scale sustainably, led by GEN AIQ, our flagship enterprise AI platform."
        actions={
          <>
            <Button asChild variant="brand" size="xl"><Link href={ctas.demo.href}>{ctas.demo.label} <ArrowRight /></Link></Button>
            <Button asChild variant="outline-light" size="xl"><Link href="#gen-aiq">Discover GEN AIQ</Link></Button>
          </>
        }
        aside={<ProductMockup name={aiq.name} mockup={aiq.mockup} />}
      />

      {/* Family nav */}
      <div className="sticky top-16 z-30 border-b border-navy/10 bg-white/90 backdrop-blur-xl">
        <div className="container-page flex gap-1 overflow-x-auto py-3">
          <a href="#gen-aiq" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-50 px-4 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white">
            <Sparkles className="size-4" /> GEN AIQ
          </a>
          {(Object.keys(productFamilies) as ProductFamily[]).map((f) => (
            <a key={f} href={`#${f}`} className="shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-navy/70 transition hover:bg-mist hover:text-navy">
              {productFamilies[f].title}
            </a>
          ))}
          <a href="#maturity" className="shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-navy/70 transition hover:bg-mist hover:text-navy">Product Maturity</a>
          <a href="#custom" className="shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-navy/70 transition hover:bg-mist hover:text-navy">Custom Development</a>
        </div>
      </div>

      {/* GEN Suite */}
      <Section id="gen-suite">
        <SectionHeading
          eyebrow="A · GEN Suite"
          title="Five flagship platforms for intelligent business growth."
          description="SaaS platforms built from our consulting expertise — each one designed to operationalize a transformation priority, and each clearly labeled with its current stage."
        />
        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {productsByFamily("gen-suite").map((p, i) => {
            const Icon = p.icon
            return (
              <StaggerItem key={p.slug} className={cn("lg:col-span-2", i >= 3 && "lg:col-span-3")}>
                <Link
                  href={`/solutions/${p.slug}`}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-3xl p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(23,35,52,0.8)]",
                    p.flagship ? "bg-gradient-to-br from-navy via-navy to-brand-700 ring-2 ring-brand" : "bg-navy"
                  )}
                >
                  <div className="bg-grid absolute inset-0 opacity-70" />
                  {p.flagship && (
                    <span className="absolute top-8 right-16 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold tracking-wide uppercase">Flagship AI</span>
                  )}
                  <div className="absolute -top-20 -right-20 size-56 rounded-full bg-brand/0 blur-3xl transition-all duration-500 group-hover:bg-brand/30" />
                  <div className="relative flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-white"><Icon className="size-6" /></span>
                    <ArrowUpRight className="size-5 text-white/30 transition group-hover:text-brand" />
                  </div>
                  <div className="relative mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <p className="font-heading text-2xl font-extrabold">{p.name}</p>
                    <MaturityBadge stage={p.stage} tone="dark" />
                  </div>
                  <p className="relative text-sm font-semibold text-brand">{p.category}</p>
                  <p className="relative mt-4 text-[15px] leading-relaxed text-white/65">{p.summary}</p>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      <GenAiqSpotlight />

      <FamilySection family="business-systems" letter="B" tone="mist" title="Business systems that run the core of your organization." />
      <FamilySection family="digital-products" letter="C" title="Digital products for connected, data-driven operations." />

      <ProductMaturity />

      {/* Custom development */}
      <Section tone="navy" id="custom">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            tone="dark"
            eyebrow="D · Custom technology development"
            title="Tailored enterprise platforms and integrations."
            description="When off-the-shelf is not enough, our engineering team designs and builds custom software, integrations and digital platforms — aligned with your architecture, security and growth plans."
            className="mb-0"
          />
          <Reveal className="grid gap-3 sm:grid-cols-2">
            {["Custom AI solutions & AI integration", "Custom web & mobile platforms", "Enterprise system integrations", "API & data platform development", "Legacy modernization", "Cloud-native engineering"].map((t) => (
              <div key={t} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[15px] text-white/80">
                <Code2 className="size-5 shrink-0 text-brand" /> {t}
              </div>
            ))}
            <Button asChild variant="brand" size="xl" className="sm:col-span-2">
              <Link href="/contact?type=software">Discuss a custom project <ArrowRight /></Link>
            </Button>
          </Reveal>
        </div>
      </Section>

      <EnterpriseQuality />

      <CtaBanner
        title="See GEN Suite in action."
        description="Book a tailored product demonstration or request a proposal for your organization."
        actions={[
          { label: "Request a Product Demo", href: ctas.demo.href, variant: "brand" },
          { label: "Request a Proposal", href: ctas.proposal.href },
        ]}
      />
    </>
  )
}

function FamilySection({ family, letter, title, tone }: { family: ProductFamily; letter: string; title: string; tone?: "mist" }) {
  const items = productsByFamily(family)
  return (
    <Section id={family} tone={tone}>
      <SectionHeading eyebrow={`${letter} · ${productFamilies[family].title}`} title={title} description={productFamilies[family].description} />
      <Stagger className="grid gap-5 lg:grid-cols-3">
        {items.map((p) => {
          const Icon = p.icon
          return (
            <StaggerItem key={p.slug}>
              <Link href={`/solutions/${p.slug}`} className="group flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_30px_60px_-30px_rgba(23,35,52,0.35)]">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand transition group-hover:bg-brand group-hover:text-white"><Icon className="size-6" /></span>
                  <div>
                    <p className="font-heading text-xl font-extrabold text-navy">{p.name}</p>
                    <p className="text-sm font-semibold text-brand">{p.category}</p>
                  </div>
                </div>
                <MaturityBadge stage={p.stage} className="mt-5 self-start" />
                <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{p.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy transition-all group-hover:gap-2.5 group-hover:text-brand">
                  View product <ArrowRight className="size-4" />
                </span>
              </Link>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
