"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { Mockup } from "@/lib/data/products"

/**
 * Illustrative product interface. Replace with real product screenshots
 * (next/image) once supplied — see brief: "Use real product screenshots".
 */
export function ProductMockup({ name, mockup, className, compact }: { name: string; mockup: Mockup; className?: string; compact?: boolean }) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute -inset-6 rounded-[2rem] bg-brand/20 blur-3xl" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0f1a29] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <div className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/40">app.genov8tech.io/{name.toLowerCase().replace(/\s+/g, "-")}</div>
        </div>

        <div className="flex">
          {!compact && (
            <aside className="hidden w-14 shrink-0 flex-col items-center gap-3 border-r border-white/5 py-4 sm:flex">
              <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-[10px] font-bold text-white">G8</span>
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className={cn("size-8 rounded-lg", i === 0 ? "bg-white/10" : "bg-white/[0.03]")} />
              ))}
            </aside>
          )}

          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-white/40">Dashboard</p>
                <p className="font-heading text-sm font-bold text-white">{name}</p>
              </div>
              <span className="rounded-md border border-white/10 px-2 py-1 text-[10px] text-white/50">Last 30 days</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {mockup.kpis.map((k, i) => (
                <motion.div
                  key={k.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="rounded-xl border border-white/5 bg-white/[0.04] p-2.5 sm:p-3"
                >
                  <p className="line-clamp-2 min-h-[2.4em] text-[10px] leading-tight text-white/45 sm:line-clamp-none sm:min-h-0 sm:truncate sm:leading-normal">{k.label}</p>
                  <p className="mt-1 truncate font-heading text-sm font-bold text-white sm:text-base">{k.value}</p>
                  {k.delta && <p className={cn("text-[10px] font-semibold", k.delta.startsWith("-") && !k.label.toLowerCase().includes("spend") && !k.label.toLowerCase().includes("risk") ? "text-red-400" : "text-emerald-400")}>{k.delta}</p>}
                </motion.div>
              ))}
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-5">
              <div className="rounded-xl border border-white/5 bg-white/[0.04] p-3 sm:col-span-3">
                <p className="text-[11px] font-medium text-white/60">{mockup.chartTitle}</p>
                <div className="mt-2 h-28">
                  <Chart kind={mockup.chart} />
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.04] p-3 sm:col-span-2">
                <p className="text-[11px] font-medium text-white/60">{mockup.listTitle}</p>
                <ul className="mt-2 space-y-2">
                  {mockup.rows.map((r, i) => (
                    <motion.li
                      key={r.label}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.12 }}
                      className="flex items-center gap-2"
                    >
                      <span className={cn("size-1.5 shrink-0 rounded-full", r.status === "good" ? "bg-emerald-400" : r.status === "warn" ? "bg-brand" : "bg-sky-400")} />
                      <span className="min-w-0 flex-1 truncate text-[11px] text-white/75">{r.label}</span>
                      <span className="shrink-0 text-[10px] text-white/40">{r.meta}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="relative mt-3 text-center text-[11px] text-white/35">Illustrative interface · sample data</p>
    </div>
  )
}

const areaPath = "M0,80 C20,72 35,60 55,62 C75,64 90,40 110,42 C130,44 145,30 165,26 C185,22 200,34 220,20 L240,14"

