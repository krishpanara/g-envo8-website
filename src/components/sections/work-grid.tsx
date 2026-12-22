"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, BadgeCheck, FlaskConical } from "lucide-react"
import { cn } from "@/lib/utils"
import type { WorkItem } from "@/lib/data/work"

export function WorkGrid({ items, categories, productNames }: { items: WorkItem[]; categories: readonly string[]; productNames: Record<string, string> }) {
  const [filter, setFilter] = useState<string>("All")
  const shown = filter === "All" ? items : items.filter((i) => i.category === filter)
  const available = ["All", ...categories.filter((c) => items.some((i) => i.category === c))]

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {available.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={cn("relative rounded-full px-4 py-2 text-sm font-semibold transition-colors", filter === c ? "text-white" : "text-navy/70 hover:text-navy bg-mist")}
          >
            {filter === c && <motion.span layoutId="work-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((w) => (
            <motion.article
              layout
              key={w.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white"
            >
              <div className="group/cover relative flex min-h-80 flex-col justify-between overflow-hidden bg-navy p-7 text-white">
                <Image
                  src={w.image.src}
                  alt={w.image.alt}
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover/cover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/20" />
                <div className="relative flex flex-wrap items-center gap-2">
                  {w.label === "Case study" ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                      <BadgeCheck className="size-3.5" /> Verified client project
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                      <FlaskConical className="size-3.5" /> Illustrative demonstration
                    </span>
                  )}
                  <span className="rounded-full border border-white/20 bg-navy-950/50 px-3 py-1 text-xs text-white/85 backdrop-blur">{w.industry}</span>
                  <span className="rounded-full border border-white/20 bg-navy-950/50 px-3 py-1 text-xs text-white/85 backdrop-blur">{w.category}</span>
                </div>
                <h3 className="relative mt-24 text-2xl font-bold [text-shadow:0_2px_12px_rgba(0,0,0,0.4)]">{w.title}</h3>
              </div>
              <div className="grid flex-1 gap-0 sm:grid-cols-2">
                <Block step="01" title="Business challenge" text={w.challenge} />
                <Block step="02" title="G-enov8 solution" text={w.solution} />
                <Block step="03" title="Implementation" list={w.implementation} />
                <Block step="04" title="Results" list={w.results} accent />
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-navy/5 px-7 py-5">
                {w.products.map((p) => (
                  <Link key={p} href={`/solutions/${p}`} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy transition hover:bg-brand hover:text-white">
                    {productNames[p]}
                  </Link>
                ))}
                <Link href={`/services/${w.services[0]}`} className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  Related service <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

function Block({ step, title, text, list, accent }: { step: string; title: string; text?: string; list?: string[]; accent?: boolean }) {
  return (
    <div className={cn("border-navy/5 p-7 sm:border-r sm:[&:nth-child(2n)]:border-r-0 [&:nth-child(-n+2)]:border-b", accent && "bg-brand-50/60")}>
      <p className="text-xs font-bold tracking-[0.14em] text-brand uppercase">{step} · {title}</p>
      {text && <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{text}</p>}
      {list && (
        <ul className="mt-3 space-y-1.5">
          {list.map((l) => (
            <li key={l} className="flex gap-2 text-[15px] text-slate-600"><span className="mt-2 size-1 shrink-0 rounded-full bg-brand" />{l}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
