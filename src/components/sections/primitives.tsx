import Link from "next/link"
import { ArrowRight, ArrowUpRight, ChevronRight, ClipboardCheck, Handshake, MonitorPlay, Sparkles, TrendingDown } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ctas, pathways, site } from "@/lib/site"

export function Section({ className, children, id, tone = "white" }: { className?: string; children: React.ReactNode; id?: string; tone?: "white" | "mist" | "navy" }) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-28",
        tone === "mist" && "bg-mist",
        tone === "navy" && "overflow-hidden bg-navy text-white",
        className
      )}
    >
      {tone === "navy" && <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />}
      <div className="container-page relative">{children}</div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  action,
}: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: "left" | "center"
  tone?: "light" | "dark"
  className?: string
  action?: React.ReactNode
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 flex flex-col gap-6 sm:mb-16",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
        className
      )}
    >
      <div className={cn(align === "left" && "max-w-3xl")}>
        {eyebrow && (
          <p className="eyebrow">
            <span className="h-px w-6 bg-brand" />
            {eyebrow}
          </p>
        )}
        <h2 className={cn("mt-4 text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-[2.75rem]", tone === "dark" ? "text-white" : "text-navy")}>{title}</h2>
        {description && <p className={cn("mt-5 text-lg leading-relaxed", tone === "dark" ? "text-white/65" : "text-slate-600")}>{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}

export type Crumb = { label: string; href?: string }

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  actions,
  aside,
  children,
}: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  crumbs?: Crumb[]
  actions?: React.ReactNode
  aside?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
      <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-brand/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#2a5bd7]/15 blur-[120px]" />
      <div className="container-page relative">
        {crumbs && <Breadcrumbs crumbs={crumbs} />}
        <div className={cn("grid gap-12", aside && "lg:grid-cols-[1.1fr_1fr] lg:items-center")}>
          <Reveal>
            {eyebrow && (
              <p className="eyebrow">
                <span className="size-1.5 rounded-full bg-brand animate-pulse-soft" />
                {eyebrow}
              </p>
            )}
            <h1 className="mt-5 max-w-4xl text-[clamp(1.9rem,8.4vw,2.25rem)] leading-[1.05] [overflow-wrap:anywhere] font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
            {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">{description}</p>}
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
            {children}
          </Reveal>
          {aside && (
            <Reveal delay={0.15} y={30}>
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs]
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/50">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5" />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="transition-colors hover:text-white">{c.label}</Link>
            ) : (
              <span className="text-white/80" aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, ...(c.href ? { item: `https://www.genov8tech.io${c.href}` } : {}) })),
          }),
        }}
      />
    </nav>
  )
}

export function CtaBanner({
  title = "Let’s Build What’s Next.",
  description = "Bring us your business challenge. Let’s find the right technology solution.",
  actions,
  showPathways = true,
}: {
  title?: React.ReactNode
  description?: React.ReactNode
  actions?: { label: string; href: string; variant?: "brand" | "outline-light" }[]
  /** Needs-based next steps (assessment, cloud, AI, demo, partnership). */
  showPathways?: boolean
}) {
  const buttons = actions ?? [
    { label: ctas.consultation.label, href: ctas.consultation.href, variant: "brand" as const },
    { label: ctas.proposal.label, href: ctas.proposal.href, variant: "outline-light" as const },
  ]
  return (
    <section className="relative px-5 py-20 sm:px-8 sm:py-24">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-white sm:px-14 sm:py-20">
        <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-20 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-[100px]" />
        <div className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-brand/10 blur-[80px]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Next step</p>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-5xl">{title}</h2>
            <p className="mt-5 max-w-2xl text-lg text-white/70">{description}</p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
              <span className="h-px w-6 bg-brand" />
              {site.tagline}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            {buttons.map((b) => (
              <Button key={b.label} asChild variant={b.variant ?? "outline-light"} size="xl">
                <Link href={b.href}>
                  {b.label}
                  <ArrowRight />
                </Link>
              </Button>
            ))}
          </div>
        </div>

        {showPathways && (
          <div className="relative mt-12 border-t border-white/10 pt-10">
            <p className="text-sm font-semibold text-white/60">Or choose the next step that fits your need</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {pathways.map((p) => {
                const Icon = pathwayIcons[p.key]
                return (
                  <li key={p.key}>
                    <Link
                      href={p.href}
                      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-white/[0.07]"
                    >
                      <span className="flex size-10 items-center justify-center rounded-xl bg-brand/15 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                        <Icon className="size-5" />
                      </span>
                      <span className="mt-4 text-xs text-white/50">{p.need}</span>
                      <span className="mt-1 flex items-start justify-between gap-2 font-heading text-[15px] leading-snug font-bold text-white">
                        {p.label}
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-white/40 transition group-hover:text-brand" />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </Reveal>
    </section>
  )
}

const pathwayIcons = {
  assessment: ClipboardCheck,
  cloud: TrendingDown,
  ai: Sparkles,
  demo: MonitorPlay,
  partner: Handshake,
} as const

export function IconCard({
  icon,
  title,
  description,
  href,
  meta,
  tone = "light",
  className,
}: {
  icon: React.ReactNode
  title: string
  description: string
  href?: string
  meta?: string
  tone?: "light" | "dark"
  className?: string
}) {
  const inner = (
    <>
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-xl transition-all duration-300 [&_svg]:size-6",
            tone === "dark" ? "bg-white/10 text-brand group-hover:bg-brand group-hover:text-white" : "bg-brand-50 text-brand group-hover:bg-brand group-hover:text-white group-hover:shadow-[0_10px_24px_-8px_rgba(244,119,33,0.7)]"
          )}
        >
          {icon}
        </span>
        {href && (
          <ArrowUpRight className={cn("size-5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand", tone === "dark" ? "text-white/30" : "text-slate-300")} />
        )}
      </div>
      {meta && <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-brand uppercase">{meta}</p>}
      <h3 className={cn("text-lg leading-snug font-bold", meta ? "mt-2" : "mt-6", tone === "dark" ? "text-white" : "text-navy")}>{title}</h3>
      <p className={cn("mt-2 text-[15px] leading-relaxed", tone === "dark" ? "text-white/60" : "text-slate-600")}>{description}</p>
    </>
  )
  const cls = cn(
    "group relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 sm:p-7",
    tone === "dark"
      ? "border-white/10 bg-white/[0.03] hover:border-brand/50 hover:bg-white/[0.06]"
      : "border-navy/10 bg-white hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_50px_-24px_rgba(23,35,52,0.35)]",
    className
  )
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

export function CheckList({ items, tone = "light", className }: { items: string[]; tone?: "light" | "dark"; className?: string }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((i) => (
        <li key={i} className={cn("flex gap-3 text-[15px] leading-relaxed", tone === "dark" ? "text-white/75" : "text-slate-700")}>
          <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15">
            <svg viewBox="0 0 12 12" className="size-3 text-brand" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M2.5 6.2 5 8.5l4.5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          {i}
        </li>
      ))}
    </ul>
  )
}

export function Pill({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        tone === "dark" ? "border-brand/30 bg-brand/10 text-brand" : "border-navy/10 bg-white text-navy/80"
      )}
    >
      {children}
    </span>
  )
}
