/** Shared form definitions used by the client forms and the /api/inquiry handler. */

export type FormVariant = "contact" | "consultation" | "demo" | "partner" | "newsletter"

export const inquiryTypes = [
  "General business inquiry",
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
  "Enterprise Digital Transformation Advisory",
  "FinOps & Cloud Optimization",
  "AI, Data & Automation Consulting",
  "Web3 Readiness & Digital Asset Advisory",
  "Fintech & Digital Payments Transformation",
  "PMO-as-a-Service",
  "SME Digital Acceleration Programs",
  "GEN Pulse — Cloud Cost Intelligence",
  "GEN Nexus — Transformation Portfolio Management",
  "GEN Flow — Merchant Enablement & Payments",
  "GEN Elevate — SME Growth & Digitization",
  "GEN AIQ — Enterprise AI Adoption",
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
export const interestBySlug: Record<string, string> = {
  "digital-transformation": interestOptions[0],
  "finops-cloud": interestOptions[1],
  "ai-data-automation": interestOptions[2],
  "web3-advisory": interestOptions[3],
  "fintech-payments": interestOptions[4],
  pmo: interestOptions[5],
  "sme-acceleration": interestOptions[6],
  "gen-pulse": interestOptions[7],
  "gen-nexus": interestOptions[8],
  "gen-flow": interestOptions[9],
  "gen-elevate": interestOptions[10],
  "gen-aiq": interestOptions[11],
  "gen-core": interestOptions[12],
  "gen-engage": interestOptions[13],
  "gen-access": interestOptions[14],
  "gen-commerce": interestOptions[15],
  "gen-connect": interestOptions[16],
  "gen-terrain": interestOptions[17],
}

/** Maps ?type=<key> URL params to an inquiry type. */
export const inquiryTypeByKey: Record<string, string> = {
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
  "Technology / integration partner",
  "Reseller / channel partner",
  "Referral partner",
  "Strategic alliance",
  "Business development partner",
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
