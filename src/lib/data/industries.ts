import { Factory, HeartPulse, Landmark, RadioTower, ShoppingBag, Building, type LucideIcon } from "lucide-react"

export type Industry = {
  slug: string
  /** Illustration (16:9, ideally 1600×900). Placeholders in /public/images — replace with real imagery anytime. */
  image: { src: string; alt: string }
  name: string
  shortName: string
  icon: LucideIcon
  summary: string
  capabilities: string[]
  challenges: string[]
  solutions: string[] // service slugs
  products: string[] // product slugs
  useCases: { title: string; description: string }[]
}

export const industries: Industry[] = [
  {
    slug: "banking-financial-services",
    image: { src: "/images/industries/banking-financial-services.webp", alt: "Illustration of a bank, a payment card and a stack of coins" },
    name: "Banking, Financial Services & Insurance",
    shortName: "Banking & Financial Services",
    icon: Landmark,
    summary: "Modernize core operations, expand digital payments and advance financial inclusion — with governance that regulators trust.",
    capabilities: ["Core banking modernization", "Digital payments", "FinOps", "Compliance enablement", "Financial inclusion"],
    challenges: ["Legacy core systems limiting product speed", "Rising cloud and technology costs", "Growing regulatory and compliance demands", "Reaching underserved customers and merchants"],
    solutions: ["fintech-payments", "finops-cloud", "digital-transformation", "ai-data-automation"],
    products: ["gen-flow", "gen-pulse", "gen-engage", "gen-aiq"],
    useCases: [
      { title: "Merchant acquiring at scale", description: "Digitize onboarding and grow active QR merchants across communities." },
      { title: "Cloud cost governance", description: "Establish FinOps accountability for digital banking platforms." },
      { title: "Intelligent back office", description: "Automate document-heavy processes with governed AI." },
    ],
  },
  {
    slug: "government-public-sector",
    image: { src: "/images/industries/government-public-sector.webp", alt: "Illustration of a government building with citizens and a security shield" },
    name: "Government & Public Sector",
    shortName: "Government & Public Sector",
    icon: Building,
    summary: "Deliver citizen-centric digital services and well-governed transformation programs that create public value.",
    capabilities: ["Digital transformation", "Citizen platforms", "PMO services", "Smart governance"],
    challenges: ["Paper-based, in-person citizen services", "Complex multi-agency programs", "Limited real-time program visibility", "Inclusive access to digital services"],
    solutions: ["digital-transformation", "pmo", "sme-acceleration", "ai-data-automation"],
    products: ["gen-nexus", "gen-access", "gen-terrain", "gen-elevate"],
    useCases: [
      { title: "Citizen service portals", description: "Enable online requests, tracking and document delivery." },
      { title: "Program monitoring", description: "Real-time dashboards for multi-agency transformation programs." },
      { title: "Geospatial planning", description: "Map assets, risks and services for better decisions." },
    ],
  },
  {
    slug: "retail-ecommerce",
    image: { src: "/images/industries/retail-ecommerce.webp", alt: "Illustration of a storefront, a shopping cart and a mobile payment" },
    name: "Retail & E-commerce",
    shortName: "Retail & E-commerce",
    icon: ShoppingBag,
    summary: "Connect channels, payments and customer experience to grow revenue across physical and digital commerce.",
    capabilities: ["Digital commerce", "Customer experience", "Payments", "Supply chain digitization"],
    challenges: ["Disconnected online and offline channels", "Inventory inaccuracy across locations", "Rising customer acquisition costs", "Payment friction at checkout"],
    solutions: ["fintech-payments", "digital-transformation", "sme-acceleration"],
    products: ["gen-commerce", "gen-core", "gen-engage", "gen-flow"],
    useCases: [
      { title: "Omnichannel commerce", description: "Unify storefronts, marketplaces and stores on one inventory." },
      { title: "B2B ordering", description: "Give distributors and resellers self-service ordering." },
      { title: "Loyalty & CRM", description: "Understand customers and personalize engagement." },
    ],
  },
  {
    slug: "telecommunications",
    image: { src: "/images/industries/telecommunications.webp", alt: "Illustration of a telecom tower, cloud and network performance chart" },
    name: "Telecommunications",
    shortName: "Telecommunications",
    icon: RadioTower,
    summary: "Optimize cloud economics, modernize platforms and launch digital services faster.",
    capabilities: ["Cloud optimization", "FinOps", "Platform modernization", "Digital services"],
    challenges: ["Large, complex cloud and infrastructure estates", "Legacy BSS/OSS platforms", "Pressure on margins and ARPU", "Speed of launching new digital services"],
    solutions: ["finops-cloud", "digital-transformation", "pmo", "ai-data-automation"],
    products: ["gen-pulse", "gen-nexus", "gen-terrain", "gen-connect"],
    useCases: [
      { title: "Multi-cloud FinOps", description: "Allocate and optimize cloud spend across business units." },
      { title: "Network planning", description: "Use geospatial analytics for coverage and rollout decisions." },
      { title: "Transformation governance", description: "Run platform modernization with clear accountability." },
    ],
  },
  {
    slug: "manufacturing",
    image: { src: "/images/industries/manufacturing.webp", alt: "Illustration of a factory with gears and production metrics" },
    name: "Manufacturing",
    shortName: "Manufacturing",
    icon: Factory,
    summary: "Connect machines, people and supply chains for smarter, more resilient production.",
    capabilities: ["Smart factory initiatives", "IoT integration", "Supply chain visibility", "Automation"],
    challenges: ["Unplanned downtime", "Limited visibility across the supply chain", "Manual production reporting", "Disconnected ERP and shop-floor data"],
    solutions: ["ai-data-automation", "digital-transformation"],
    products: ["gen-connect", "gen-core", "gen-aiq"],
    useCases: [
      { title: "Predictive maintenance", description: "Monitor equipment health and act before failures occur." },
      { title: "Production visibility", description: "Connect shop-floor data to ERP and dashboards." },
      { title: "Supply chain tracking", description: "Track materials and shipments end-to-end." },
    ],
  },
  {
    slug: "healthcare",
    image: { src: "/images/industries/healthcare.webp", alt: "Illustration of a medical cross, a heart-rate monitor and a data protection shield" },
    name: "Healthcare",
    shortName: "Healthcare",
    icon: HeartPulse,
    summary: "Digitize patient journeys, strengthen data foundations and automate administrative work.",
    capabilities: ["Digital health platforms", "AI readiness", "Data strategy", "Process automation"],
    challenges: ["Paper-heavy administrative processes", "Fragmented patient data", "Long waiting times and manual scheduling", "Data privacy and security obligations"],
    solutions: ["ai-data-automation", "digital-transformation"],
    products: ["gen-access", "gen-aiq", "gen-core"],
    useCases: [
      { title: "Patient portals", description: "Online appointments, records and communication." },
      { title: "Administrative automation", description: "Automate claims, billing and document processing." },
      { title: "Healthcare data strategy", description: "Build trusted, governed data for better decisions." },
    ],
  },
]

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug)
