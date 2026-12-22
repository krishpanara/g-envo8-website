import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AlertTriangle, ArrowRight, ShieldCheck, Target, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { CheckList, CtaBanner, PageHero, Pill, Section, SectionHeading } from "@/components/sections/primitives"
import { ProcessSteps } from "@/components/sections/process-steps"
import { ProductMockup } from "@/components/sections/product-mockup"
import { InquiryForm } from "@/components/forms/inquiry-form"
import { engagementProcess, getService, services } from "@/lib/data/services"
import { getProduct } from "@/lib/data/products"
import { getIndustry } from "@/lib/data/industries"
import { Illustration } from "@/components/sections/illustration"
import { AiCapabilityGrid } from "@/components/sections/enterprise-ai"
import { aiPositioning } from "@/lib/data/ai"

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  return {
    title: `${s.title} — ${s.keywords[0]}`,
    description: `${s.summary} ${s.description}`.slice(0, 160),
    keywords: s.keywords,
    alternates: { canonical: `/services/${s.slug}` },
  }
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const Icon = service.icon
  const relatedProducts = service.products.map(getProduct).filter((p) => !!p)
  const relatedIndustries = service.industries.map(getIndustry).filter((i) => !!i)
  const lead = relatedProducts[0]
  const isAi = service.slug === "enterprise-ai"

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]}
        eyebrow={service.title}
        title={service.heroHeadline}
        description={service.description}
        actions={
          <>
            <Button asChild variant="brand" size="xl"><Link href="#consultation">Request a Consultation <ArrowRight /></Link></Button>
            <Button asChild variant="outline-light" size="xl"><Link href={service.offer.href}>{service.offer.label}</Link></Button>
          </>
        }
        aside={
          <div className="relative hidden lg:block">
            <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-brand/15 blur-3xl" />
            <Illustration
              src={service.image.src}
              alt={service.image.alt}
              preload
              sizes="(min-width: 1280px) 600px, 45vw"
              className="aspect-[16/10] rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15"
            >
              <span className="absolute top-5 left-5 flex size-11 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30">
                <Icon className="size-5" />
              </span>
            </Illustration>
            <div className="relative mt-5 flex flex-wrap gap-2">
              {service.keywords.map((k) => (
                <span key={k} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80">
                  {k}
                </span>
              ))}
            </div>
          </div>
        }
      >
        {isAi && (
          <div className="mt-9">
            <p className="font-heading text-xl font-bold text-brand sm:text-2xl">{aiPositioning.marketTagline}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Enterprise AI capabilities">
              {aiPositioning.strip.map((t) => (
                <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/80">{t}</li>
              ))}
            </ul>
          </div>
        )}
      </PageHero>

      {/* Challenges */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Business challenges" title="The problems we help you solve." description="Common challenges we hear from leadership teams before engaging G-enov8." className="mb-0" />
          <Stagger className="grid gap-3">
            {service.challenges.map((c) => (
              <StaggerItem key={c}>
                <div className="flex items-start gap-4 rounded-2xl border border-navy/10 bg-white p-5 transition hover:border-brand/30">
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-brand" />
                  <p className="font-medium text-navy">{c}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* Capabilities */}
      {isAi ? (
        <Section tone="mist">
          <SectionHeading
            eyebrow="Our capabilities"
            title="Five Enterprise AI capabilities."
            description="From strategy to production: each capability can be engaged on its own or combined into an end-to-end AI program."
          />
          <AiCapabilityGrid />
          <Reveal className="mt-6 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-6 sm:flex-row sm:items-center sm:p-7">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-brand"><ShieldCheck className="size-6" /></span>
            <div>
              <p className="font-heading text-lg font-bold text-navy">Responsible AI governance, built into every engagement</p>
              <p className="mt-1 text-[15px] leading-relaxed text-slate-600">
                Clear acceptable-use policies, human review for high-impact decisions, privacy and security controls, and ongoing monitoring of quality and risk.
              </p>
            </div>
          </Reveal>
        </Section>
      ) : (
      <Section tone="mist">
        <SectionHeading eyebrow="Our capabilities" title="Services and capabilities." />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.capabilities.map((c, i) => (
            <StaggerItem key={c.title}>
              <div className="group h-full rounded-2xl border border-navy/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="font-heading text-4xl font-extrabold text-navy/10 transition group-hover:text-brand/30">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold text-navy">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{c.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      )}

      {/* Target clients & outcomes */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-navy/10 bg-white p-8 sm:p-10">
            <Target className="size-8 text-brand" />
            <h2 className="mt-5 text-2xl font-bold text-navy">Who we work with</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.targetClients.map((t) => <Pill key={t}>{t}</Pill>)}
            </div>
            <h3 className="mt-8 text-sm font-semibold tracking-[0.14em] text-slate-400 uppercase">Related industries</h3>
            <div className="mt-3 grid gap-2">
              {relatedIndustries.map((ind) => (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} className="group flex items-center justify-between rounded-xl bg-mist px-4 py-3 text-[15px] font-medium text-navy transition hover:bg-brand-50">
                  {ind.shortName}
                  <ArrowRight className="size-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white sm:p-10">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute -right-20 -bottom-20 size-64 rounded-full bg-brand/25 blur-3xl" />
            <div className="relative">
              <TrendingUp className="size-8 text-brand" />
              <h2 className="mt-5 text-2xl font-bold">Expected business outcomes</h2>
              <CheckList items={service.outcomes} tone="dark" className="mt-6" />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Engagement */}
      <Section tone="mist">
        <SectionHeading eyebrow="Engagement methodology" title="How we deliver." align="center" />
        <ProcessSteps steps={engagementProcess} />
      </Section>

      {/* Related products */}
      {lead && (
        <Section tone="navy">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                tone="dark"
                eyebrow="Related technology solutions"
                title={<>Put recommendations into action with <span className="text-brand">{relatedProducts.map((p) => p.name).join(", ")}</span>.</>}
                description="Our consulting practices connect directly to G-enov8 platforms — so insights become everyday operating capability."
                className="mb-8"
              />
              <div className="grid gap-3">
                {relatedProducts.map((p) => {
                  const PIcon = p.icon
                  return (
                    <Link key={p.slug} href={`/solutions/${p.slug}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-brand/40 hover:bg-white/[0.06]">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-brand/15 text-brand"><PIcon className="size-5" /></span>
                      <span className="flex-1">
                        <span className="block font-bold text-white">{p.name}</span>
                        <span className="block text-sm text-white/55">{p.category}</span>
                      </span>
                      <ArrowRight className="size-5 text-white/30 transition group-hover:translate-x-1 group-hover:text-brand" />
                    </Link>
                  )
                })}
              </div>
            </div>
            <ProductMockup name={lead.name} mockup={lead.mockup} />
          </div>
        </Section>
      )}

      {/* Consultation form */}
      <Section id="consultation">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow"><span className="h-px w-6 bg-brand" />Request a consultation</p>
            <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">Let’s discuss your {service.shortTitle.toLowerCase()} priorities.</h2>
            <p className="mt-4 text-lg text-slate-600">Share a few details and a G-enov8 specialist will reach out to schedule a consultation at a time that suits your time zone.</p>
            <CheckList className="mt-8" items={["No-obligation initial consultation", "Response within two business days", "Philippine and international clients welcome"]} />
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(23,35,52,0.25)] sm:p-10">
            <InquiryForm variant="consultation" defaultInquiryType={isAi ? "Enterprise AI consultation" : "Consulting services"} defaultInterest={service.title} submitLabel="Request a Consultation" />
          </Reveal>
        </div>
      </Section>

      <CtaBanner />
    </>
  )
}
