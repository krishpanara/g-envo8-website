import type { FormVariant } from "@/lib/forms"

/** Reusable campaign landing pages (/get-started/[slug]). */
export type Campaign = {
  slug: string
  eyebrow: string
  title: string
  description: string
  offer: string
  benefits: string[]
  steps: { title: string; description: string }[]
  formVariant: FormVariant
  interest: string
  /** Preselected inquiry type (defaults to "Consulting services"). */
  inquiryType?: string
  related: { service?: string; product?: string }
}

export const campaigns: Campaign[] = [
  {
    slug: "digital-maturity-assessment",
    eyebrow: "Enterprise Transformation",
    title: "Request a Digital Maturity Assessment",
    description: "Understand where your organization stands today — and what it will take to get where you need to be.",
    offer: "Digital Maturity Assessment",
    benefits: ["Baseline of people, process, data and technology", "Gap analysis against your strategic goals", "Prioritized opportunities and quick wins", "Executive summary for leadership"],
    steps: [
      { title: "Discover", description: "Understand your business objectives and current challenges." },
      { title: "Evaluate", description: "Identify gaps, opportunities and priorities." },
      { title: "Plan", description: "Define recommended initiatives and practical next steps." },
    ],
    formVariant: "consultation",
    interest: "Enterprise Digital Transformation Advisory",
    related: { service: "digital-transformation", product: "gen-nexus" },
  },
  {
    slug: "cloud-cost-assessment",
    eyebrow: "FinOps & Cloud",
    title: "Optimize Cloud Costs",
    description: "Find out where your cloud spend is going and where you can optimize — without slowing down your teams.",
    offer: "Cloud Cost Assessment",
    benefits: ["Spend and utilization baseline", "Allocation and tagging review", "Prioritized savings opportunities", "FinOps maturity snapshot"],
    steps: [
      { title: "Discover", description: "Understand your cloud objectives and cost challenges." },
      { title: "Evaluate", description: "Identify savings opportunities and priorities." },
      { title: "Plan", description: "Define recommended actions and practical next steps." },
    ],
    formVariant: "consultation",
    interest: "FinOps & Cloud Optimization",
    related: { service: "finops-cloud", product: "gen-pulse" },
  },
  {
    slug: "ai-readiness-consultation",
    eyebrow: "Enterprise AI",
    title: "Book an AI Consultation",
    description: "Identify the AI, generative AI and automation opportunities worth pursuing, and what your organization needs to adopt them responsibly.",
    offer: "Enterprise AI Consultation",
    benefits: ["AI readiness snapshot", "High-value use-case identification across automation, generative AI and data", "Data, security and governance considerations", "Recommended next steps and pilot options"],
    steps: [
      { title: "Discover", description: "Understand your business objectives, challenges and AI opportunities." },
      { title: "Evaluate", description: "Identify potential opportunities, priorities and organizational considerations." },
      { title: "Plan", description: "Define recommended initiatives and practical next steps for AI adoption." },
    ],
    formVariant: "consultation",
    interest: "Enterprise AI, Data & Intelligent Automation",
    inquiryType: "Enterprise AI consultation",
    related: { service: "enterprise-ai", product: "gen-aiq" },
  },
  {
    slug: "payment-ecosystem-consultation",
    eyebrow: "Digital Payments",
    title: "Request a Payment Ecosystem Consultation",
    description: "Design a payment and merchant ecosystem that drives adoption, activation and financial inclusion.",
    offer: "Payment Ecosystem Consultation",
    benefits: ["Current-state payment ecosystem review", "Merchant onboarding and activation design", "Integration and settlement considerations", "Program roadmap"],
    steps: [
      { title: "Discover", description: "Understand your payment goals and current challenges." },
      { title: "Evaluate", description: "Identify opportunities, priorities and considerations." },
      { title: "Plan", description: "Define recommended initiatives and practical next steps." },
    ],
    formVariant: "consultation",
    interest: "Fintech & Digital Payments Transformation",
    related: { service: "fintech-payments", product: "gen-flow" },
  },
  {
    slug: "product-demo",
    eyebrow: "GEN Suite",
    title: "Book a Product Demonstration",
    description: "See how GEN Suite platforms and G-enov8 business systems can support your organization.",
    offer: "Product Demo",
    benefits: ["Guided walkthrough tailored to your use case", "Q&A with our solutions team", "Deployment and onboarding overview", "Next steps and proposal options"],
    steps: [
      { title: "Discover", description: "Understand your business objectives, challenges and opportunities." },
      { title: "Evaluate", description: "Identify potential opportunities, priorities and organizational considerations." },
      { title: "Plan", description: "Define recommended initiatives and practical next steps for adoption." },
    ],
    formVariant: "demo",
    interest: "",
    related: {},
  },
  {
    slug: "sme-digitization-program",
    eyebrow: "SME Acceleration",
    title: "Apply for an SME Digitization Program",
    description: "For SMEs, cooperatives and organizations that want to bring digital tools, payments and markets to small businesses.",
    offer: "SME Digitization Program",
    benefits: ["Business digitization tools", "Digital payment enablement", "Learning and financial literacy modules", "Marketplace access"],
    steps: [
      { title: "Apply", description: "Share details about your business or program." },
      { title: "Assessment", description: "We assess needs and recommend a program." },
      { title: "Onboard", description: "Start digitizing with tools, training and support." },
    ],
    formVariant: "consultation",
    interest: "SME Digital Acceleration Programs",
    related: { service: "sme-acceleration", product: "gen-elevate" },
  },
  {
    slug: "technology-partnership",
    eyebrow: "Partnerships",
    title: "Become a Technology Partner",
    description: "Partner with G-enov8 to bring innovative solutions to enterprises, institutions and SMEs in the Philippines and beyond.",
    offer: "Technology Partnership Application",
    benefits: ["Collaboration on new client opportunities", "Solutions that complement your offering", "Flexible partnership options", "Access to regional market expertise"],
    steps: [
      { title: "Apply", description: "Tell us about your company and proposal." },
      { title: "Fit review", description: "We assess alignment and opportunities." },
      { title: "Partner onboarding", description: "Agreement, enablement and joint planning." },
    ],
    formVariant: "partner",
    interest: "Strategic partnership",
    related: {},
  },
]

export const getCampaign = (slug: string) => campaigns.find((c) => c.slug === slug)
