import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/sections/primitives"
import { products, productFamilies, productStages, stageOrder, type Product, type ProductFamily, type ProductStage } from "@/lib/data/products"
import { cn } from "@/lib/utils"

const dot: Record<ProductStage, string> = {
  concept: "bg-slate-400",
  development: "bg-amber-400",
  pilot: "bg-sky-400",
  available: "bg-emerald-400",
  launched: "bg-emerald-500",
}

/** Small pill naming a product's maturity stage. */
export function MaturityBadge({ stage, tone = "light", className }: { stage: ProductStage; tone?: "light" | "dark"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] leading-none font-semibold whitespace-nowrap",
        tone === "dark" ? "border-white/15 bg-white/[0.06] text-white/80" : "border-navy/10 bg-white text-navy/75",
        className
      )}
    >
      <span className={cn("size-1.5 rounded-full", dot[stage])} aria-hidden />
      <span className="sr-only">Product stage: </span>
      {productStages[stage].label}
    </span>
  )
}

/** Five-step track with the current stage highlighted. */
export function MaturityScale({ stage, tone = "dark" }: { stage: ProductStage; tone?: "light" | "dark" }) {
  const current = productStages[stage].step
  const dark = tone === "dark"
  return (
    <ol className="grid grid-cols-5 gap-1.5" aria-label={`Product stage: ${productStages[stage].label}`}>
      {stageOrder.map((s) => {
        const step = productStages[s].step
        const reached = step <= current
        return (
          <li key={s} className="min-w-0" aria-current={s === stage ? "step" : undefined}>
            <span className={cn("block h-1.5 rounded-full", reached ? "bg-brand" : dark ? "bg-white/15" : "bg-navy/10")} />
            <span
              className={cn(
                "mt-2 block text-[10px] leading-tight font-semibold sm:text-[11px]",
                s === stage ? (dark ? "text-white" : "text-navy") : dark ? "text-white/40" : "text-slate-400"
              )}
            >
              {productStages[s].label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

/** Status panel for a product page hero. */
export function MaturityPanel({ product }: { product: Product }) {
  const stage = productStages[product.stage]
  return (
    <div className="mt-8 max-w-2xl rounded-2xl border border-white/15 bg-white/[0.05] p-5 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold text-white">Product stage: {stage.label}</p>
        <Link href="/solutions#maturity" className="text-xs font-semibold text-brand hover:underline">
          How we label maturity
        </Link>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-white/65">{product.status?.detail ?? stage.description}</p>
      <div className="mt-5">
        <MaturityScale stage={product.stage} />
      </div>
    </div>
  )
}

/** Overview of every product's stage, with stage definitions. */
export function ProductMaturity({ tone = "mist" }: { tone?: "white" | "mist" }) {
  const families = Object.keys(productFamilies) as ProductFamily[]
  return (
    <Section tone={tone} id="maturity">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <SectionHeading
            eyebrow="Product maturity"
            title="Where every GEN product stands today."
            description="We label each product by its real stage so you can plan pilots, rollouts and partnerships with confidence. No product is presented as further along than it is."
            className="mb-8"
          />
          <Reveal className="grid gap-2.5">
            {stageOrder.map((s) => (
              <div key={s} className="flex gap-3 rounded-xl border border-navy/10 bg-white p-4">
                <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", dot[s])} aria-hidden />
                <div>
                  <p className="text-sm font-bold text-navy">
                    {productStages[s].step}. {productStages[s].label}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{productStages[s].description}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="overflow-hidden rounded-3xl border border-navy/10 bg-white">
          {families.map((f) => (
            <div key={f} className="border-b border-navy/10 last:border-b-0">
              <p className="bg-mist/70 px-5 py-3 text-xs font-bold tracking-wider text-navy/60 uppercase sm:px-7">{productFamilies[f].title}</p>
              <ul>
                {products
                  .filter((p) => p.family === f)
                  .map((p) => {
                    const Icon = p.icon
                    return (
                      <li key={p.slug} className="border-t border-navy/5 first:border-t-0">
                        <Link href={`/solutions/${p.slug}`} className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-mist/60 sm:px-7">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand">
                            <Icon className="size-5" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1.5 font-heading font-bold text-navy">
                              {p.name}
                              <ArrowUpRight className="size-3.5 text-navy/30 transition group-hover:text-brand" />
                            </span>
                            <span className="block truncate text-sm text-slate-500">{p.category}</span>
                          </span>
                          <MaturityBadge stage={p.stage} />
                        </Link>
                      </li>
                    )
                  })}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
