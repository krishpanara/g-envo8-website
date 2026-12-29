"use client"

import { Fragment } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { BrainCircuit, QrCode, ShieldCheck, TrendingDown } from "lucide-react"
import { ProductMockup } from "@/components/sections/product-mockup"
import type { Mockup } from "@/lib/data/products"

// Deterministic node layout (avoids hydration mismatch).
const nodes = Array.from({ length: 28 }, (_, i) => {
  const x = ((i * 61) % 100) + ((i * 7) % 5)
  const y = ((i * 37) % 90) + 5
  return { x: Math.min(x, 98), y, r: (i % 3) + 1.2 }
})
const links: [number, number][] = []
nodes.forEach((a, i) =>
  nodes.forEach((b, j) => {
    if (j <= i) return
    const d = Math.hypot(a.x - b.x, a.y - b.y)
    if (d < 22) links.push([i, j])
  })
)

/** Subtle animated digital network graphic for dark hero backgrounds. */
export function NetworkBackground() {
  return (
    <svg className="pointer-events-none absolute inset-0 size-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {links.map(([i, j], k) => (
        <motion.line
          key={k}
          x1={nodes[i].x}
          y1={nodes[i].y}
          x2={nodes[j].x}
          y2={nodes[j].y}
          stroke={k % 5 === 0 ? "#F47721" : "#ffffff"}
          strokeOpacity={k % 5 === 0 ? 0.35 : 0.08}
          strokeWidth={0.12}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: k * 0.02, ease: "easeOut" }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.r * 0.22}
          fill={i % 4 === 0 ? "#F47721" : "#ffffff"}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.2, i % 4 === 0 ? 0.9 : 0.5, 0.2] }}
          transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: (i % 7) * 0.4 }}
        />
      ))}
    </svg>
  )
}

const heroMockup: Mockup = {
  kpis: [
    { label: "Cloud spend", value: "$184.2K", delta: "-6.4%" },
    { label: "Programs on track", value: "79%", delta: "+4%" },
    { label: "Active merchants", value: "8,412", delta: "+12%" },
  ],
  chart: "area",
  chartTitle: "Transformation value realized",
  listTitle: "Intelligent insights",
  rows: [
    { label: "Rightsize compute cluster", meta: "GEN Pulse", status: "good" },
    { label: "Vendor milestone at risk", meta: "GEN Nexus", status: "warn" },
    { label: "Automate invoice intake", meta: "GEN AIQ", status: "info" },
  ],
}

export function HeroDashboard() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, -60])
  return (
    <motion.div style={{ y }} className="relative">
      <motion.div initial={{ opacity: 0, y: 40, rotateX: 12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }} style={{ perspective: 1200 }}>
        <ProductMockup name="GEN Suite" mockup={heroMockup} />
      </motion.div>

      <FloatingCard className="-top-6 -left-10 hidden sm:flex" delay={0.9} icon={<BrainCircuit className="size-4" />} label="AI readiness score" value="68 / 100" />
      <FloatingCard className="top-1/3 -right-8 hidden sm:flex" delay={1.1} icon={<TrendingDown className="size-4" />} label="Cloud waste identified" value="$21.7K / mo" floatOffset={-8} />
      <FloatingCard className="-bottom-2 left-12 hidden sm:flex" delay={1.3} icon={<QrCode className="size-4" />} label="Merchants activated" value="+1,204 this month" floatOffset={10} />
      {/* Phones: no room to float, so the key signals sit in a tidy row below. */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-5 grid grid-cols-2 gap-3 sm:hidden"
      >
        {[
          { icon: <BrainCircuit className="size-4" />, label: "AI readiness", value: "68 / 100" },
          { icon: <TrendingDown className="size-4" />, label: "Cloud waste", value: "$21.7K / mo" },
        ].map((s) => (
          <div key={s.label} className="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white">{s.icon}</span>
            <span className="min-w-0">
              <span className="block truncate text-[10px] text-white/50">{s.label}</span>
              <span className="block truncate text-sm font-bold text-white">{s.value}</span>
            </span>
          </div>
        ))}
      </motion.div>
      <FloatingCard className="right-10 -bottom-8 hidden sm:flex" delay={1.5} icon={<ShieldCheck className="size-4" />} label="Governance" value="All controls passing" floatOffset={-6} />
    </motion.div>
  )
}

function FloatingCard({ className, delay, icon, label, value, floatOffset = 8 }: { className: string; delay: number; icon: React.ReactNode; label: string; value: string; floatOffset?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className={`absolute z-20 flex ${className}`}
    >
      <motion.div
        animate={{ y: [0, floatOffset, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-3 rounded-xl border border-white/10 bg-navy/80 px-3.5 py-2.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] backdrop-blur-xl"
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-white">{icon}</span>
        <span>
          <span className="block text-[10px] text-white/50">{label}</span>
          <span className="block text-xs font-bold text-white">{value}</span>
        </span>
      </motion.div>
    </motion.div>
  )
}

/** Animated headline: words rise in sequence. */
export function AnimatedHeadline({ parts }: { parts: { text: string; highlight?: boolean }[] }) {
  let idx = 0
  return (
    <h1 className="mt-6 text-[2.6rem] leading-[1.02] font-extrabold tracking-tight sm:text-6xl lg:text-[4.25rem]">
      {parts.map((p, pi) => (
        <span key={pi}>
          {p.text.split(" ").map((w) => {
            const i = idx++
            return (
              <Fragment key={i}>
              <span className="-mb-[0.22em] inline-block overflow-hidden pb-[0.22em] align-bottom">
                <motion.span
                  className={p.highlight ? "text-gradient-brand -mb-[0.2em] inline-block pb-[0.2em]" : "inline-block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.06, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
                  {w}
                </motion.span>
              </span>{" "}
              </Fragment>
            )
          })}
        </span>
      ))}
    </h1>
  )
}
