/**
 * IMPORTANT: Per the project brief, no client names, testimonials or metrics
 * are published until verified and approved. Entries below are clearly
 * labeled SOLUTION DEMONSTRATIONS (illustrative, not client deployments) that
 * show how G-enov8 approaches each type of engagement. Add verified client
 * deployments with label "Case study" only once the client has approved them.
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
  "Enterprise AI & automation",
  "Enterprise transformation",
  "Technology implementation",
  "Software development",
  "Digital payments",
  "System integration",
  "SME acceleration",
] as const

export const workItems: WorkItem[] = [
  // ───────────── Enterprise AI demonstrations (illustrative, not client deployments) ─────────────
  {
    slug: "ai-customer-service",
    image: { src: "/images/work/ai-customer-service.webp", alt: "Illustration of a service agent with a headset beside an AI chat assistant" },
    title: "AI-powered customer service for a multi-channel service desk",
    category: "Enterprise AI & automation",
    industry: "Telecommunications",
    label: "Solution demonstration",
    challenge: "A service organization handles high volumes of repetitive inquiries across chat, email and phone. Response times vary and agents spend much of their day on routine questions.",
    solution: "An AI customer service assistant that answers routine questions from approved knowledge, helps draft responses for complex cases and hands off to agents with full context.",
    implementation: ["Service priorities and use cases agreed", "Approved knowledge prepared with the client", "Pilot with agents and human hand-off", "Rollout with monitoring and governance"],
    results: ["Expected: faster responses to routine inquiries", "Expected: more agent time for complex cases", "Expected: consistent, policy-aligned answers"],
    products: ["gen-aiq", "gen-engage"],
    services: ["enterprise-ai"],
  },
  {
    slug: "intelligent-document-processing",
    image: { src: "/images/work/intelligent-document-processing.webp", alt: "Illustration of documents being scanned by AI and turned into validated data fields" },
    title: "Intelligent document processing for loan and account applications",
    category: "Enterprise AI & automation",
    industry: "Banking & Financial Services",
    label: "Solution demonstration",
    challenge: "Application documents arrive as scans, photos and PDFs. Staff re-key data manually, which slows approvals and introduces errors.",
    solution: "Intelligent document processing that reads, classifies and checks application documents, with staff reviewing exceptions.",
    implementation: ["Document types and priorities agreed", "Validation rules defined with the business", "Staff review for exceptions", "Phased rollout and ongoing support"],
    results: ["Expected: shorter application processing time", "Expected: fewer manual data-entry errors", "Expected: an audit trail for every document"],
    products: ["gen-aiq"],
    services: ["enterprise-ai"],
  },
  {
    slug: "ai-business-reporting",
    image: { src: "/images/work/ai-business-reporting.webp", alt: "Illustration of a business dashboard beside an AI assistant summarizing results" },
    title: "AI-assisted business reporting for a multi-branch enterprise",
    category: "Enterprise AI & automation",
    industry: "Retail & E-commerce",
    label: "Solution demonstration",
    challenge: "Managers wait for month-end reports assembled manually from ERP exports and spreadsheets, and struggle to see why the numbers changed.",
    solution: "AI-assisted reporting that turns operational data into dashboards, plain-language summaries and explanations of key variances.",
    implementation: ["Reporting needs and KPIs defined", "Data sources reviewed", "Summaries with human review", "Role-based dashboards and scheduled reports"],
    results: ["Expected: faster management reporting", "Expected: clearer insight into performance drivers", "Expected: less manual spreadsheet work"],
    products: ["gen-aiq", "gen-core"],
    services: ["enterprise-ai"],
  },
  {
    slug: "predictive-operations",
    image: { src: "/images/work/predictive-operations.webp", alt: "Illustration of a connected factory feeding an AI forecast chart" },
    title: "Predictive operational analytics for a manufacturer",
    category: "Enterprise AI & automation",
    industry: "Manufacturing",
    label: "Solution demonstration",
    challenge: "Operations teams react to equipment issues and demand changes after they happen, leading to downtime, overtime and excess stock.",
    solution: "Predictive insights that forecast maintenance needs and demand, surfaced as prioritized alerts and plans.",
    implementation: ["Data readiness review", "Forecasting approach agreed", "Alerts aligned with maintenance planning", "Ongoing monitoring and improvement"],
    results: ["Expected: earlier warning of equipment issues", "Expected: better production and inventory planning", "Expected: data-driven maintenance scheduling"],
    products: ["gen-connect", "gen-aiq", "gen-core"],
    services: ["enterprise-ai"],
  },
  {
    slug: "enterprise-knowledge-assistant",
    image: { src: "/images/work/enterprise-knowledge-assistant.webp", alt: "Illustration of documents connected through an AI network to a knowledge assistant" },
    title: "Enterprise knowledge assistant for a public-sector agency",
    category: "Enterprise AI & automation",
    industry: "Government & Public Sector",
    label: "Solution demonstration",
    challenge: "Staff spend significant time searching policies, memoranda and procedures spread across shared drives and email, and answers vary between offices.",
    solution: "A secure enterprise knowledge assistant that answers staff questions from approved documents, with source references and role-based access.",
    implementation: ["Approved documents and access rights agreed", "Answers with source references", "Pilot with selected offices", "Governance, monitoring and training"],
    results: ["Expected: faster access to approved information", "Expected: more consistent answers across offices", "Expected: usage insight for continuous improvement"],
    products: ["gen-aiq", "gen-access"],
    services: ["enterprise-ai"],
  },
  // ───────────── Transformation, platforms & payments demonstrations ─────────────
  {
    slug: "bank-merchant-enablement",
    image: { src: "/images/work/bank-merchant-enablement.webp", alt: "Illustration of a bank connected to a QR payment phone and a community store" },
    title: "Community merchant enablement for a financial institution",
    category: "Digital payments",
    industry: "Banking & Financial Services",
    label: "Solution demonstration",
    challenge: "A financial institution wants to grow QR payment acceptance among micro-merchants, but onboarding is paper-based and many merchants never transact after sign-up.",
    solution: "Digitized merchant onboarding with a merchant activation program and field-agent support.",
    implementation: ["Merchant journey redesign", "Onboarding and payment setup", "Field agent enablement and activation campaigns", "Program monitoring and reporting"],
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
    solution: "A FinOps & Cloud Optimization Program that brings cost visibility, clear accountability and continuous optimization.",
    implementation: ["Cost and utilization baseline", "Governance and accountability model", "Dashboards for finance and engineering", "Regular optimization reviews"],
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
    solution: "PMO-as-a-Service with governance cadences, risk management and executive reporting.",
    implementation: ["PMO setup and reporting standards", "Program and vendor governance", "Portfolio dashboards", "Benefits tracking"],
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
    solution: "A multi-branch ERP with a self-service B2B ordering portal for resellers.",
    implementation: ["Process review and data migration", "Inventory, sales and finance rollout", "B2B ordering portal", "User training and hypercare"],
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
    solution: "Connected sensors and real-time monitoring with predictive maintenance alerts.",
    implementation: ["Asset assessment", "Device connectivity and monitoring", "Alert rules and maintenance planning", "Operational dashboards"],
    results: ["Expected: real-time equipment visibility", "Expected: earlier detection of anomalies", "Expected: data-driven maintenance planning"],
    products: ["gen-connect", "gen-core"],
    services: ["enterprise-ai"],
  },
  {
    slug: "sme-cooperative-program",
    image: { src: "/images/work/sme-cooperative-program.webp", alt: "Illustration of cooperative members, a small store and a growing plant" },
    title: "Digitization program for cooperative members",
    category: "SME acceleration",
    industry: "Cooperatives & SMEs",
    label: "Solution demonstration",
    challenge: "A cooperative wants to help member businesses adopt digital payments, keep better records and sell online.",
    solution: "An SME Ecosystem Enablement Program with business diagnostics, learning modules and marketplace access.",
    implementation: ["Member diagnostics and cohort design", "Learning modules and coaching", "Payment and marketplace onboarding", "Impact reporting for the cooperative board"],
    results: ["Expected: more members accepting digital payments", "Expected: improved financial literacy", "Expected: measurable, reportable program impact"],
    products: ["gen-elevate", "gen-flow"],
    services: ["sme-acceleration"],
  },
]
