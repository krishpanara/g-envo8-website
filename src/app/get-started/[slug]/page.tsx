import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { CheckList, Section } from "@/components/sections/primitives"
import { ProcessSteps } from "@/components/sections/process-steps"
import { NetworkBackground } from "@/components/sections/hero-visuals"
import { InquiryForm } from "@/components/forms/inquiry-form"
import { campaigns, getCampaign } from "@/lib/data/campaigns"
import { getService } from "@/lib/data/services"
import { getProduct } from "@/lib/data/products"

/**
 * Reusable campaign landing page template. Add a new entry to
 * src/lib/data/campaigns.ts to launch a new campaign page. UTM parameters
 * are captured automatically (with consent) for attribution.
 */
export function generateStaticParams() {
  return campaigns.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: PageProps<"/get-started/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const c = getCampaign(slug)
  if (!c) return {}
  return { title: c.title, description: c.description, alternates: { canonical: `/get-started/${c.slug}` } }
}

export default async function CampaignPage({ params }: PageProps<"/get-started/[slug]">) {
  const { slug } = await params
  const c = getCampaign(slug)
  if (!c) notFound()
  const service = c.related.service ? getService(c.related.service) : undefined
  const product = c.related.product ? getProduct(c.related.product) : undefined

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 pt-32 pb-20 text-white sm:pt-40">
        <NetworkBackground />
        <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-20 right-0 h-[30rem] w-[30rem] rounded-full bg-brand/20 blur-[120px]" />
        <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal className="lg:pt-8">
            <p className="eyebrow"><span className="size-1.5 animate-pulse-soft rounded-full bg-brand" />{c.eyebrow}</p>
            <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold sm:text-5xl">{c.title}</h1>
            <p className="mt-5 text-lg text-white/70">{c.description}</p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <p className="text-sm font-semibold text-white">What you’ll get</p>
              <CheckList items={c.benefits} tone="dark" className="mt-4" />
            </div>
            {(service || product) && (
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                {service && <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-1 font-semibold text-brand">About {service.shortTitle} <ArrowRight className="size-4" /></Link>}
                {product && <Link href={`/solutions/${product.slug}`} className="inline-flex items-center gap-1 font-semibold text-brand">About {product.name} <ArrowRight className="size-4" /></Link>}
              </div>
            )}
          </Reveal>
          <Reveal delay={0.15} className="rounded-3xl bg-white p-6 text-navy shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-9">
            <p className="font-heading text-xl font-bold">{c.offer}</p>
            <p className="mt-1 mb-6 text-sm text-slate-500">Complete the form and our team will contact you within two business days.</p>
            <InquiryForm variant={c.formVariant === "newsletter" ? "consultation" : c.formVariant} defaultInterest={c.interest || undefined} defaultInquiryType={c.formVariant === "partner" ? "Strategic partnership" : (c.inquiryType ?? "Consulting services")} submitLabel={c.title} />
          </Reveal>
        </div>
      </section>

      <Section>
        <h2 className="mb-14 text-center text-3xl font-extrabold text-navy sm:text-4xl">How it works</h2>
        <ProcessSteps steps={c.steps} />
      </Section>
    </>
  )
}
