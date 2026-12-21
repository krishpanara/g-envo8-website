import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AlertTriangle, ArrowRight, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { CtaBanner, IconCard, PageHero, Pill, Section, SectionHeading } from "@/components/sections/primitives"
import { InquiryForm } from "@/components/forms/inquiry-form"
import { industryBySlug } from "@/lib/forms"
import { getIndustry, industries } from "@/lib/data/industries"
import { getService } from "@/lib/data/services"
import { getProduct } from "@/lib/data/products"
import { Illustration } from "@/components/sections/illustration"

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const i = getIndustry(slug)
  if (!i) return {}
  return {
    title: `${i.name} Technology Solutions`,
    description: `${i.summary} ${i.capabilities.join(", ")}.`,
    alternates: { canonical: `/industries/${i.slug}` },
  }
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params
  const ind = getIndustry(slug)
  if (!ind) notFound()
  const Icon = ind.icon
  const svc = ind.solutions.map(getService).filter((s) => !!s)
  const prods = ind.products.map(getProduct).filter((p) => !!p)

  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.shortName }]}
        eyebrow="Industry"
        title={ind.name}
        description={ind.summary}
        actions={<Button asChild variant="brand" size="xl"><Link href="#inquire">Request a Consultation <ArrowRight /></Link></Button>}
        aside={
          <div className="relative hidden lg:block">
            <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-brand/15 blur-3xl" />
            <Illustration
              src={ind.image.src}
              alt={ind.image.alt}
              preload
              sizes="(min-width: 1280px) 600px, 45vw"
              className="aspect-[16/10] rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15"
            >
              <span className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-navy-950/70 py-2 pr-4 pl-2 text-sm font-semibold text-white backdrop-blur-md">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand"><Icon className="size-5" /></span>
                {ind.shortName}
              </span>
            </Illustration>
          </div>
        }
      >
        <div className="mt-8 flex flex-wrap gap-2">{ind.capabilities.map((c) => <Pill key={c} tone="dark">{c}</Pill>)}</div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Industry challenges" title={`What ${ind.shortName.toLowerCase()} leaders are solving for.`} className="mb-0" />
          <Stagger className="grid gap-3 sm:grid-cols-2">
            {ind.challenges.map((c) => (
              <StaggerItem key={c}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-navy/10 p-5">
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-brand" />
                  <p className="font-medium text-navy">{c}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Recommended solutions" title="Relevant G-enov8 capabilities." />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {svc.map((s) => {
            const SIcon = s.icon
            return (
              <StaggerItem key={s.slug}>
                <IconCard icon={<SIcon />} title={s.title} description={s.summary} href={`/services/${s.slug}`} />
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      <Section tone="navy">
        <SectionHeading tone="dark" eyebrow="Relevant products" title="Platforms built for your sector." />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {prods.map((p) => {
            const PIcon = p.icon
            return (
              <StaggerItem key={p.slug}>
                <IconCard tone="dark" icon={<PIcon />} meta={p.category} title={p.name} description={p.summary} href={`/solutions/${p.slug}`} />
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      <Section>
        <SectionHeading eyebrow="Example use cases" title="Where we create value." />
        <Stagger className="grid gap-5 md:grid-cols-3">
          {ind.useCases.map((u) => (
            <StaggerItem key={u.title}>
              <div className="h-full rounded-2xl bg-gradient-to-br from-brand-50 to-white p-7 ring-1 ring-navy/5">
                <Lightbulb className="size-7 text-brand" />
                <h3 className="mt-4 text-lg font-bold text-navy">{u.title}</h3>
                <p className="mt-2 text-slate-600">{u.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="mist" id="inquire">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow"><span className="h-px w-6 bg-brand" />{ind.shortName}</p>
            <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">Talk to our {ind.shortName.toLowerCase()} team.</h2>
            <p className="mt-4 text-lg text-slate-600">Tell us about your priorities and we’ll recommend the right mix of advisory and technology.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
            <InquiryForm variant="consultation" defaultInquiryType="Consulting services" defaultIndustry={industryBySlug[ind.slug]} />
          </Reveal>
        </div>
      </Section>

      <CtaBanner />
    </>
  )
}
