"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function ProcessSteps({ steps, tone = "light" }: { steps: { step?: string; title: string; description: string }[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark"
  return (
    <div className="relative">
      {/* connecting line (desktop) */}
      <div className={cn("absolute top-7 right-[10%] left-[10%] hidden h-px lg:block", dark ? "bg-white/10" : "bg-navy/10")}>
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-brand via-brand to-brand/30"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </div>
      <ol className={cn("relative grid gap-8", steps.length === 3 ? "lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-5")}>
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.2 + i * 0.18, duration: 0.6 }}
            className="relative flex flex-col items-start lg:items-center lg:text-center"
          >
            <span
              className={cn(
                "relative z-10 flex size-14 items-center justify-center rounded-2xl font-heading text-lg font-extrabold",
                i === 0 ? "bg-brand text-white shadow-[0_12px_30px_-10px_rgba(244,119,33,0.8)]" : dark ? "border border-white/15 bg-navy text-white" : "border border-navy/10 bg-white text-navy shadow-sm"
              )}
            >
              {s.step ?? String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={cn("mt-5 text-xl font-extrabold tracking-wide", dark ? "text-white" : "text-navy")}>{s.title}</h3>
            <p className={cn("mt-2 max-w-xs text-[15px] leading-relaxed", dark ? "text-white/60" : "text-slate-600")}>{s.description}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
