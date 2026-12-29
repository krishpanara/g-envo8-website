"use client"


import { useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, BrainCircuit, Check, Network, RefreshCcw, Sprout, TrendingDown } from "lucide-react"
import { Section, SectionHeading } from "@/components/sections/primitives"
import { businessOutcomes, outcomesIntro, type OutcomeKey } from "@/lib/data/outcomes"
import { cn } from "@/lib/utils"

const icons: Record<OutcomeKey, React.ComponentType<{ className?: string }>> = {
  transform: RefreshCcw,
  optimize: TrendingDown,
  automate: BrainCircuit,
  connect: Network,
  grow: Sprout,
}

export function BusinessOutcomes({ tone = "white", id = "outcomes" }: { tone?: "white" | "mist"; id?: string }) {
  const [active, setActive] = useState(0)
  const panelRef = useRef<HTMLDivElement>(null)
  const select = (i: number) => {
    setActive(i)
    // On phones the panel sits below the list: bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }))
    }
  }
  const o = businessOutcomes[active]
  const Icon = icons[o.key]

  return (
    <Section tone={tone} id={id}>
      <SectionHeading eyebrow={outcomesIntro.eyebrow} title={outcomesIntro.title} description={outcomesIntro.description} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div role="tablist" aria-label="Business priorities" className="grid gap-2">
          {businessOutcomes.map((item, i) => {
            const on = i === active
            const ItemIcon = icons[item.key]
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                id={`outcome-tab-${item.key}`}
                aria-selected={on}
                aria-controls="outcome-panel"
                onClick={() => select(i)}
                className={cn(
                  "group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left font-sans transition-all duration-300 sm:p-5",
                  on
                    ? "border-brand/40 bg-white shadow-[0_20px_45px_-28px_rgba(244,119,33,0.55)]"
                    : "border-navy/10 bg-white/60 hover:border-navy/20 hover:bg-white"
                )}
              >
                {on && <motion.span layoutId="outcome-bar" className="absolute inset-y-0 left-0 w-1 bg-brand" />}
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                    on ? "bg-brand text-white" : "bg-brand-50 text-brand"
                  )}
                >
                  <ItemIcon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-lg leading-tight font-extrabold text-navy">{item.verb}</span>
                  <span className="mt-0.5 block text-sm text-slate-500">{item.title}</span>
                </span>
                <span className={cn("font-heading text-sm font-bold", on ? "text-brand" : "text-slate-300")}>0{i + 1}</span>
              </button>
            )
          })}
        </div>

        <div ref={panelRef} id="outcome-panel" role="tabpanel" aria-labelledby={`outcome-tab-${o.key}`} className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={o.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative h-full overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-10"
            >
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
              <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-brand/25 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-white">
                    <Icon className="size-7" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wider text-brand uppercase">Priority 0{active + 1}</p>
                    <h3 className="font-heading text-2xl leading-tight font-extrabold sm:text-3xl">{o.verb}</h3>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs font-bold tracking-wider text-white/45 uppercase">The challenge</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/80">{o.challenge}</p>
                  </div>
                  <div className="rounded-2xl border border-brand/30 bg-brand/10 p-5">
                    <p className="text-xs font-bold tracking-wider text-brand uppercase">The outcome</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-white">{o.promise}</p>
                  </div>
                </div>

                <p className="mt-8 text-xs font-bold tracking-wider text-white/45 uppercase">How we help</p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {o.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-[15px] text-white/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                      {c}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-xs font-bold tracking-wider text-white/45 uppercase">Explore related solutions</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {o.links.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className={cn(
                          "group inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                          l.kind === "product"
                            ? "border-brand/40 bg-brand/10 text-white hover:bg-brand"
                            : "border-white/15 bg-white/[0.04] text-white/85 hover:border-white/40 hover:text-white"
                        )}
                      >
                        {l.label}
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