function Chart({ kind }: { kind: Mockup["chart"] }) {
  const draw = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.4, ease: "easeInOut" as const } }

  if (kind === "area")
    return (
      <svg viewBox="0 0 240 100" className="size-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="g8-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#F47721" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F47721" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 50, 75].map((y) => <line key={y} x1="0" x2="240" y1={y} y2={y} stroke="white" strokeOpacity="0.05" />)}
        <motion.path d={`${areaPath} L240,100 L0,100 Z`} fill="url(#g8-area)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 0.8 }} />
        <motion.path d="M0,85 C40,80 80,70 120,60 C160,50 200,44 240,36" fill="none" stroke="white" strokeOpacity="0.25" strokeDasharray="4 4" strokeWidth="1.2" {...draw} />
        <motion.path d={areaPath} fill="none" stroke="#F47721" strokeWidth="2.2" strokeLinecap="round" {...draw} />
      </svg>
    )

  if (kind === "bar" || kind === "pipeline") {
    const bars = kind === "bar" ? [42, 58, 50, 72, 64, 86, 78, 92] : [95, 74, 52, 34, 20]
    return (
      <div className={cn("flex size-full items-end gap-1.5", kind === "pipeline" && "flex-col items-stretch justify-center gap-1.5")}>
        {bars.map((h, i) =>
          kind === "bar" ? (
            <motion.div
              key={i}
              className={cn("flex-1 rounded-t-md", i === bars.length - 1 ? "bg-brand" : "bg-white/15")}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: "easeOut" }}
            />
          ) : (
            <motion.div
              key={i}
              className="h-4 rounded-md bg-gradient-to-r from-brand to-brand/40"
              initial={{ width: 0 }}
              whileInView={{ width: `${h}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: "easeOut" }}
            />
          )
        )}
      </div>
    )
  }

  if (kind === "donut") {
    const segs = [
      { v: 0.32, c: "#F47721" },
      { v: 0.26, c: "#ffb37a" },
      { v: 0.22, c: "#38bdf8" },
      { v: 0.2, c: "rgba(255,255,255,0.2)" },
    ]
    let acc = 0
    const C = 2 * Math.PI * 36
    return (
      <div className="flex size-full items-center gap-4">
        <svg viewBox="0 0 100 100" className="h-full -rotate-90">
          <circle cx="50" cy="50" r="36" fill="none" stroke="white" strokeOpacity="0.05" strokeWidth="14" />
          {segs.map((s, i) => {
            const offset = -acc * C
            acc += s.v
            return (
              <motion.circle
                key={i}
                cx="50"
                cy="50"
                r="36"
                fill="none"
                stroke={s.c}
                strokeWidth="14"
                strokeDasharray={`${s.v * C - 2} ${C}`}
                strokeDashoffset={offset}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.15 }}
              />
            )
          })}
        </svg>
        <ul className="space-y-1.5 text-[10px] text-white/60">
          {["Data", "Skills", "Process", "Governance"].map((l, i) => (
            <li key={l} className="flex items-center gap-1.5">
              <span className="size-2 rounded-sm" style={{ background: segs[i].c }} /> {l}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (kind === "radar") {
    const pts = [0.85, 0.6, 0.75, 0.45, 0.7, 0.55]
    const toXY = (r: number, i: number) => {
      const a = (Math.PI * 2 * i) / pts.length - Math.PI / 2
      return `${50 + Math.cos(a) * 42 * r},${50 + Math.sin(a) * 42 * r}`
    }
    return (
      <svg viewBox="0 0 100 100" className="mx-auto h-full">
        {[1, 0.66, 0.33].map((r) => (
          <polygon key={r} points={pts.map((_, i) => toXY(r, i)).join(" ")} fill="none" stroke="white" strokeOpacity="0.1" />
        ))}
        <motion.polygon
          points={pts.map((r, i) => toXY(r, i)).join(" ")}
          fill="#F47721"
          fillOpacity="0.3"
          stroke="#F47721"
          strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>
    )
  }

  // map
  const dots = Array.from({ length: 42 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 53) % 100, s: (i % 5) + 2 }))
  return (
    <div className="relative size-full overflow-hidden rounded-lg bg-[#0b1420]">
      <svg viewBox="0 0 100 60" className="absolute inset-0 size-full" preserveAspectRatio="none">
        <path d="M5,40 C15,20 30,18 40,28 C50,38 60,12 75,15 C88,18 95,32 98,45 L98,60 L5,60 Z" fill="white" fillOpacity="0.04" />
        <motion.path d="M10,50 L30,30 L55,38 L80,20 L95,28" fill="none" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="0.8" strokeDasharray="2 2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
      </svg>
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-brand"
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, opacity: 0.4 + (d.s / 12) }}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.02 }}
        />
      ))}
    </div>
  )
}
