/** Shared form definitions used by the client forms and the /api/inquiry handler. */

export type FormVariant = "contact" | "consultation" | "demo" | "partner" | "newsletter"

export const inquiryTypes = [
  "General business inquiry",
  "Enterprise AI consultation",
  "Consulting services",
  "SaaS product inquiry",
  "Software development",
  "Strategic partnership",
  "Reseller opportunity",
  "Request a proposal",
  "Other",
] as const

export const partnerMarkets = ["Philippines", "International", "Both"] as const

export const industryOptions = [
  "Banking, Financial Services & Insurance",
  "Government & Public Sector",
  "Retail & E-commerce",
  "Telecommunications",
  "Manufacturing",
  "Healthcare",
  "Cooperative / SME",
  "Technology",
  "Other",
] as const

/** Maps /industries/{slug} to the matching form option (for ?industry= prefill). */
export const industryBySlug: Record<string, string> = {
  "banking-financial-services": "Banking, Financial Services & Insurance",
  "government-public-sector": "Government & Public Sector",
  "retail-ecommerce": "Retail & E-commerce",
  telecommunications: "Telecommunications",
  manufacturing: "Manufacturing",
  healthcare: "Healthcare",
}

export const interestOptions = [
  "Enterprise AI, Data & Intelligent Automation",
  "GEN AIQ — Enterprise AI Platform",
  "Enterprise Digital Transformation Advisory",
  "FinOps & Cloud Optimization",
  "Web3 Readiness & Digital Asset Advisory",
  "Fintech & Digital Payments Transformation",
  "PMO-as-a-Service",
  "SME Digital Acceleration Programs",
  "GEN Pulse — Cloud Cost Intelligence",
  "GEN Nexus — Transformation Portfolio Management",
  "GEN Flow — Merchant Enablement & Payments",
  "GEN Elevate — SME Growth & Digitization",
  "GEN Core — ERP",
  "GEN Engage — CRM",
  "GEN Access — Portals",
  "GEN Commerce — E-commerce",
  "GEN Connect — IoT",
  "GEN Terrain — GIS",
  "Custom software development",
  "Not sure yet",
] as const

/** Maps ?interest=<slug> URL params to an interest option. */
export const interestBySlug: Record<string, (typeof interestOptions)[number]> = {
  "enterprise-ai": "Enterprise AI, Data & Intelligent Automation",
  "gen-aiq": "GEN AIQ — Enterprise AI Platform",
  "digital-transformation": "Enterprise Digital Transformation Advisory",
  "finops-cloud": "FinOps & Cloud Optimization",
  "web3-advisory": "Web3 Readiness & Digital Asset Advisory",
  "fintech-payments": "Fintech & Digital Payments Transformation",
  pmo: "PMO-as-a-Service",
  "sme-acceleration": "SME Digital Acceleration Programs",
  "gen-pulse": "GEN Pulse — Cloud Cost Intelligence",
  "gen-nexus": "GEN Nexus — Transformation Portfolio Management",
  "gen-flow": "GEN Flow — Merchant Enablement & Payments",
  "gen-elevate": "GEN Elevate — SME Growth & Digitization",
  "gen-core": "GEN Core — ERP",
  "gen-engage": "GEN Engage — CRM",
  "gen-access": "GEN Access — Portals",
  "gen-commerce": "GEN Commerce — E-commerce",
  "gen-connect": "GEN Connect — IoT",
  "gen-terrain": "GEN Terrain — GIS",
}

/** Maps ?type=<key> URL params to an inquiry type. */
export const inquiryTypeByKey: Record<string, string> = {
  ai: "Enterprise AI consultation",
  consulting: "Consulting services",
  proposal: "Request a proposal",
  partner: "Strategic partnership",
  reseller: "Reseller opportunity",
  saas: "SaaS product inquiry",
  software: "Software development",
}

export const budgetOptions = [
  "Under USD 10,000",
  "USD 10,000 – 50,000",
  "USD 50,000 – 150,000",
  "USD 150,000+",
  "Not yet defined",
] as const

export const contactMethods = ["Email", "Phone", "Video meeting"] as const

export const partnershipModels = [
  "AI technology / solution partner",
  "Technology / integration partner",
  "Reseller / channel partner",
  "Referral partner",
  "Strategic alliance",
  "Business development partner",
  "Joint commercialization",
  "Other",
] as const

// Common markets first; "Other" lets visitors from anywhere submit.
export const countries = [
  "Philippines", "Singapore", "Malaysia", "Indonesia", "Vietnam", "Thailand", "Australia", "New Zealand",
  "Japan", "South Korea", "Hong Kong", "China", "Taiwan", "India", "United Arab Emirates", "Saudi Arabia",
  "Qatar", "United Kingdom", "Ireland", "Germany", "France", "Netherlands", "Switzerland", "Spain", "Italy",
  "United States", "Canada", "Mexico", "Brazil", "South Africa", "Nigeria", "Kenya", "Other",
] as const

export type InquiryPayload = {
  variant: FormVariant
  fullName?: string
  email: string
  company?: string
  position?: string
  country?: string
  phone?: string
  industry?: string
  inquiryType?: string
  interest?: string
  budget?: string
  contactMethod?: string
  message?: string
  website?: string
  offering?: string
  partnershipModel?: string
  partnerMarket?: string
  proposal?: string
  meetingTime?: string
  consent?: boolean
  // attribution (captured only with consent)
  source?: Record<string, string>
  timezone?: string
  page?: string
  // honeypot
  company_url?: string
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateInquiry(p: Partial<InquiryPayload>): Record<string, string> {
  const e: Record<string, string> = {}
  if (!p.email || !emailRe.test(p.email)) e.email = "Please enter a valid business email."
  if (p.variant === "newsletter") return e
  if (!p.fullName || p.fullName.trim().length < 2) e.fullName = "Please enter your full name."
  if (!p.company || p.company.trim().length < 2) e.company = "Please enter your company or organization."
  if (!p.country) e.country = "Please select your country."
  if (p.phone && !/^[+()\d\s.-]{7,20}$/.test(p.phone)) e.phone = "Use international format, e.g. +63 917 123 4567."
  if (p.variant === "partner") {
    if (!p.offering || p.offering.trim().length < 2) e.offering = "Tell us what technology or service you offer."
    if (!p.partnershipModel) e.partnershipModel = "Select a partnership model."
    if (p.website && !/^https?:\/\/\S+\.\S+/.test(p.website)) e.website = "Enter a full URL, e.g. https://example.com."
  } else if (p.variant !== "demo" && !p.inquiryType) {
    e.inquiryType = "Select an inquiry type."
  }
  if (p.variant === "demo" && !p.interest) e.interest = "Select the product you would like to see."
  if (!p.consent) e.consent = "Please accept the privacy notice to continue."
  return e
}
