import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Stagger, StaggerItem } from "@/components/motion/reveal"
import { CheckList, CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections/primitives"
import { ProcessSteps } from "@/components/sections/process-steps"
import { InquiryDialog } from "@/components/forms/inquiry-dialog"
import { engagementProcess, flagshipPackages, services } from "@/lib/data/services"
import { ctas } from "@/lib/site"
import { EnterpriseQuality } from "@/components/sections/trust"
import { Illustration } from "@/components/sections/illustration"
import { TechnologyPillars } from "@/components/sections/enterprise-ai"
import { BusinessOutcomes } from "@/components/sections/outcomes"

export const metadata: Metadata = {
  title: "Services — Technology Consulting & Digital Transformation",
  description:
    "Technology consulting led by Enterprise AI: AI strategy, intelligent automation, generative AI and data intelligence, plus digital transformation, FinOps & cloud, Web3 readiness, fintech & payments, PMO-as-a-Service and SME acceleration.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Consulting & Advisory"
        title={<>Technology Consulting That Moves <span className="text-gradient-brand">Business Transformation Forward.</span></>}
        description="End-to-end technology consulting and transformation services, led by Enterprise AI and intelligent automation: from assessment and strategy to implementation, governance and optimization."
        actions={
          <>
            <Button asChild variant="brand" size="xl"><Link href={ctas.consultation.href}>{ctas.consultation.label} <ArrowRight /></Link></Button>
            <Button asChild variant="outline-light" size="xl"><Link href={ctas.exploreAi.href}>{ctas.exploreAi.label}</Link></Button>
          </>
        }
      />

      <BusinessOutcomes />

      <Section tone="mist">
        <SectionHeading
          eyebrow="Our technology portfolio"
          title="Four technology pillars. Enterprise AI leads."
          description="AI is our leading differentiator. Cloud, digital platforms and emerging technologies remain core capabilities that make AI work across your business."
        />
        <TechnologyPillars />
      </Section>

      <Section>
        <SectionHeading eyebrow="Seven practices" title="Advisory and delivery practices built around business outcomes." />
        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <StaggerItem key={s.slug} className={i === 6 ? "lg:col-start-2" : undefined}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_30px_60px_-30px_rgba(23,35,52,0.45)]"
                >
                  <Illustration
                    src={s.image.src}
                    alt={s.image.alt}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className="aspect-[16/9] shrink-0"
                    imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  >
                    <span className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase backdrop-blur-md ${i === 0 ? "border-brand bg-brand" : "border-white/15 bg-navy-950/60"}`}>
                      {i === 0 ? "Lead practice" : `Practice 0${i + 1}`}
                    </span>
                    <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30 [&_svg]:size-5">
                      <Icon />
                    </span>
                  </Illustration>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-navy transition-colors group-hover:text-brand">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand">
                      Explore practice <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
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
          {flagshipPackages.map((p) => (
            <StaggerItem key={p.slug}>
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

      <EnterpriseQuality showMethodology={false} />

      <CtaBanner />
    </>
  )
}
