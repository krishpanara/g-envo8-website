import Link from "next/link"
import { ArrowRight, ArrowUpRight, BrainCircuit, FileText, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/sections/primitives"
import { aiCapabilities, aiPositioning, technologyPillars } from "@/lib/data/ai"
import { getProduct, productStages } from "@/lib/data/products"
import { MaturityScale } from "@/components/sections/maturity"
import { ctas } from "@/lib/site"
import { cn } from "@/lib/utils"

/* ════════════════════ Five AI capabilities ════════════════════ */

/** 2 + 3 card grid of the five Enterprise AI capabilities. */
export function AiCapabilityGrid({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark"
  return (
    <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      {aiCapabilities.map((c, i) => {
        const Icon = c.icon
        return (
          <StaggerItem key={c.key} className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "md:col-span-2 lg:col-span-2")}>
            <div
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 sm:p-7",
                dark
                  ? "border-white/10 bg-white/[0.04] hover:border-brand/50 hover:bg-white/[0.07]"
                  : "border-navy/10 bg-white hover:border-brand/40 hover:shadow-[0_24px_50px_-28px_rgba(244,119,33,0.45)]"
              )}
            >
              <div className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-brand/0 blur-2xl transition duration-500 group-hover:bg-brand/15" />
              <div className="relative flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/25">
                  <Icon className="size-6" />
                </span>
                <span className={cn("font-heading text-sm font-bold", dark ? "text-white/30" : "text-slate-300")}>0{i + 1}</span>
              </div>
              <h3 className={cn("relative mt-5 text-lg leading-snug font-bold", dark ? "text-white" : "text-navy")}>{c.title}</h3>
              <p className={cn("relative mt-2 text-[15px] leading-relaxed", dark ? "text-white/60" : "text-slate-600")}>{c.description}</p>
              <ul className="relative mt-5 flex flex-wrap gap-1.5">
                {c.items.map((it) => (
                  <li
                    key={it}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-medium",
                      dark ? "bg-white/[0.06] text-white/75" : "bg-mist text-navy/80"
                    )}
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}

/* ════════════════════ Four technology pillars ════════════════════ */

export function TechnologyPillars({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark"
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {technologyPillars.map((p, i) => {
        const Icon = p.icon
        return (
          <StaggerItem key={p.key}>
            <div
              className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-2xl p-6",
                p.lead
                  ? "bg-gradient-to-br from-brand to-brand-700 text-white shadow-[0_30px_60px_-30px_rgba(244,119,33,0.8)]"
                  : dark
                    ? "border border-white/10 bg-white/[0.04] text-white"
                    : "border border-navy/10 bg-white text-navy"
              )}
            >
              {p.lead && <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />}
              <div className="relative flex items-center justify-between">
                <span
                  className={cn(
                    "flex size-11 items-center justify-center rounded-xl",
                    p.lead ? "bg-white/20 text-white" : dark ? "bg-white/10 text-brand" : "bg-brand-50 text-brand"
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className={cn("text-[11px] font-semibold tracking-[0.16em] uppercase", p.lead ? "text-white/80" : dark ? "text-white/40" : "text-slate-400")}>
                  {p.lead ? "Lead pillar" : `Pillar 0${i + 1}`}
                </span>
              </div>
              <h3 className="relative mt-5 text-lg leading-snug font-bold">{p.title}</h3>
              <p className={cn("relative mt-2 text-[15px] leading-relaxed", p.lead ? "text-white/85" : dark ? "text-white/60" : "text-slate-600")}>{p.description}</p>
              <div className="relative mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5">
                {p.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      "inline-flex items-center gap-1 text-sm font-semibold transition",
                      p.lead ? "text-white hover:text-white/80" : "text-brand hover:text-brand-600"
                    )}
                  >
                    {l.label} <ArrowUpRight className="size-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}

/* ════════════════════ Illustrative GEN AIQ assistant ════════════════════ */

/** Illustrative interface (no real data). Replace with a real GEN AIQ screenshot once available. */
function AiAssistantVisual() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-brand/20 blur-3xl" aria-hidden />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-950 p-5 text-white shadow-[0_40px_80px_-30px_rgba(23,35,52,0.8)] sm:p-6">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand"><BrainCircuit className="size-5" /></span>
            <div>
              <p className="font-heading text-sm font-bold">GEN AIQ</p>
              <p className="text-xs text-white/50">Enterprise knowledge assistant</p>
            </div>
          </div>
          <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/60 uppercase">Illustrative</span>
        </div>

        <div className="relative mt-6 space-y-3 text-sm">
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/10 px-4 py-3 text-white/85">
            What approvals do we need before onboarding a new supplier?
          </p>
          <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-gradient-to-br from-brand to-brand-600 px-4 py-3 shadow-lg shadow-brand/20">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-white/80 uppercase"><Sparkles className="size-3.5" /> Answer from approved sources</p>
            <p className="mt-1.5 leading-relaxed">New suppliers need a completed accreditation form, a compliance check and sign-off from Procurement before the first purchase order.</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Procurement Policy · §4.2", "Supplier Accreditation SOP"].map((s) => (
                <span key={s} className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-medium">
                  <FileText className="size-3" /> {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
          {[
            { t: "Documents", s: "Extracted & validated" },
            { t: "Inquiries", s: "Triaged to teams" },
            { t: "Reports", s: "Summarized by AI" },
          ].map((x) => (
            <div key={x.t} className="rounded-xl bg-white/[0.05] p-3">
              <p className="text-xs font-bold">{x.t}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-white/50">{x.s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ════════════════════ Home: dedicated Enterprise AI section ════════════════════ */

export function EnterpriseAiSection() {
  return (
    <section id="enterprise-ai" className="relative overflow-hidden bg-gradient-to-b from-white via-brand-50/50 to-white py-20 sm:py-28">
      <div className="bg-grid-light mask-radial pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute top-20 -right-40 h-[32rem] w-[32rem] rounded-full bg-brand/10 blur-[120px]" />
      <div className="container-page relative">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-6 bg-brand" />
              Enterprise AI
            </p>
            <h2 className="mt-4 text-4xl leading-[1.08] font-extrabold text-navy sm:text-5xl lg:text-[3.25rem]">
              <span className="whitespace-nowrap">AI-Powered.</span> <span className="sm:whitespace-nowrap">Business-Focused.</span>{" "}
              <span className="text-gradient-brand whitespace-nowrap">Future-Ready.</span>
            </h2>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-slate-700">“{aiPositioning.statement}”</p>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-600">
              AI is our leading differentiator, delivered alongside the cloud, fintech, IoT and digital transformation expertise that makes it work in the real
              world: practical, secure and governed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="brand" size="xl">
                <Link href={ctas.exploreAi.href}>{ctas.exploreAi.label} <ArrowRight /></Link>
              </Button>
              <Button asChild variant="outline-navy" size="xl">
                <Link href={ctas.aiConsultation.href}>{ctas.aiConsultation.label}</Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Enterprise AI capabilities">
              {aiPositioning.strip.map((s) => (
                <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy/80 ring-1 ring-navy/10">
                  <span className="size-1.5 rounded-full bg-brand" />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} y={30}>
            <AiAssistantVisual />
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-2xl font-extrabold text-navy sm:text-3xl">Five Enterprise AI capabilities</h3>
            <Link href={ctas.exploreAi.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-all hover:gap-2.5">
              See how we deliver them <ArrowRight className="size-4" />
            </Link>
          </Reveal>
          <AiCapabilityGrid />
        </div>

        <div className="mt-20">
          <Reveal className="mb-8 max-w-3xl">
            <h3 className="text-2xl font-extrabold text-navy sm:text-3xl">Four technology pillars. AI leads.</h3>
            <p className="mt-3 text-slate-600">
              Enterprise AI is our lead pillar. Cloud, digital platforms and emerging technologies remain core capabilities, so AI connects to the systems and
              infrastructure your business runs on.
            </p>
          </Reveal>
          <TechnologyPillars />
        </div>
      </div>
    </section>
  )
}

/* ════════════════════ Solutions: GEN AIQ spotlight ════════════════════ */

export function GenAiqSpotlight() {
  const aiq = getProduct("gen-aiq")!
  return (
    <Section tone="navy" id="gen-aiq">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <SectionHeading
            tone="dark"
            eyebrow="Flagship AI platform"
            title={
              <>
                GEN AIQ: <span className="text-gradient-brand">Enterprise AI</span>, made practical.
              </>
            }
            description={aiq.description}
            className="mb-8"
          />
          <Reveal className="mb-8 rounded-2xl border border-brand/30 bg-brand/10 p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-white">
              <span className="size-2 shrink-0 animate-pulse-soft rounded-full bg-brand" />
              Product stage: {productStages[aiq.stage].label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/65">{aiq.status?.detail ?? productStages[aiq.stage].description}</p>
            <div className="mt-4">
              <MaturityScale stage={aiq.stage} />
            </div>
          </Reveal>
          <Reveal className="flex flex-wrap gap-3">
            <Button asChild variant="brand" size="xl">
              <Link href="/solutions/gen-aiq">Explore GEN AIQ <ArrowRight /></Link>
            </Button>
            <Button asChild variant="outline-light" size="xl">
              <Link href="/solutions/gen-aiq#demo">Request a GEN AIQ demo</Link>
            </Button>
          </Reveal>
        </div>
        <Stagger className="grid gap-3 sm:grid-cols-2">
          {aiq.features.map((f) => (
            <StaggerItem key={f.title}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-brand/40 hover:bg-white/[0.07]">
                <Sparkles className="size-5 text-brand" />
                <p className="mt-3 font-bold text-white">{f.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">{f.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
