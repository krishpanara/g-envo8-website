"use client"

import { useState, useSyncExternalStore } from "react"
import { useLocationSearch } from "@/lib/use-client-value"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import {
  budgetOptions,
  contactMethods,
  countries,
  industryOptions,
  inquiryTypeByKey,
  inquiryTypes,
  interestBySlug,
  interestOptions,
  industryBySlug,
  partnerMarkets,
  partnershipModels,
  validateInquiry,
  type FormVariant,
  type InquiryPayload,
} from "@/lib/forms"

type Props = {
  variant?: Exclude<FormVariant, "newsletter">
  defaultInquiryType?: string
  defaultInterest?: string
  defaultIndustry?: string
  submitLabel?: string
  /** Read ?type=, ?interest= and ?industry= from the URL to prefill the form. */
  readQuery?: boolean
  className?: string
}

type Values = Partial<InquiryPayload>

export function InquiryForm({ readQuery, ...props }: Props) {
  const search = useLocationSearch()
  if (!readQuery) return <InquiryFormInner {...props} />
  const q = new URLSearchParams(search)
  const type = q.get("type")
  const interest = q.get("interest")
  const industry = q.get("industry")
  return (
    <InquiryFormInner
      key={search}
      {...props}
      defaultInquiryType={(type && inquiryTypeByKey[type]) || props.defaultInquiryType}
      defaultInterest={(interest && interestBySlug[interest]) || props.defaultInterest}
      defaultIndustry={(industry && industryBySlug[industry]) || props.defaultIndustry}
    />
  )
}

