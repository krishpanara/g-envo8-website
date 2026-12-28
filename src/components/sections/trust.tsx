import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  Building2,
  Boxes,
  Cable,
  CalendarRange,
  Gauge,
  Ruler,
  ClipboardCheck,
  Code2,
  Compass,
  Landmark,
  LifeBuoy,
  PenTool,
  Plug,
  Quote,
  Rocket,
  ShieldCheck,
  Sprout,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/sections/primitives"
import { accessibleInnovation, enterpriseQuality, partnershipLifecycle, partnershipPromiseDetail } from "@/lib/data/company"
import { engagementProcess } from "@/lib/data/services"
import { ctas } from "@/lib/site"
import { cn } from "@/lib/utils"

/* ════════════════════ Enterprise-grade quality ════════════════════ */

const qualityIcons = {
  architecture: Blocks,
  security: ShieldCheck,
  integration: Cable,
  governance: ClipboardCheck,
  continuity: LifeBuoy,
  quality: BadgeCheck,
} as const

export function EnterpriseQuality({ tone = "white", showMethodology = true }: { tone?: "white" | "mist"; showMethodology?: boolean }) {
  return (
    <Section tone={tone} id="enterprise-quality">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Enterprise-grade quality"
            title={
              <>
                Built for <span className="whitespace-nowrap">Business-Critical</span> Operations.{" "}
                <span className="text-gradient-brand">
                  Designed for <span className="whitespace-nowrap">Long-Term</span> Growth.
                </span>
              </>
            }
            description="Enterprise clients need more than a promise. Every G-enov8 solution is planned, built and supported with the discipline that business-critical operations demand."
            className="mb-8"
          />
          <Reveal delay={0.1} className="rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_20px_50px_-30px_rgba(23,35,52,0.35)]">
            <p className="font-heading text-sm font-bold tracking-wide text-navy uppercase">What this means for you</p>
            <ul className="mt-4 grid gap-3 text-[15px] text-slate-600">
              {["Fewer surprises at go-live", "Systems that grow without re-platforming", "Clear ownership, reporting and accountability"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Stagger className="grid gap-4 sm:grid-cols-2">
          {enterpriseQuality.map((q, i) => {
            const Icon = qualityIcons[q.key]
            return (
              <StaggerItem key={q.key}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-28px_rgba(244,119,33,0.45)]">
                  <div className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-brand/0 blur-2xl transition duration-500 group-hover:bg-brand/10" />
                  <div className="relative flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-white transition-colors duration-300 group-hover:bg-brand">
                      <Icon className="size-6" />
                    </span>
                    <span className="font-heading text-sm font-bold text-slate-300">0{i + 1}</span>
                  </div>
                  <h3 className="relative mt-5 text-lg font-bold text-navy">{q.title}</h3>
                  <p className="relative mt-2 text-[15px] leading-relaxed text-slate-600">{q.text}</p>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>

      {/* Implementation methodology + support */}
      {showMethodology && (
      <Reveal className="mt-14 overflow-hidden rounded-3xl border border-navy/10 bg-white">
        <div className="grid lg:grid-cols-[1fr_2.4fr]">
          <div className="bg-navy p-7 text-white sm:p-9">
            <p className="text-xs font-bold tracking-wider text-brand uppercase">Implementation methodology</p>
            <p className="mt-3 font-heading text-2xl leading-tight font-extrabold">A proven path from challenge to outcome.</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">
              Every engagement follows the same disciplined steps, with clear ownership, reporting and support after go-live.
            </p>
          </div>
          <ol className="grid gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-5">
            {engagementProcess.map((s) => (
              <li key={s.step} className="bg-white p-6">
                <span className="font-heading text-sm font-bold text-brand">{s.step}</span>
                <p className="mt-2 font-heading text-lg font-extrabold text-navy">{s.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-4 border-t border-navy/10 p-6 sm:grid-cols-3 sm:p-7">
          {[
            { icon: LifeBuoy, title: "Hypercare after go-live", text: "Focused support while new systems settle into daily operations." },
            { icon: ShieldCheck, title: "Ongoing support & maintenance", text: "Monitoring, fixes, updates and security patching planned from the start." },
            { icon: Rocket, title: "Continuous optimization", text: "Regular reviews to improve adoption, performance and value over time." },
          ].map((c) => (
            <div key={c.title} className="flex gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand">
                <c.icon className="size-5" />
              </span>
              <div>
                <p className="font-bold text-navy">{c.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
      )}
    </Section>
  )
}

/* ════════════════════ Accessible innovation ════════════════════ */

const audienceIcons = { enterprise: Building2, sme: Sprout, institution: Landmark } as const
const approachIcons = { modular: Boxes, rightsized: Ruler, flexible: CalendarRange, optimization: Gauge } as const

export function AccessibleInnovation() {
  const a = accessibleInnovation
  return (
    <section className="relative px-5 pt-0 pb-20 sm:px-8 sm:pb-28" id="accessible-innovation">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-mist ring-1 ring-brand/15">
        <div className="pointer-events-none absolute -top-40 -right-32 h-[30rem] w-[30rem] rounded-full bg-brand/15 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-brand/10 blur-[90px]" />

        <div className="relative px-6 py-16 sm:px-14 sm:py-20">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="eyebrow justify-center">
              <span className="h-px w-6 bg-brand" />
              Accessible innovation
              <span className="h-px w-6 bg-brand" />
            </p>
            <h2 className="mt-6 text-3xl leading-[1.12] font-extrabold text-navy sm:text-5xl lg:text-[3.4rem]">
              Advanced technology should not be a <span className="text-gradient-brand">privilege</span> reserved for large corporations.
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-700 sm:text-xl">{a.promise}</p>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-500 italic sm:text-lg">{a.heart}</p>
          </Reveal>

          <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
            {a.audiences.map((au) => {
              const Icon = audienceIcons[au.key]
              return (
                <StaggerItem key={au.key}>
                  <div className="h-full rounded-2xl border border-white bg-white/80 p-7 shadow-[0_20px_50px_-35px_rgba(23,35,52,0.4)] backdrop-blur transition duration-300 hover:-translate-y-1">
                    <span className="flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/30">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-navy">{au.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{au.text}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>

          <div className="mt-14 grid gap-10 border-t border-navy/10 pt-12 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
            <Reveal className="lg:self-center">
              <Quote className="size-9 text-brand/40" aria-hidden="true" />
              <p className="mt-3 font-heading text-xl leading-relaxed font-semibold text-navy sm:text-2xl">{a.meaning}</p>
              <div className="mt-8 rounded-2xl bg-navy p-6 text-white">
                <p className="font-heading text-lg font-extrabold text-brand">{a.positioning}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{a.positioningDetail}</p>
              </div>
            </Reveal>
            <div>
              <p className="font-heading text-sm font-bold tracking-wide text-navy uppercase">How we make enterprise-grade achievable</p>
              <Stagger className="mt-4 grid gap-3 sm:grid-cols-2">
                {a.approaches.map((p) => {
                  const Icon = approachIcons[p.key]
                  return (
                    <StaggerItem key={p.key}>
                      <div className="h-full rounded-2xl bg-white/80 p-5 ring-1 ring-navy/5 transition duration-300 hover:-translate-y-0.5 hover:ring-brand/30">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-navy text-white">
                          <Icon className="size-5" />
                        </span>
                        <p className="mt-4 font-bold text-navy">{p.title}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.text}</p>
                      </div>
                    </StaggerItem>
                  )
                })}
              </Stagger>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════ Strategic technology partnership ════════════════════ */

const lifecycleIcons = {
  advise: Compass,
  design: PenTool,
  develop: Code2,
  integrate: Plug,
  implement: Rocket,
  support: LifeBuoy,
} as const

export function PartnershipPromise({ tone = "navy", showCta = true }: { tone?: "navy" | "white"; showCta?: boolean }) {
  const dark = tone === "navy"
  return (
    <Section tone={tone} id="partnership">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="eyebrow justify-center">
          <span className="h-px w-6 bg-brand" />
          Strategic technology partnership
          <span className="h-px w-6 bg-brand" />
        </p>
        <h2 className={cn("mt-6 text-3xl leading-[1.15] font-extrabold sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-navy")}>
          We don’t just deliver technology. <span className="text-gradient-brand">We work alongside your organization.</span>
        </h2>
        <p className={cn("mx-auto mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl", dark ? "text-white/70" : "text-slate-600")}>
          {partnershipPromiseDetail}
        </p>
      </Reveal>

      <div className="relative mt-16">
        {/* connecting line (desktop) */}
        <div className={cn("absolute top-7 right-[8%] left-[8%] hidden h-px lg:block", dark ? "bg-white/10" : "bg-navy/10")} aria-hidden="true" />
        <Reveal
          className="absolute top-7 left-[8%] hidden h-px origin-left bg-gradient-to-r from-brand via-brand to-brand/30 lg:block"
          style={{ right: "8%" }}
          initial={{ scaleX: 0, opacity: 1, y: 0 }}
          whileInView={{ scaleX: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          aria-hidden="true"
        >
          <span className="sr-only">Lifecycle</span>
        </Reveal>

        <Stagger className="relative grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {partnershipLifecycle.map((s, i) => {
            const Icon = lifecycleIcons[s.key]
            return (
              <StaggerItem key={s.key} className="group flex flex-col items-center text-center">
                <span
                  className={cn(
                    "relative flex size-14 items-center justify-center rounded-2xl ring-1 transition duration-300 group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-white group-hover:ring-brand",
                    dark ? "bg-navy-800 text-brand ring-white/15" : "bg-white text-brand ring-navy/10 shadow-sm"
                  )}
                >
                  <Icon className="size-6" />
                  <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-brand font-heading text-[10px] font-bold text-white">{i + 1}</span>
                </span>
                <h3 className={cn("mt-5 text-lg font-bold", dark ? "text-white" : "text-navy")}>{s.title}</h3>
                <p className={cn("mt-1.5 max-w-[13rem] text-sm leading-relaxed", dark ? "text-white/60" : "text-slate-600")}>{s.text}</p>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>

      {showCta && (
        <Reveal className="mt-14 flex flex-wrap justify-center gap-3">
          <Button asChild variant="brand" size="lg">
            <Link href={ctas.consultation.href}>
              Start the conversation <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant={dark ? "outline-light" : "outline-navy"} size="lg">
            <Link href="/services">How we engage</Link>
          </Button>
        </Reveal>
      )}
    </Section>
  )
}
