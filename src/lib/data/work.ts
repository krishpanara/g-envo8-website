/**
 * IMPORTANT: Per the project brief, no client names, testimonials or metrics
 * are published until verified and approved. Entries below are clearly
 * labeled SOLUTION DEMONSTRATIONS that show how G-enov8 approaches each
 * type of engagement. Replace or extend with approved case studies.
 */
export type WorkItem = {
  slug: string
  /** Illustration (16:9, ideally 1600×900). Placeholders in /public/images — replace with real imagery anytime. */
  image: { src: string; alt: string }
  title: string
  category: string
  industry: string
  label: "Solution demonstration" | "Case study"
  challenge: string
  solution: string
  implementation: string[]
  results: string[]
  products: string[]
  services: string[]
}

export const workCategories = [
  "Enterprise transformation",
  "Technology implementation",
  "Software development",
  "Digital payments",
  "System integration",
  "SME acceleration",
] as const

export const workItems: WorkItem[] = [
  {
    slug: "bank-merchant-enablement",
    image: { src: "/images/work/bank-merchant-enablement.webp", alt: "Illustration of a bank connected to a QR payment phone and a community store" },
    title: "Community merchant enablement for a financial institution",
    category: "Digital payments",
    industry: "Banking & Financial Services",
    label: "Solution demonstration",
    challenge: "A financial institution wants to grow QR payment acceptance among micro-merchants, but onboarding is paper-based and many merchants never transact after sign-up.",
    solution: "Digitized merchant onboarding with GEN Flow, combined with a merchant activation program and field-agent tooling designed through our Fintech & Digital Payments practice.",
    implementation: ["Merchant journey and KYC process redesign", "GEN Flow configuration and payment integrations", "Field agent enablement and activation campaigns", "Settlement monitoring and program dashboards"],
    results: ["Expected: shorter onboarding cycle", "Expected: higher 30-day merchant activation", "Expected: real-time program visibility for management"],
    products: ["gen-flow"],
    services: ["fintech-payments", "sme-acceleration"],
  },
  {
    slug: "enterprise-finops",
    image: { src: "/images/work/enterprise-finops.webp", alt: "Illustration of multiple clouds feeding a cost dashboard with spend trending down" },
    title: "Multi-cloud cost governance for a digital enterprise",
    category: "Enterprise transformation",
    industry: "Telecommunications",
    label: "Solution demonstration",
    challenge: "Cloud spend is growing across several providers with limited allocation, and finance cannot connect cost to products or teams.",
    solution: "A FinOps & Cloud Optimization Program establishing tagging standards, allocation models and an optimization backlog, monitored in GEN Pulse.",
    implementation: ["Cost and utilization baseline", "Tagging and governance design", "GEN Pulse dashboards for finance and engineering", "Monthly optimization reviews"],
    results: ["Expected: majority of spend allocated to owners", "Expected: prioritized savings opportunities", "Expected: shared cost accountability"],
    products: ["gen-pulse"],
    services: ["finops-cloud"],
  },
  {
    slug: "public-sector-pmo",
    image: { src: "/images/work/public-sector-pmo.webp", alt: "Illustration of a government building beside a program timeline board" },
    title: "Transformation PMO for a multi-agency program",
    category: "Enterprise transformation",
    industry: "Government & Public Sector",
    label: "Solution demonstration",
    challenge: "A public-sector program spans several agencies and vendors, with status reported manually and risks surfacing late.",
    solution: "PMO-as-a-Service with governance cadences, risk management and executive reporting delivered through GEN Nexus.",
    implementation: ["PMO setup and reporting standards", "Program and vendor governance", "GEN Nexus portfolio dashboards", "Benefits tracking framework"],
    results: ["Expected: single source of truth for program status", "Expected: earlier escalation of risks", "Expected: reduced reporting effort"],
    products: ["gen-nexus"],
    services: ["pmo"],
  },
  {
    slug: "distributor-erp-commerce",
    image: { src: "/images/work/distributor-erp-commerce.webp", alt: "Illustration of inventory boxes, an ERP screen and a B2B ordering cart" },
    title: "ERP and B2B ordering for a multi-branch distributor",
    category: "Software development",
    industry: "Retail & E-commerce",
    label: "Solution demonstration",
    challenge: "A distributor runs branches on separate spreadsheets and takes reseller orders by phone and chat, causing stock errors and delays.",
    solution: "GEN Core ERP across branches integrated with a GEN Commerce B2B ordering portal for resellers.",
    implementation: ["Process mapping and data migration", "GEN Core inventory, sales and finance modules", "GEN Commerce B2B portal", "User training and hypercare"],
    results: ["Expected: consolidated multi-branch inventory", "Expected: self-service reseller ordering", "Expected: faster month-end reporting"],
    products: ["gen-core", "gen-commerce"],
    services: ["digital-transformation"],
  },
  {
    slug: "factory-iot",
    image: { src: "/images/work/factory-iot.webp", alt: "Illustration of a factory with connected sensors streaming telemetry to a dashboard" },
    title: "Connected equipment monitoring for a manufacturer",
    category: "System integration",
    industry: "Manufacturing",
    label: "Solution demonstration",
    challenge: "Unplanned equipment downtime disrupts production, and maintenance relies on manual inspection rounds.",
    solution: "GEN Connect sensors and telemetry integrated with maintenance workflows and ERP, with predictive alerts.",
    implementation: ["Asset and sensor assessment", "Device integration and telemetry pipeline", "Alert rules and maintenance workflow", "Dashboards linked to GEN Core"],
    results: ["Expected: real-time equipment visibility", "Expected: earlier detection of anomalies", "Expected: data-driven maintenance planning"],
    products: ["gen-connect", "gen-core"],
    services: ["ai-data-automation"],
  },
  {
    slug: "sme-cooperative-program",
    image: { src: "/images/work/sme-cooperative-program.webp", alt: "Illustration of cooperative members, a small store and a growing plant" },
    title: "Digitization program for cooperative members",
    category: "SME acceleration",
    industry: "Cooperatives & SMEs",
    label: "Solution demonstration",
    challenge: "A cooperative wants to help member businesses adopt digital payments, keep better records and sell online.",
    solution: "An SME Ecosystem Enablement Program delivered on GEN Elevate with diagnostics, learning modules and marketplace access.",
    implementation: ["Member diagnostics and cohort design", "Learning modules and coaching", "Payment and marketplace onboarding", "Impact reporting for the cooperative board"],
    results: ["Expected: more members accepting digital payments", "Expected: improved financial literacy", "Expected: measurable, reportable program impact"],
    products: ["gen-elevate", "gen-flow"],
    services: ["sme-acceleration"],
  },
]
