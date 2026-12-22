"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { RotateCcw, Search, X } from "lucide-react"
import { ArticleCard } from "@/components/sections/article-card"
import { cn } from "@/lib/utils"
import type { Article } from "@/lib/data/insights"

export function InsightsExplorer({ articles, categories }: { articles: Article[]; categories: readonly string[] }) {
  const [q, setQ] = useState("")
  const [cat, setCat] = useState("All")

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: articles.length }
    for (const a of articles) c[a.category] = (c[a.category] ?? 0) + 1
    return c
  }, [articles])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    return articles.filter(
      (a) =>
        (cat === "All" || a.category === cat) &&
        (!term || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(term))
    )
  }, [articles, q, cat])

  const filtered = cat !== "All" || q.trim() !== ""
  const reset = () => {
    setQ("")
    setCat("All")
  }
  const tabs = ["All", ...categories.filter((c) => counts[c])]

  return (
    <div>
      {/* Toolbar */}
      <div className="overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-br from-mist to-white">
        <div className="flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">
              <span className="h-px w-6 bg-brand" />
              Explore
            </p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">Browse all insights</h2>
            <p className="mt-1.5 text-sm text-slate-500" aria-live="polite">
              Showing <span className="font-semibold text-navy">{results.length}</span> of {articles.length} articles
              {cat !== "All" && (
                <>
                  {" "}in <span className="font-semibold text-navy">{cat}</span>
                </>
              )}
            </p>
          </div>
          <div className="flex w-full items-center gap-2 md:w-auto">
            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="insight-search" className="sr-only">Search articles</label>
              <input
                id="insight-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search articles…"
                className="h-12 w-full rounded-full border border-navy/15 bg-white pr-10 pl-11 text-[15px] text-navy shadow-[0_10px_30px_-20px_rgba(23,35,52,0.4)] outline-none transition [&::-webkit-search-cancel-button]:hidden focus:border-brand focus:ring-3 focus:ring-brand/20"
              />
              {q && (
                <button onClick={() => setQ("")} aria-label="Clear search" className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-mist hover:text-navy">
                  <X className="size-4" />
                </button>
              )}
            </div>
            {filtered && (
              <button
                onClick={reset}
                className="inline-flex h-12 shrink-0 items-center gap-1.5 rounded-full border border-navy/15 bg-white px-4 text-sm font-semibold text-navy transition hover:border-brand hover:text-brand"
              >
                <RotateCcw className="size-4" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Category tabs: wrap on desktop, scroll sideways on small screens */}
        <div className="relative border-t border-navy/10 bg-white/70">
          <div
            role="tablist"
            aria-label="Filter by category"
            className="flex gap-2 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:px-7 lg:flex-wrap lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((c) => {
              const active = cat === c
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCat(c)}
                  className={cn(
                    "relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                    active ? "border-transparent text-white" : "border-navy/10 bg-white text-navy/70 hover:border-brand/40 hover:text-navy"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="cat-pill"
                      className="absolute inset-0 rounded-full bg-brand shadow-[0_10px_24px_-10px_rgba(244,119,33,0.8)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative">{c}</span>
                  <span
                    className={cn(
                      "relative min-w-6 rounded-full px-1.5 py-0.5 text-center text-[11px] leading-none font-bold",
                      active ? "bg-white/25 text-white" : "bg-mist text-slate-500"
                    )}
                  >
                    {counts[c]}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white lg:hidden" />
        </div>
      </div>

      {/* Results */}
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
        <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-navy/15 bg-mist/60 px-6 py-14 text-center">
          <Search className="size-8 text-brand" />
          <p className="mt-4 font-heading text-lg font-bold text-navy">No articles match your search yet.</p>
          <p className="mt-1 text-slate-600">Try another term, or browse all categories.</p>
          <button onClick={reset} className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600">
            <RotateCcw className="size-4" /> Show all articles
          </button>
        </div>
      )}
    </div>
  )
}
