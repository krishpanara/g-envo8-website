"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { ProductMockup } from "@/components/sections/product-mockup"
import { cn } from "@/lib/utils"
import type { Mockup, ProductStage } from "@/lib/data/products"
import { MaturityBadge } from "@/components/sections/maturity"

export type ShowcaseItem = {
  slug: string
  name: string
  category: string
  stage: ProductStage
  summary: string
  features: string[]
  mockup: Mockup
  icon: React.ReactNode
}

export function SuiteShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0)
  const item = items[active]
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div role="tablist" aria-label="GEN Suite platforms" className="flex min-w-0 flex-col gap-2">
        {items.map((p, i) => {
          const on = i === active
          return (
            <button
              key={p.slug}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={cn(
                "group relative w-full min-w-0 overflow-hidden rounded-2xl border p-4 sm:p-5 text-left transition-colors duration-300",
                on ? "border-brand/40 bg-white/[0.06]" : "border-white/10 bg-transparent hover:bg-white/[0.03]"
              )}
            >
              {on && <motion.span layoutId="suite-bar" className="absolute inset-y-0 left-0 w-1 bg-brand" />}
              <div className="flex items-center gap-4">
                <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors [&_svg]:size-5", on ? "bg-brand text-white" : "bg-white/10 text-brand")}>
                  {p.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-heading text-lg font-bold text-white">
                    {p.name}
                    <MaturityBadge stage={p.stage} tone="dark" className="font-sans" />
                  </p>
                  <p className="truncate text-sm text-white/55">{p.category}</p>
                </div>
              </div>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <p className="pt-3 text-sm sm:text-[15px] leading-relaxed text-white/70">{p.summary}</p>
                    <Link href={`/solutions/${p.slug}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all">
                      Explore {p.name} <ArrowRight className="size-4" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </div>

      <div className="relative min-w-0 lg:pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.slug}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <ProductMockup name={item.name} mockup={item.mockup} />
            <div className="mt-6 flex flex-wrap gap-2">
              {item.features.map((f) => (
                <span key={f} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70">
                  {f}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