function InquiryFormInner({ variant = "contact", defaultInquiryType, defaultInterest, defaultIndustry, submitLabel, className }: Omit<Props, "readQuery">) {
  const [values, setValues] = useState<Values>({
    variant,
    inquiryType: defaultInquiryType,
    interest: defaultInterest,
    industry: defaultIndustry,
    partnerMarket: variant === "partner" ? "Philippines" : undefined,
    contactMethod: "Email",
    country: "Philippines",
  })
  const tz = useSyncExternalStore(noopSubscribe, timeZone, () => "")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key as string]) setErrors((e) => ({ ...e, [key]: "" }))
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const payload: Values = {
      ...values,
      company_url: String(form.get("company_url") ?? ""),
      timezone: timeZone(),
      page: window.location.pathname,
      source: readAttribution(),
    }
    const errs = validateInquiry(payload)
    setErrors(errs)
    if (Object.keys(errs).length) {
      toast.error("Please review the highlighted fields.")
      return
    }
    setStatus("sending")
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) })
      const data = await res.json()
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors)
        throw new Error(data.error ?? "Submission failed")
      }
      setStatus("done")
      window.dispatchEvent(new CustomEvent("g8:lead", { detail: { variant, interest: payload.interest } }))
    } catch (err) {
      setStatus("idle")
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    }
  }

  const label =
    submitLabel ?? (variant === "partner" ? "Become a G-enov8 Partner" : variant === "demo" ? "Request a Demo" : variant === "consultation" ? "Request a Consultation" : "Submit Inquiry")

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center px-4 py-14 text-center"
            role="status"
          >
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}>
              <CheckCircle2 className="size-16 text-brand" />
            </motion.div>
            <h3 className="mt-6 text-2xl font-bold text-navy">Thank you — we have received your {variant === "partner" ? "application" : "inquiry"}.</h3>
            <p className="mt-3 max-w-md text-slate-600">
              A member of the G-enov8 team will review your details and contact you via your preferred method, usually within {variant === "partner" ? "five" : "two"} business days.
            </p>
            <Button asChild variant="outline-navy" size="lg" className="mt-8">
              <Link href="/insights">Explore our insights while you wait</Link>
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Honeypot */}
            <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
              <label>
                Website URL <input type="text" name="company_url" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <Field id="fullName" label={variant === "partner" ? "Name" : "Full name"} required error={errors.fullName}>
              <Input id="fullName" autoComplete="name" value={values.fullName ?? ""} onChange={(e) => set("fullName", e.target.value)} />
            </Field>
            <Field id="email" label="Business email" required error={errors.email}>
              <Input id="email" type="email" autoComplete="email" value={values.email ?? ""} onChange={(e) => set("email", e.target.value)} />
            </Field>
            <Field id="company" label="Company / organization" required error={errors.company}>
              <Input id="company" autoComplete="organization" value={values.company ?? ""} onChange={(e) => set("company", e.target.value)} />
            </Field>
            <Field id="position" label="Position">
              <Input id="position" autoComplete="organization-title" value={values.position ?? ""} onChange={(e) => set("position", e.target.value)} />
            </Field>
            <Field id="country" label="Country" required error={errors.country}>
              <SelectField id="country" value={values.country} onChange={(v) => set("country", v)} options={countries} placeholder="Select country" />
            </Field>
            {variant === "partner" ? (
              <Field id="website" label="Company website" error={errors.website}>
                <Input id="website" type="url" placeholder="https://" value={values.website ?? ""} onChange={(e) => set("website", e.target.value)} />
              </Field>
            ) : (
              <Field id="phone" label="Contact number" hint="Include country code" error={errors.phone}>
                <Input id="phone" type="tel" autoComplete="tel" placeholder="+63 917 123 4567" value={values.phone ?? ""} onChange={(e) => set("phone", e.target.value)} />
              </Field>
            )}

            {variant === "partner" ? (
              <>
                <Field id="offering" label="Technology or service offered" required error={errors.offering}>
                  <Input id="offering" value={values.offering ?? ""} onChange={(e) => set("offering", e.target.value)} />
                </Field>
                <Field id="partnershipModel" label="Proposed partnership model" required error={errors.partnershipModel}>
                  <SelectField id="partnershipModel" value={values.partnershipModel} onChange={(v) => set("partnershipModel", v)} options={partnershipModels} placeholder="Select a model" />
                </Field>
                <Field id="partnerMarket" label="Partnership market" className="sm:col-span-2">
                  <RadioGroup id="partnerMarket" value={values.partnerMarket} onValueChange={(v) => set("partnerMarket", v)} className="flex min-h-10 flex-wrap items-center gap-x-5 gap-y-2">
                    {partnerMarkets.map((m) => (
                      <label key={m} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                        <RadioGroupItem value={m} /> {m === "International" ? "International (outside the Philippines)" : m === "Both" ? "Philippines & international" : m}
                      </label>
                    ))}
                  </RadioGroup>
                </Field>
                <Field id="proposal" label="Partnership proposal" className="sm:col-span-2">
                  <Textarea
                    id="proposal"
                    rows={4}
                    placeholder="Describe the proposed collaboration, target markets and the value for both organizations."
                    value={values.proposal ?? ""}
                    onChange={(e) => set("proposal", e.target.value)}
                  />
                </Field>
              </>
            ) : (
              <>
                <Field id="industry" label="Industry">
                  <SelectField id="industry" value={values.industry} onChange={(v) => set("industry", v)} options={industryOptions} placeholder="Select industry" />
                </Field>
                {variant === "demo" ? (
                  <Field id="interest" label="Product to demo" required error={errors.interest}>
                    <SelectField id="interest" value={values.interest} onChange={(v) => set("interest", v)} options={interestOptions.slice(7, 18)} placeholder="Select a product" />
                  </Field>
                ) : (
                  <Field id="inquiryType" label="Inquiry type" required error={errors.inquiryType}>
                    <SelectField id="inquiryType" value={values.inquiryType} onChange={(v) => set("inquiryType", v)} options={inquiryTypes} placeholder="Select inquiry type" />
                  </Field>
                )}
                {variant !== "demo" && (
                  <Field id="interest" label="Service or product of interest" className="sm:col-span-2">
                    <SelectField id="interest" value={values.interest} onChange={(v) => set("interest", v)} options={interestOptions} placeholder="Select a service or product" />
                  </Field>
                )}
                <Field id="budget" label="Estimated project budget" hint="Optional" className={variant === "demo" ? "sm:col-span-2" : undefined}>
                  <SelectField id="budget" value={values.budget} onChange={(v) => set("budget", v)} options={budgetOptions} placeholder="Select a range" />
                </Field>
                {variant !== "demo" && (
                  <Field id="contactMethod" label="Preferred contact method">
                    <RadioGroup id="contactMethod" value={values.contactMethod} onValueChange={(v) => set("contactMethod", v)} className="flex h-10 flex-wrap items-center gap-4">
                      {contactMethods.map((m) => (
                        <label key={m} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                          <RadioGroupItem value={m} /> {m}
                        </label>
                      ))}
                    </RadioGroup>
                  </Field>
                )}
                {variant !== "demo" && values.contactMethod === "Video meeting" && (
                  <Field id="meetingTime" label="Preferred meeting date & time" hint={tz ? `Your time zone: ${tz}` : undefined} className="sm:col-span-2">
                    <Input id="meetingTime" type="datetime-local" value={values.meetingTime ?? ""} onChange={(e) => set("meetingTime", e.target.value)} />
                  </Field>
                )}
                {variant === "demo" && (
                  <Field id="meetingTime" label="Preferred demo date & time" hint={tz ? `Optional · your time zone: ${tz}` : "Optional"} className="sm:col-span-2">
                    <Input id="meetingTime" type="datetime-local" value={values.meetingTime ?? ""} onChange={(e) => set("meetingTime", e.target.value)} />
                  </Field>
                )}
              </>
            )}

            <Field
              id="message"
              label={variant === "partner" ? "Message" : "Project description"}
              hint="Optional"
              className="sm:col-span-2"
            >
              <Textarea
                id="message"
                rows={5}
                placeholder={variant === "partner" ? "Anything else we should know?" : "Tell us about your goals, timeline and current challenges."}
                value={values.message ?? ""}
                onChange={(e) => set("message", e.target.value)}
              />
            </Field>

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-600">
                <Checkbox checked={!!values.consent} onCheckedChange={(c) => set("consent", c === true)} className="mt-0.5" aria-invalid={!!errors.consent} />
                <span>
                  I agree to G-enov8 Technologies processing my details to respond to this inquiry, as described in the{" "}
                  <Link href="/privacy" className="font-medium text-brand underline-offset-2 hover:underline">
                    Privacy Notice
                  </Link>
                  .
                </span>
              </label>
              {errors.consent && <p className="mt-1.5 text-sm text-destructive">{errors.consent}</p>}
            </div>

            <div className="sm:col-span-2">
              <Button type="submit" variant="brand" size="xl" className="w-full sm:w-auto" disabled={status === "sending"}>
                {status === "sending" ? <Loader2 className="animate-spin" /> : null}
                {status === "sending" ? "Submitting…" : label}
                {status !== "sending" && <ArrowRight />}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({ id, label, required, hint, error, className, children }: { id: string; label: string; required?: boolean; hint?: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("grid content-start gap-2", className, "[&_input]:h-11 [&_input]:rounded-lg [&_button[role=combobox]]:h-11! [&_button[role=combobox]]:w-full [&_button[role=combobox]]:rounded-lg [&_textarea]:rounded-lg")}>
      <Label htmlFor={id} className="text-[13px] font-semibold text-navy">
        {label}
        {required && <span className="text-brand">*</span>}
        {hint && <span className="font-normal text-slate-400">· {hint}</span>}
      </Label>
      <div aria-invalid={!!error} className="[&[aria-invalid=true]_input]:border-destructive [&[aria-invalid=true]_button]:border-destructive">
        {children}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

function SelectField({ id, value, onChange, options, placeholder }: { id: string; value?: string; onChange: (v: string) => void; options: readonly string[]; placeholder: string }) {
  return (
    <Select value={value ?? ""} onValueChange={onChange}>
      <SelectTrigger id={id} className="bg-white">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function readAttribution(): Record<string, string> | undefined {
  try {
    const raw = sessionStorage.getItem("g8_attribution")
    return raw ? JSON.parse(raw) : undefined
  } catch {
    return undefined
  }
}

function timeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}

const noopSubscribe = () => () => {}
