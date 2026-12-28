import {
  Activity,
  BrainCircuit,
  Building2,
  Gauge,
  KeyRound,
  Map,
  QrCode,
  RadioTower,
  ShoppingCart,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react"

export type ProductFamily = "gen-suite" | "business-systems" | "digital-products"

export type ChartKind = "area" | "bar" | "donut" | "map" | "radar" | "pipeline"

export type Mockup = {
  kpis: { label: string; value: string; delta?: string }[]
  chart: ChartKind
  chartTitle: string
  listTitle: string
  rows: { label: string; meta: string; status: "good" | "warn" | "info" }[]
}

export type Product = {
  slug: string
  name: string
  family: ProductFamily
  category: string
  icon: LucideIcon
  tagline: string
  summary: string
  description: string
  challenges: string[]
  features: { title: string; description: string }[]
  users: string[]
  industries: string[]
  benefits: string[]
  useCases: string[]
  services: string[]
  mockup: Mockup
  /** Marks the lead product of its family (shown first, with extra prominence). */
  flagship?: boolean
  /** Product maturity shown on the product page, e.g. for platforms still in development. */
  /** Maturity stage shown on every product. See productStages below. */
  stage: ProductStage
  /** Optional product-specific wording that replaces the stage's default description. */
  status?: { label: string; detail: string }
}

/* ─────────────── Product maturity ───────────────
 * Every GEN product carries one honest stage label so enterprise buyers and partners
 * can plan with confidence. Stages run in order; never label a product ahead of reality.
 */
export type ProductStage = "concept" | "development" | "pilot" | "available" | "launched"

export const productStages: Record<ProductStage, { label: string; step: number; description: string }> = {
  concept: { label: "Concept", step: 1, description: "In design and validation. We welcome early input from prospective clients and partners." },
  development: { label: "In Development", step: 2, description: "Being built in phases. Guided demonstrations and pilot discussions are available on request." },
  pilot: { label: "MVP / Pilot", step: 3, description: "A working product, deployed with selected organizations through scoped pilot programs." },
  available: { label: "Available", step: 4, description: "Generally available for subscription or implementation, with onboarding and support." },
  launched: { label: "Commercially Launched", step: 5, description: "In commercial use with clients, supported by an established release and support process." },
}

export const stageOrder: ProductStage[] = ["concept", "development", "pilot", "available", "launched"]

/** True while capabilities are still being built (Concept or In Development). */
export const isPreRelease = (p: Pick<Product, "stage">) => productStages[p.stage].step <= 2

export const productFamilies: Record<ProductFamily, { title: string; description: string; href: string }> = {
  "gen-suite": {
    title: "GEN Suite",
    description: "Five flagship SaaS platforms for intelligent business growth, led by GEN AIQ for enterprise AI.",
    href: "/solutions#gen-suite",
  },
  "business-systems": {
    title: "Business Systems",
    description: "ERP, CRM and portal systems that run the core of your business.",
    href: "/solutions#business-systems",
  },
  "digital-products": {
    title: "Digital Products",
    description: "Commerce, IoT and geospatial products for connected operations.",
    href: "/solutions#digital-products",
  },
}

// TODO: confirm each product's stage with the product team before launch. Defaults are
// deliberately conservative: GEN AIQ is In Development and every other product is MVP / Pilot.
export const products: Product[] = [
  // ───────────────────────── GEN Suite ─────────────────────────
  {
    slug: "gen-aiq",
    name: "GEN AIQ",
    family: "gen-suite",
    stage: "development",
    category: "Enterprise AI Platform",
    icon: BrainCircuit,
    flagship: true,
    tagline: "Adopt, operationalize and govern enterprise AI from one platform.",
    summary: "AI readiness and use-case management, enterprise knowledge assistants, intelligent document and workflow automation, AI-assisted insights and built-in governance.",
    description:
      "GEN AIQ is the flagship AI platform of the GEN Suite. It is designed to take organizations from AI curiosity to governed, measurable adoption: prioritizing the right use cases, putting enterprise knowledge to work through secure AI assistants, automating document-heavy workflows and tracking adoption with governance built in.",
    status: {
      label: "In Development",
      detail:
        "GEN AIQ is being developed in phases. Guided demonstrations and pilot discussions are available on request; capability availability, deployment options and timelines are confirmed during scoping.",
    },
    challenges: [
      "No clear view of AI readiness or where to start",
      "Scattered AI experiments without prioritization",
      "Organizational knowledge locked in documents and inboxes",
      "Document-heavy processes that slow operations",
      "AI adoption without governance or audit trails",
      "No way to measure whether AI is delivering value",
    ],
    features: [
      { title: "AI readiness & use-case portfolio", description: "Score readiness across data, skills, process and governance, then rank use cases by value and feasibility." },
      { title: "Enterprise knowledge assistants", description: "Secure assistants that answer questions from your approved policies, manuals and documents using retrieval-augmented generation." },
      { title: "Intelligent document processing", description: "Extract, classify and validate information from forms, invoices, applications and correspondence." },
      { title: "Workflow automation", description: "Design automations that combine AI, business rules and human review for high-volume processes." },
      { title: "AI-assisted insights & reporting", description: "Summaries, trend explanations and narrative reports on top of operational data." },
      { title: "Governance & adoption tracking", description: "Role-based access, approvals, usage monitoring, audit trails and adoption metrics across teams." },
    ],
    users: ["CIOs, CTOs and digital leaders", "Operations and process owners", "Customer service and shared-services teams", "Risk, compliance and governance teams", "HR and learning teams"],
    industries: ["banking-financial-services", "government-public-sector", "healthcare", "manufacturing", "telecommunications", "retail-ecommerce"],
    benefits: ["Confident, prioritized AI investment", "Faster processing of routine, document-heavy work", "Institutional knowledge available when people need it", "Responsible, auditable AI adoption", "Visibility of AI usage and value"],
    useCases: [
      "Policy, HR and operations knowledge assistants",
      "Invoice, claims and application document processing",
      "Customer inquiry triage and response drafting",
      "AI-assisted management reporting",
      "Enterprise AI readiness and adoption programs",
    ],
    services: ["enterprise-ai", "digital-transformation"],
    mockup: {
      kpis: [{ label: "AI readiness", value: "68/100", delta: "+9" }, { label: "Use cases", value: "37" }, { label: "Automations live", value: "11" }],
      chart: "donut",
      chartTitle: "Readiness by pillar",
      listTitle: "Top use cases",
      rows: [{ label: "Policy knowledge assistant", meta: "In pilot", status: "info" }, { label: "Invoice processing", meta: "High value", status: "good" }, { label: "Credit memo drafting", meta: "Governance review", status: "warn" }],
    },
  },
  {
    slug: "gen-pulse",
    name: "GEN Pulse",
    family: "gen-suite",
    stage: "pilot",
    category: "Cloud Cost Intelligence Platform",
    icon: Activity,
    tagline: "See, allocate and optimize every cloud cost.",
    summary: "Multi-cloud monitoring, cost allocation, optimization insights and executive dashboards.",
    description:
      "GEN Pulse gives engineering, finance and leadership a single, trusted view of cloud spend. It allocates costs to the teams and products that drive them, surfaces optimization opportunities and turns FinOps from a monthly surprise into a continuous discipline.",
    challenges: ["Unpredictable, rising cloud bills", "No cost ownership by team or product", "Manual, spreadsheet-based cloud reporting", "Optimization opportunities left untapped"],
    features: [
      { title: "Multi-cloud monitoring", description: "Consolidated spend and usage across cloud providers and accounts." },
      { title: "Cost allocation", description: "Allocate costs by team, product, project and environment." },
      { title: "Optimization insights", description: "Rightsizing, idle resource and commitment recommendations." },
      { title: "Executive dashboards", description: "Board-ready views of spend, trends and unit economics." },
      { title: "Budgets & alerts", description: "Proactive notifications when spend deviates from plan." },
      { title: "Showback & chargeback", description: "Transparent internal billing models that drive accountability." },
    ],
    users: ["CFOs and finance teams", "CTOs and cloud platform teams", "FinOps practitioners", "Engineering managers"],
    industries: ["telecommunications", "banking-financial-services", "retail-ecommerce"],
    benefits: ["Shared cost accountability", "Faster, data-driven optimization decisions", "Predictable cloud budgets", "Less manual reporting effort"],
    useCases: ["Monthly cloud cost reviews with business owners", "Tracking savings from optimization initiatives", "Unit cost tracking per customer or transaction"],
    services: ["finops-cloud"],
    mockup: {
      kpis: [{ label: "Monthly spend", value: "$184.2K", delta: "-6.4%" }, { label: "Allocated", value: "93%", delta: "+11%" }, { label: "Savings found", value: "$21.7K" }],
      chart: "area",
      chartTitle: "Spend vs. forecast",
      listTitle: "Optimization opportunities",
      rows: [{ label: "Rightsize compute cluster", meta: "$6.2K / mo", status: "good" }, { label: "Idle storage volumes", meta: "$2.9K / mo", status: "warn" }, { label: "Commitment coverage", meta: "64%", status: "info" }],
    },
  },
  {
    slug: "gen-nexus",
    name: "GEN Nexus",
    family: "gen-suite",
    stage: "pilot",
    category: "Transformation Portfolio Management Platform",
    icon: Gauge,
    tagline: "One source of truth for every transformation program.",
    summary: "PMO dashboards, KPI tracking, executive reporting and risk management.",
    description:
      "GEN Nexus connects strategy to execution. It gives PMOs and executives real-time visibility of portfolio health, milestones, risks and benefits — replacing fragmented status decks with a single, governed view.",
    challenges: ["Status reporting assembled manually from many sources", "Late discovery of risks and slippage", "Benefits not tracked after approval", "Inconsistent governance across programs"],
    features: [
      { title: "PMO dashboards", description: "Portfolio, program and project health in one view." },
      { title: "KPI tracking", description: "Define and track delivery and business KPIs." },
      { title: "Executive reporting", description: "Automated, consistent reporting for steering committees." },
      { title: "Risk management", description: "Risk, issue and dependency registers with escalation." },
      { title: "Milestone tracking", description: "Plan versus actual across stage gates." },
      { title: "Benefits tracking", description: "Track value realization against business cases." },
    ],
    users: ["Transformation offices and PMOs", "C-suite and steering committees", "Program managers", "Government program units"],
    industries: ["government-public-sector", "banking-financial-services", "telecommunications"],
    benefits: ["Earlier visibility of risk", "Less time spent on reporting", "Consistent governance", "Clear line of sight to value"],
    useCases: ["Enterprise transformation portfolio oversight", "Public-sector program monitoring", "Multi-vendor implementation governance"],
    services: ["pmo", "digital-transformation"],
    mockup: {
      kpis: [{ label: "Active programs", value: "24" }, { label: "On track", value: "79%", delta: "+4%" }, { label: "Open risks", value: "12", delta: "-3" }],
      chart: "bar",
      chartTitle: "Milestones by quarter",
      listTitle: "Portfolio health",
      rows: [{ label: "Core platform modernization", meta: "On track", status: "good" }, { label: "Customer onboarding revamp", meta: "At risk", status: "warn" }, { label: "Data platform phase 2", meta: "Planning", status: "info" }],
    },
  },
  {
    slug: "gen-flow",
    name: "GEN Flow",
    family: "gen-suite",
    stage: "pilot",
    category: "Merchant Enablement & Digital Payments Platform",
    icon: QrCode,
    tagline: "Onboard merchants faster. Grow digital payments.",
    summary: "QR onboarding, merchant analytics, payment integrations and settlement monitoring.",
    description:
      "GEN Flow helps banks, payment providers and ecosystems onboard and activate merchants at scale. It streamlines QR onboarding, connects payment rails and gives operators full visibility of merchant performance and settlements.",
    challenges: ["Slow, paper-heavy merchant onboarding", "Low merchant activation after sign-up", "Limited visibility of settlement status", "Disconnected payment integrations"],
    features: [
      { title: "QR onboarding", description: "Digital merchant enrollment and QR provisioning." },
      { title: "Merchant analytics", description: "Activity, volume and activation insights per merchant." },
      { title: "Payment integrations", description: "Connect wallets, banks and payment gateways." },
      { title: "Settlement monitoring", description: "Track settlement status and exceptions." },
      { title: "Field agent tools", description: "Support agents onboarding merchants in the field." },
      { title: "Portfolio reporting", description: "Program-level reporting for institutions and partners." },
    ],
    users: ["Banks and acquirers", "Payment service providers", "Cooperatives and rural banks", "Merchant ecosystems"],
    industries: ["banking-financial-services", "retail-ecommerce", "government-public-sector"],
    benefits: ["Faster time-to-activation", "Larger active merchant base", "Transparent settlements", "Progress on financial inclusion"],
    useCases: ["Community QR payment rollouts", "Bank merchant acquiring programs", "Market and transport payment digitization"],
    services: ["fintech-payments", "sme-acceleration"],
    mockup: {
      kpis: [{ label: "Merchants onboarded", value: "8,412", delta: "+12%" }, { label: "Active (30d)", value: "71%" }, { label: "Settled today", value: "₱2.4M" }],
      chart: "area",
      chartTitle: "Transaction volume",
      listTitle: "Recent onboarding",
      rows: [{ label: "Sari-sari store · Taguig", meta: "Activated", status: "good" }, { label: "Market stall · Pasig", meta: "KYC review", status: "warn" }, { label: "Café · Makati", meta: "QR issued", status: "info" }],
    },
  },
  {
    slug: "gen-elevate",
    name: "GEN Elevate",
    family: "gen-suite",
    stage: "pilot",
    category: "SME Growth & Digitization Platform",
    icon: Sprout,
    tagline: "Everything a small business needs to go digital and grow.",
    summary: "Business diagnostics, learning modules, payment tools and marketplace integration.",
    description:
      "GEN Elevate brings diagnostics, learning, payments and market access into one platform for SMEs — and gives program owners the tools to run, track and report digitization programs at scale.",
    challenges: ["SMEs lacking affordable digital tools", "Low digital and financial literacy", "Limited access to online markets", "Programs difficult to track and report"],
    features: [
      { title: "Business diagnostics", description: "Assess SME digital maturity and growth needs." },
      { title: "Learning modules", description: "Bite-sized digital and financial literacy content." },
      { title: "Payment tools", description: "Enable SMEs to accept and manage digital payments." },
      { title: "Marketplace integration", description: "Connect businesses to online sales channels." },
      { title: "Progress tracking", description: "Track individual SME milestones and growth." },
      { title: "Impact reporting", description: "Program-level reporting for sponsors and partners." },
    ],
    users: ["SMEs and micro-enterprises", "Cooperatives", "Development and government programs", "Banks with SME portfolios"],
    industries: ["retail-ecommerce", "banking-financial-services", "government-public-sector"],
    benefits: ["Accessible digitization for SMEs", "Measurable program impact", "New revenue channels", "Stronger financial capability"],
    useCases: ["Government SME digitization programs", "Cooperative member enablement", "Bank SME customer development"],
    services: ["sme-acceleration", "fintech-payments"],
    mockup: {
      kpis: [{ label: "SMEs enrolled", value: "3,260" }, { label: "Modules completed", value: "14.8K", delta: "+18%" }, { label: "Selling online", value: "42%" }],
      chart: "radar",
      chartTitle: "Digital maturity profile",
      listTitle: "Cohort progress",
      rows: [{ label: "Cohort A · Retail", meta: "86% complete", status: "good" }, { label: "Cohort B · Food", meta: "54% complete", status: "info" }, { label: "Cohort C · Services", meta: "Starting", status: "warn" }],
    },
  },
  // ───────────────────────── Business Systems ─────────────────────────
  {
    slug: "gen-core",
    name: "GEN Core",
    family: "business-systems",
    stage: "pilot",
    category: "ERP",
    icon: Building2,
    tagline: "Run your entire operation on one connected core.",
    summary: "Inventory, procurement, vendor management, sales, finance, HR, payroll, manufacturing and multi-branch management.",
    description:
      "GEN Core is a modular ERP that unifies operations, finance and people. Start with the modules you need and scale across branches and business units as you grow.",
    challenges: ["Disconnected systems for each department", "Manual inventory and procurement", "Slow month-end close", "No consolidated multi-branch view"],
    features: [
      { title: "Inventory & procurement", description: "Stock control, purchasing and vendor management." },
      { title: "Sales & finance", description: "Order-to-cash, accounting and financial reporting." },
      { title: "HR & payroll", description: "Employee records, attendance and payroll processing." },
      { title: "Manufacturing", description: "Bills of materials, production planning and costing." },
      { title: "Multi-branch management", description: "Consolidated control across locations and entities." },
      { title: "Analytics", description: "Operational dashboards and management reports." },
    ],
    users: ["Growing SMEs", "Mid-sized enterprises", "Distributors and manufacturers", "Multi-branch retailers"],
    industries: ["manufacturing", "retail-ecommerce", "healthcare"],
    benefits: ["One source of operational truth", "Faster close and reporting", "Lower inventory costs", "Scalable as you grow"],
    useCases: ["Replacing spreadsheets and legacy accounting", "Multi-branch consolidation", "Manufacturing cost control"],
    services: ["digital-transformation", "enterprise-ai"],
    mockup: {
      kpis: [{ label: "Revenue (MTD)", value: "₱12.8M", delta: "+7.2%" }, { label: "Stock value", value: "₱4.1M" }, { label: "Open POs", value: "58" }],
      chart: "bar",
      chartTitle: "Sales by branch",
      listTitle: "Inventory alerts",
      rows: [{ label: "SKU-1042 · Below reorder", meta: "Branch 2", status: "warn" }, { label: "PO-3381 · Received", meta: "Main WH", status: "good" }, { label: "Payroll run · Ready", meta: "Dec 2", status: "info" }],
    },
  },
  {
    slug: "gen-engage",
    name: "GEN Engage",
    family: "business-systems",
    stage: "pilot",
    category: "CRM",
    icon: Users,
    tagline: "Win more customers and keep them longer.",
    summary: "Lead capture, sales pipeline, account management, follow-ups, customer support, reporting and AI lead scoring.",
    description:
      "GEN Engage brings sales, service and customer data together. Capture leads from every channel, manage pipelines, automate follow-ups and prioritize with AI lead scoring.",
    challenges: ["Leads lost across channels", "No visibility of pipeline health", "Inconsistent follow-ups", "Customer history scattered across tools"],
    features: [
      { title: "Lead capture", description: "Capture leads from web, social, events and referrals." },
      { title: "Sales pipeline", description: "Visual pipeline with stages, forecasts and tasks." },
      { title: "Account management", description: "Complete customer and account history." },
      { title: "Automated follow-ups", description: "Reminders, sequences and activity tracking." },
      { title: "Customer support", description: "Ticketing and service-level tracking." },
      { title: "AI lead scoring", description: "Prioritize the leads most likely to convert." },
    ],
    users: ["Sales teams", "Customer service teams", "Marketing teams", "Business owners"],
    industries: ["banking-financial-services", "retail-ecommerce", "telecommunications"],
    benefits: ["Higher conversion rates", "Predictable pipeline", "Consistent customer experience", "Less admin for sales teams"],
    useCases: ["B2B sales pipeline management", "Branch-based relationship management", "Customer service desks"],
    services: ["enterprise-ai", "digital-transformation"],
    mockup: {
      kpis: [{ label: "Pipeline", value: "$1.26M", delta: "+14%" }, { label: "Win rate", value: "31%" }, { label: "Hot leads", value: "46" }],
      chart: "pipeline",
      chartTitle: "Pipeline by stage",
      listTitle: "AI-prioritized leads",
      rows: [{ label: "Regional bank · Treasury", meta: "Score 92", status: "good" }, { label: "Logistics co. · ERP", meta: "Score 78", status: "info" }, { label: "Retail chain · CRM", meta: "Follow-up due", status: "warn" }],
    },
  },
  {
    slug: "gen-access",
    name: "GEN Access",
    family: "business-systems",
    stage: "pilot",
    category: "Business & Self-Service Portals",
    icon: KeyRound,
    tagline: "Secure self-service for every stakeholder.",
    summary: "Customer, supplier, employee, partner, student and patient portals with role-based access and document management.",
    description:
      "GEN Access delivers secure, branded portals that let customers, suppliers, employees and partners serve themselves — reducing service load while improving experience.",
    challenges: ["High volume of routine service requests", "Documents exchanged by email", "No secure, role-based access for external users", "Poor self-service experience"],
    features: [
      { title: "Customer & supplier portals", description: "Orders, invoices, requests and documents in one place." },
      { title: "Employee portals", description: "HR self-service, policies and requests." },
      { title: "Partner portals", description: "Deal registration, resources and collaboration." },
      { title: "Student & patient portals", description: "Records, schedules and communications." },
      { title: "Role-based access", description: "Granular permissions and secure authentication." },
      { title: "Document management", description: "Versioned, searchable, access-controlled documents." },
    ],
    users: ["Enterprises", "Schools and universities", "Hospitals and clinics", "Government offices"],
    industries: ["healthcare", "government-public-sector", "banking-financial-services"],
    benefits: ["Lower service costs", "24/7 stakeholder access", "Secure document exchange", "Better user experience"],
    useCases: ["Supplier onboarding portals", "Patient appointment and records portals", "Citizen service request portals"],
    services: ["digital-transformation"],
    mockup: {
      kpis: [{ label: "Active users", value: "12.4K" }, { label: "Self-served", value: "82%", delta: "+9%" }, { label: "Docs shared", value: "3,108" }],
      chart: "area",
      chartTitle: "Portal sessions",
      listTitle: "Recent requests",
      rows: [{ label: "Invoice copy request", meta: "Resolved", status: "good" }, { label: "Supplier accreditation", meta: "Pending docs", status: "warn" }, { label: "Account update", meta: "In progress", status: "info" }],
    },
  },
  // ───────────────────────── Digital Products ─────────────────────────
  {
    slug: "gen-commerce",
    name: "GEN Commerce",
    family: "digital-products",
    stage: "pilot",
    category: "E-commerce & Marketplaces",
    icon: ShoppingCart,
    tagline: "Launch and scale B2C, B2B and marketplace commerce.",
    summary: "B2C and B2B storefronts, multi-vendor marketplaces, checkout, payments, inventory and order management.",
    description:
      "GEN Commerce powers modern digital storefronts and multi-vendor marketplaces with integrated payments, inventory and order management — ready for local and cross-border selling.",
    challenges: ["Dependence on third-party marketplaces", "Disconnected inventory and orders", "Complex payments and checkout", "Difficulty onboarding sellers"],
    features: [
      { title: "B2C & B2B storefronts", description: "Branded, mobile-first commerce experiences." },
      { title: "Multi-vendor marketplaces", description: "Seller onboarding, commissions and payouts." },
      { title: "Checkout & payments", description: "Local and international payment options." },
      { title: "Inventory management", description: "Real-time stock across channels." },
      { title: "Order management", description: "Fulfillment, returns and customer notifications." },
      { title: "Commerce analytics", description: "Sales, conversion and product performance." },
    ],
    users: ["Retailers and brands", "Distributors and wholesalers", "Marketplace operators", "Cooperatives and SME programs"],
    industries: ["retail-ecommerce", "manufacturing"],
    benefits: ["Own your customer relationships", "Unified inventory and orders", "New B2B and B2C revenue", "Scalable marketplace model"],
    useCases: ["Brand D2C storefronts", "B2B ordering portals for distributors", "Community and cooperative marketplaces"],
    services: ["fintech-payments", "sme-acceleration"],
    mockup: {
      kpis: [{ label: "GMV (30d)", value: "₱6.9M", delta: "+22%" }, { label: "Orders", value: "4,812" }, { label: "Conversion", value: "3.4%" }],
      chart: "bar",
      chartTitle: "Orders by channel",
      listTitle: "Order queue",
      rows: [{ label: "#10482 · 3 items", meta: "Shipped", status: "good" }, { label: "#10483 · B2B bulk", meta: "Awaiting stock", status: "warn" }, { label: "#10484 · Marketplace", meta: "Packing", status: "info" }],
    },
  },
  {
    slug: "gen-connect",
    name: "GEN Connect",
    family: "digital-products",
    stage: "pilot",
    category: "IoT & Connected Device Management",
    icon: RadioTower,
    tagline: "Monitor, manage and maintain every connected asset.",
    summary: "Device dashboards, real-time telemetry, alerts, remote monitoring, predictive maintenance and fleet management.",
    description:
      "GEN Connect turns device and sensor data into operational intelligence. Monitor assets in real time, respond to alerts, predict maintenance needs and manage fleets from one platform.",
    challenges: ["Unplanned equipment downtime", "No real-time visibility of remote assets", "Manual inspection rounds", "Fragmented device management"],
    features: [
      { title: "Device dashboards", description: "Live status of every connected device and asset." },
      { title: "Real-time telemetry", description: "Stream and store sensor data at scale." },
      { title: "Alerts & rules", description: "Threshold and anomaly alerts with escalation." },
      { title: "Remote monitoring", description: "Monitor facilities and equipment from anywhere." },
      { title: "Predictive maintenance", description: "Anticipate failures before they happen." },
      { title: "Fleet management", description: "Track vehicles, routes and utilization." },
    ],
    users: ["Manufacturers", "Facility and energy managers", "Logistics and fleet operators", "Utilities and LGUs"],
    industries: ["manufacturing", "telecommunications", "government-public-sector"],
    benefits: ["Reduced downtime", "Lower maintenance costs", "Real-time operational visibility", "Data for continuous improvement"],
    useCases: ["Smart factory monitoring", "Cold-chain temperature tracking", "Fleet and asset tracking"],
    services: ["enterprise-ai", "digital-transformation"],
    mockup: {
      kpis: [{ label: "Devices online", value: "1,284" }, { label: "Uptime", value: "99.2%", delta: "+0.6%" }, { label: "Active alerts", value: "7" }],
      chart: "area",
      chartTitle: "Line 3 · Vibration telemetry",
      listTitle: "Alerts",
      rows: [{ label: "Compressor C-12 · Temp high", meta: "2 min ago", status: "warn" }, { label: "Truck 08 · Route complete", meta: "14 min ago", status: "good" }, { label: "Gateway G-4 · Firmware", meta: "Scheduled", status: "info" }],
    },
  },
  {
    slug: "gen-terrain",
    name: "GEN Terrain",
    family: "digital-products",
    stage: "pilot",
    category: "GIS & Geospatial Intelligence",
    icon: Map,
    tagline: "Make better decisions with location intelligence.",
    summary: "Mapping, geospatial dashboards, asset tracking, route planning, location intelligence and spatial analytics.",
    description:
      "GEN Terrain brings maps and spatial analytics into everyday decision-making — from planning and asset tracking to route optimization and location-based insights.",
    challenges: ["Location data trapped in separate tools", "Manual planning of routes and coverage", "No spatial view of assets and services", "Hard to analyze location-based trends"],
    features: [
      { title: "Interactive mapping", description: "Layered maps of assets, customers and infrastructure." },
      { title: "Geospatial dashboards", description: "Combine maps with KPIs and operational data." },
      { title: "Asset tracking", description: "Locate and monitor fixed and mobile assets." },
      { title: "Route planning", description: "Optimize routes for field teams and deliveries." },
      { title: "Location intelligence", description: "Site selection, coverage and catchment analysis." },
      { title: "Spatial analytics", description: "Heatmaps, clustering and trend analysis." },
    ],
    users: ["Local government units", "Utilities and telecoms", "Logistics companies", "Retail network planners"],
    industries: ["government-public-sector", "telecommunications", "retail-ecommerce"],
    benefits: ["Better planning decisions", "Efficient field operations", "Unified spatial view", "Insight into location trends"],
    useCases: ["Disaster-risk and infrastructure planning", "Network coverage analysis", "Retail site selection"],
    services: ["digital-transformation", "enterprise-ai"],
    mockup: {
      kpis: [{ label: "Assets mapped", value: "26,410" }, { label: "Field teams", value: "38" }, { label: "Coverage", value: "94%", delta: "+3%" }],
      chart: "map",
      chartTitle: "Asset density",
      listTitle: "Field activity",
      rows: [{ label: "Zone 4 · Inspection", meta: "Complete", status: "good" }, { label: "Zone 7 · Outage reported", meta: "Dispatched", status: "warn" }, { label: "Zone 2 · Survey", meta: "Scheduled", status: "info" }],
    },
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const productsByFamily = (family: ProductFamily) => products.filter((p) => p.family === family)
