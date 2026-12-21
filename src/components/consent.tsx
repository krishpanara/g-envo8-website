"use client"

import { useEffect } from "react"
import Link from "next/link"
import Script from "next/script"
import { AnimatePresence, motion } from "framer-motion"
import { Cookie } from "lucide-react"
import { Button } from "@/components/ui/button"
import { setLocalStorage, useLocalStorage } from "@/lib/use-client-value"

const KEY = "g8_consent"
type Consent = "granted" | "denied" | null

/**
 * Cookie & privacy consent + GA4. Analytics only loads after the visitor
 * accepts. Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXX) to enable GA4.
 * Lead events are sent when forms dispatch the `g8:lead` event.
 */
export function ConsentAndAnalytics() {
  const stored = useLocalStorage(KEY)
  const ready = stored !== undefined // false during SSR / hydration
  const consent = (stored ?? null) as Consent
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  useEffect(() => {
    captureAttribution()
  }, [])

  useEffect(() => {
    if (consent !== "granted") return
    const onLead = (e: Event) => {
      const detail = (e as CustomEvent).detail ?? {}
      const w = window as unknown as { gtag?: (...args: unknown[]) => void }
      w.gtag?.("event", "generate_lead", { form_variant: detail.variant, interest: detail.interest })
    }
    window.addEventListener("g8:lead", onLead)
    return () => window.removeEventListener("g8:lead", onLead)
  }, [consent])

  const decide = (value: Exclude<Consent, null>) => setLocalStorage(KEY, value)

  return (
    <>
      {consent === "granted" && gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      <AnimatePresence>
        {ready && consent === null && (
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.8 }}
            className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl rounded-2xl border border-navy/10 bg-white p-5 shadow-[0_30px_60px_-20px_rgba(23,35,52,0.4)] sm:left-6 sm:right-auto"
            role="dialog"
            aria-label="Cookie consent"
          >
            <div className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand">
                <Cookie className="size-5" />
              </span>
              <div>
                <p className="font-heading font-bold text-navy">We value your privacy</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  We use essential cookies to run this site and, with your consent, analytics to improve it. See our{" "}
                  <Link href="/privacy" className="font-medium text-brand hover:underline">Privacy Notice</Link>.
                </p>
                <div className="mt-4 flex gap-2">
                  <Button variant="brand" size="lg" onClick={() => decide("granted")}>Accept all</Button>
                  <Button variant="outline-navy" size="lg" onClick={() => decide("denied")}>Essential only</Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/** Stores first-touch campaign parameters for the session (sent with forms only if the visitor consents). */
function captureAttribution() {
  try {
    if (sessionStorage.getItem("g8_attribution")) return
    const q = new URLSearchParams(window.location.search)
    const data: Record<string, string> = {}
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "li_fat_id"]) {
      const v = q.get(k)
      if (v) data[k] = v
    }
    if (document.referrer && !document.referrer.includes(window.location.host)) data.referrer = document.referrer
    data.landing_page = window.location.pathname
    sessionStorage.setItem("g8_attribution", JSON.stringify(data))
  } catch {
    /* storage unavailable */
  }
}
