import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CircleDot, Plug, Sparkles, Users2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { CheckList, CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections/primitives"
import { ProcessSteps } from "@/components/sections/process-steps"
import { ProductMockup } from "@/components/sections/product-mockup"
import { InquiryForm } from "@/components/forms/inquiry-form"
import { InquiryDialog } from "@/components/forms/inquiry-dialog"
import { getProduct, isPreRelease, productFamilies, products } from "@/lib/data/products"
import { MaturityBadge, MaturityPanel } from "@/components/sections/maturity"
import { getIndustry } from "@/lib/data/industries"
import { interestBySlug } from "@/lib/forms"

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) return {}
  return {
    title: `${p.name} — ${p.category}`,
    description: `${p.name} by G-enov8: ${p.summary}`,
    alternates: { canonical: `/solutions/${p.slug}` },
  }
}

export default async function ProductPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const Icon = product.icon
  const family = productFamilies[product.family]
  const relatedIndustries = product.industries.map(getIndustry).filter((i) => !!i)
  const siblings = products.filter((p) => p.family === product.family && p.slug !== product.slug)
  const preRelease = isPreRelease(product)
  const interest = interestBySlug[product.slug]
  const isAi = product.slug === "gen-aiq"
  // "How it works" for every GEN Suite product; GEN AIQ uses AI-specific wording.
  const howItWorks = [
    { title: "Discover", description: `Understand your business objectives, challenges and ${isAi ? "AI " : ""}opportunities.` },
    { title: "Evaluate", description: "Identify potential opportunities, priorities and organizational considerations." },
    { title: "Plan", description: `Define recommended initiatives and practical next steps for ${isAi ? "AI " : ""}adoption.` },
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: "BusinessApplication",
    description: product.description,
    operatingSystem: "Web",
    publisher: { "@type": "Organization", name: "G-enov8 Technologies" },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        crumbs={[{ label: "Solutions", href: "/solutions" }, { label: family.title, href: family.href }, { label: product.name }]}
        eyebrow={`${family.title} · ${product.category}`}
        title={
          <span className="flex flex-col gap-3">
            <span className="flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-white sm:size-16"><Icon className="size-7 sm:size-8" /></span>
              {product.name}
            </span>
            <span className="text-2xl font-bold text-white/85 sm:text-3xl lg:text-4xl">{product.tagline}</span>
          </span>
        }
        description={product.description}
        actions={
          <>
            <Button asChild variant="brand" size="xl"><Link href="#demo">Request a Demo <ArrowRight /></Link></Button>
            <InquiryDialog
              title={`Request a proposal for ${product.name}`}
              defaultInquiryType="Request a proposal"
              defaultInterest={interest}
              trigger={<Button variant="outline-light" size="xl">Request a Proposal</Button>}
            />
          </>
        }
        aside={<ProductMockup name={product.name} mockup={product.mockup} />}
      >
        <MaturityPanel product={product} />
      </PageHero>

      {/* Challenges + users */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal className="rounded-3xl border border-navy/10 bg-white p-8 lg:col-span-2">
            <p className="eyebrow"><span className="h-px w-6 bg-brand" />Business challenges solved</p>
            <h2 className="mt-4 text-2xl font-extrabold text-navy sm:text-3xl">Why organizations choose {product.name}</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {product.challenges.map((c) => (
                <div key={c} className="flex items-start gap-3 rounded-2xl bg-mist p-4">
                  <CircleDot className="mt-0.5 size-5 shrink-0 text-brand" />
                  <p className="text-[15px] font-medium text-navy">{c}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-navy p-8 text-white">
            <Users2 className="size-8 text-brand" />
            <h2 className="mt-4 text-xl font-bold">Intended users</h2>
            <ul className="mt-4 space-y-2.5">
              {product.users.map((u) => (
                <li key={u} className="flex items-center gap-2.5 text-[15px] text-white/75"><span className="size-1.5 rounded-full bg-brand" />{u}</li>
              ))}
            </ul>
            <h3 className="mt-7 text-xs font-semibold tracking-[0.14em] text-white/40 uppercase">Industries</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedIndustries.map((i) => (
                <Link key={i.slug} href={`/industries/${i.slug}`} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80 transition hover:border-brand hover:text-brand">
                  {i.shortName}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Features */}
      <Section tone="mist">
        <SectionHeading
          eyebrow="Key capabilities"
          title={preRelease ? "Intended capabilities." : "Core features."}
          description={
            preRelease
              ? "Capabilities are delivered in phases; availability for your organization is confirmed during scoping."
              : product.stage === "pilot"
                ? "Delivered through scoped pilot programs; the configuration for your organization is confirmed during scoping."
                : undefined
          }
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {product.features.map((f) => (
            <StaggerItem key={f.title}>
              <div className="group h-full rounded-2xl border border-navy/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand-50 text-brand transition group-hover:bg-brand group-hover:text-white"><Sparkles className="size-5" /></span>
                <h3 className="mt-5 text-lg font-bold text-navy">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Benefits & use cases */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-navy/10 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-navy">Benefits</h2>
            <CheckList items={product.benefits} className="mt-6" />
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-navy/10 bg-gradient-to-br from-brand-50 to-white p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-navy">Example use cases</h2>
            <ol className="mt-6 space-y-4">
              {product.useCases.map((u, i) => (
                <li key={u} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">{i + 1}</span>
                  <p className="pt-1 font-medium text-navy">{u}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="mt-6 grid gap-6 rounded-3xl border border-dashed border-navy/20 bg-mist/50 p-8 sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <Plug className="size-8 text-brand" />
          <div>
            <p className="font-heading text-lg font-bold text-navy">Deployment & pricing</p>
            <p className="mt-1 text-slate-600">
              Deployment options and subscription pricing are tailored to each organization. Ask our team for details during your demo.
            </p>
          </div>
          <Button asChild variant="outline-navy" size="lg"><Link href="#demo">Talk to our team <ArrowRight /></Link></Button>
        </Reveal>
      </Section>

      {/* How it works */}
      {product.family === "gen-suite" && (
        <Section tone="mist">
          <SectionHeading eyebrow={product.name} title="How it works" align="center" />
          <ProcessSteps steps={howItWorks} />
        </Section>
      )}

      {/* Demo form */}
      <Section tone="navy" id="demo">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow">Request a demo</p>
            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">See {product.name} with your use case.</h2>
            <p className="mt-4 text-lg text-white/65">A guided walkthrough with our solutions team, tailored to your organization and priorities.</p>
            <CheckList
              tone="dark"
              className="mt-8"
              items={
                preRelease
                  ? ["Guided demonstration tailored to your use cases", "Current capabilities and availability", "Pilot and deployment options"]
                  : ["Tailored live product walkthrough", "Deployment and onboarding overview", "Pilot, subscription and implementation options"]
              }
            />
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-white p-6 sm:p-10">
            <InquiryForm variant="demo" defaultInterest={interest} />
          </Reveal>
        </div>
      </Section>

      {/* Siblings */}
      <Section>
        <SectionHeading eyebrow={`More from ${family.title}`} title="Explore related products." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {siblings.map((p) => {
            const SIcon = p.icon
            return (
              <Link key={p.slug} href={`/solutions/${p.slug}`} className="group rounded-2xl border border-navy/10 p-6 transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg">
                <SIcon className="size-7 text-brand" />
                <p className="mt-4 font-heading text-lg font-bold text-navy">{p.name}</p>
                <p className="text-sm text-slate-500">{p.category}</p>
                <MaturityBadge stage={p.stage} className="mt-4" />
              </Link>
            )
          })}
        </div>
      </Section>

      <CtaBanner />
    </>
  )
}
