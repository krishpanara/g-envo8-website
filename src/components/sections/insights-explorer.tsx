"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Search, X } from "lucide-react"
import { ArticleCard } from "@/components/sections/article-card"
import { cn } from "@/lib/utils"
import type { Article } from "@/lib/data/insights"

export function InsightsExplorer({ articles, categories }: { articles: Article[]; categories: readonly string[] }) {
  const [q, setQ] = useState("")
  const [cat, setCat] = useState("All")

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    return articles.filter(
      (a) =>
        (cat === "All" || a.category === cat) &&
        (!term || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(term))
    )
  }, [articles, q, cat])

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
          <label htmlFor="insight-search" className="sr-only">Search articles</label>
          <input
            id="insight-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles…"
            className="h-12 w-full rounded-xl border border-navy/15 bg-white pr-10 pl-11 text-[15px] text-navy outline-none transition focus:border-brand focus:ring-3 focus:ring-brand/20"
          />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear search" className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-navy">
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={cn("relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors", cat === c ? "text-white" : "bg-mist text-navy/70 hover:text-navy")}
            >
              {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((a) => (
            <motion.div key={a.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
              <ArticleCard article={a} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {results.length === 0 && (
        <p className="mt-10 rounded-2xl bg-mist p-10 text-center text-slate-600">No articles match your search yet. Try another term or category.</p>
      )}
    </div>
  )
}
