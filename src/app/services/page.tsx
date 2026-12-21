import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Stagger, StaggerItem } from "@/components/motion/reveal"
import { CheckList, CtaBanner, IconCard, PageHero, Section, SectionHeading } from "@/components/sections/primitives"
import { ProcessSteps } from "@/components/sections/process-steps"
import { InquiryDialog } from "@/components/forms/inquiry-dialog"
import { engagementProcess, flagshipPackages, services } from "@/lib/data/services"
import { ctas } from "@/lib/site"

export const metadata: Metadata = {
  title: "Services — Technology Consulting & Digital Transformation",
  description:
    "End-to-end technology consulting from G-enov8: digital transformation, FinOps & cloud optimization, AI & automation, Web3 readiness, fintech & payments, PMO-as-a-Service and SME acceleration.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Consulting & Advisory"
        title={<>Technology Consulting That Moves <span className="text-gradient-brand">Business Transformation Forward.</span></>}
        description="End-to-end technology consulting and transformation services — from assessment and strategy to implementation, governance and optimization."
        actions={
          <>
            <Button asChild variant="brand" size="xl"><Link href={ctas.consultation.href}>{ctas.consultation.label} <ArrowRight /></Link></Button>
            <Button asChild variant="outline-light" size="xl"><Link href="#packages">View flagship programs</Link></Button>
          </>
        }
      />

      <Section>
        <SectionHeading eyebrow="Seven practices" title="Advisory and delivery practices built around business outcomes." />
        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <StaggerItem key={s.slug} className={i === 6 ? "lg:col-start-2" : undefined}>
                <IconCard icon={<Icon />} meta={`Practice 0${i + 1}`} title={s.title} description={s.description} href={`/services/${s.slug}`} />
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      <Section tone="navy">
        <SectionHeading tone="dark" eyebrow="How we engage" title="A clear, collaborative delivery methodology." align="center" />
        <ProcessSteps steps={engagementProcess} tone="dark" />
      </Section>

      <Section tone="mist" id="packages">
        <SectionHeading
          eyebrow="Flagship service packages"
          title="Packaged programs for faster, more predictable outcomes."
          description="Structured engagements with defined scope and deliverables. Engagement duration is confirmed during scoping."
        />
        <Stagger className="grid gap-5 lg:grid-cols-2">
          {flagshipPackages.map((p, i) => (
            <StaggerItem key={p.slug} className={i === 4 ? "lg:col-span-2" : undefined}>
              <div className="flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-7 sm:p-9">
                <div className="flex items-start gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-brand"><Package className="size-6" /></span>
                  <div>
                    <h3 className="text-xl font-bold text-navy sm:text-2xl">{p.title}</h3>
                    <p className="mt-2 text-slate-600">{p.overview}</p>
                  </div>
                </div>
                <div className="mt-7 mb-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">Scope</p>
                    <CheckList items={p.scope} className="mt-3" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">Deliverables</p>
                    <CheckList items={p.deliverables} className="mt-3" />
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-navy/5 pt-6">
                  <p className="text-sm text-slate-500"><span className="font-semibold text-navy">Duration:</span> confirmed during scoping</p>
                  <InquiryDialog
                    title={`Inquire: ${p.title}`}
                    description="Tell us about your organization and objectives. Our team will respond with scope and next steps."
                    defaultInterest={services.find((s) => s.slug === p.service)?.title}
                    trigger={<Button variant="brand" size="lg">Inquire about this program <ArrowRight /></Button>}
                  />
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBanner />
    </>
  )
}
