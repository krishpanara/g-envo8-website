"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function NewsletterForm({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const id = useId()
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      toast.error("Please enter a valid email address.")
      return
    }
    setStatus("sending")
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ variant: "newsletter", email, consent: true, page: window.location.pathname }),
      })
      if (!res.ok) throw new Error()
      setStatus("done")
      toast.success("You're subscribed. Thank you!")
    } catch {
      setStatus("idle")
      toast.error("Subscription failed. Please try again.")
    }
  }

  const dark = tone === "dark"
  return (
    <form onSubmit={onSubmit} className={cn("w-full", className)} noValidate>
      <div className={cn("flex flex-col gap-3 rounded-2xl p-2 sm:flex-row", dark ? "glass-dark" : "border border-navy/10 bg-white shadow-sm")}>
        <label htmlFor={id} className="sr-only">Email address</label>
        <input
          id={id}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your business email"
          disabled={status === "done"}
          className={cn("h-12 flex-1 rounded-xl bg-transparent px-4 text-[15px] outline-none", dark ? "text-white placeholder:text-white/40" : "text-navy placeholder:text-slate-400")}
        />
        <button
          type="submit"
          disabled={status !== "idle"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-[15px] font-semibold text-white transition hover:bg-brand-600 disabled:opacity-80"
        >
          {status === "sending" && <Loader2 className="size-4 animate-spin" />}
          {status === "done" ? <><Check className="size-4" /> Subscribed</> : <>Subscribe <ArrowRight className="size-4" /></>}
        </button>
      </div>
      <p className={cn("mt-3 text-xs", dark ? "text-white/40" : "text-slate-500")}>
        By subscribing you agree to receive occasional emails from G-enov8 and to our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-brand">Privacy Notice</Link>. Unsubscribe at any time.
      </p>
    </form>
  )
}
