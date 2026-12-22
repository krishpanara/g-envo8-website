import {
  BotMessageSquare,
  ChartLine,
  CloudCog,
  CodeXml,
  Compass,
  LayoutDashboard,
  Orbit,
  Workflow,
  type LucideIcon,
} from "lucide-react"

/**
 * Enterprise AI positioning — AI is G-enov8's leading differentiator, while cloud,
 * fintech, IoT, Web3 and digital transformation remain complementary capabilities.
 * Keep statements factual: no client names, model vendors or results until verified.
 */
export const aiPositioning = {
  identity: "An Enterprise AI & Digital Transformation Partner",
  brandMessage: "Enterprise AI. Intelligent Technology. Accessible Innovation.",
  headline: "AI-Powered. Business-Focused. Future-Ready.",
  statement: "From AI strategy to intelligent automation, G-enov8 helps organizations turn artificial intelligence into practical business value.",
  marketHeadline: "Make Your Business Smarter with Enterprise AI.",
  marketTagline: "Enterprise Intelligence. Made Accessible.",
  summary:
    "G-enov8 helps organizations adopt, integrate and maximize the value of artificial intelligence, automation and emerging technologies through strategic consulting, intelligent platforms and practical business solutions.",
  strip: ["AI Strategy", "Intelligent Automation", "Generative AI", "Data Intelligence", "Custom AI Development"],
} as const

export type AiCapability = {
  key: string
  icon: LucideIcon
  title: string
  description: string
  items: string[]
}

/** The five Enterprise AI capabilities, in the order the company leads with them. */
export const aiCapabilities: AiCapability[] = [
  {
    key: "strategy",
    icon: Compass,
    title: "Enterprise AI Strategy & Advisory",
    description: "Know where AI creates real value, and adopt it with a clear plan and the right governance.",
    items: ["AI readiness assessments", "AI roadmaps", "Use-case identification", "Adoption strategy", "AI governance"],
  },
  {
    key: "automation",
    icon: Workflow,
    title: "AI-Powered Business Automation",
    description: "Remove repetitive manual work and speed up high-volume processes, keeping people in control.",
    items: ["Intelligent workflows", "Document processing", "Customer service automation", "Operational efficiency"],
  },
  {
    key: "generative",
    icon: BotMessageSquare,
    title: "Generative AI & Enterprise Knowledge Solutions",
    description: "Put your organization’s knowledge to work with secure, governed AI assistants.",
    items: ["AI assistants", "Enterprise knowledge management", "Retrieval-augmented generation (RAG)", "Internal productivity tools"],
  },
  {
    key: "data",
    icon: ChartLine,
    title: "AI & Data Intelligence",
    description: "Turn operational data into forecasts, insights and decisions leaders can act on.",
    items: ["Predictive analytics", "Decision intelligence", "Business insights", "Intelligent reporting"],
  },
  {
    key: "integration",
    icon: CodeXml,
    title: "AI Integration & Development",
    description: "Build and connect AI capabilities into the platforms and systems you already run.",
    items: ["Custom AI solutions", "API integration", "Enterprise application integration", "AI-enabled digital platforms"],
  },
]

export type TechnologyPillar = {
  key: string
  icon: LucideIcon
  title: string
  description: string
  links: { label: string; href: string }[]
  lead?: boolean
}

/** Brand architecture: four technology pillars, led by Enterprise AI. */
export const technologyPillars: TechnologyPillar[] = [
  {
    key: "ai",
    icon: BotMessageSquare,
    title: "Enterprise AI & Intelligent Automation",
    description: "AI strategy, generative AI, data intelligence and automation.",
    links: [
      { label: "Enterprise AI services", href: "/services/enterprise-ai" },
      { label: "GEN AIQ", href: "/solutions/gen-aiq" },
    ],
    lead: true,
  },
  {
    key: "cloud",
    icon: CloudCog,
    title: "Cloud, Infrastructure & FinOps",
    description: "Cloud optimization, architecture, infrastructure and cost intelligence.",
    links: [
      { label: "FinOps & Cloud", href: "/services/finops-cloud" },
      { label: "GEN Pulse", href: "/solutions/gen-pulse" },
    ],
  },
  {
    key: "platforms",
    icon: LayoutDashboard,
    title: "Digital Platforms & Business Solutions",
    description: "SaaS, ERP, CRM, fintech, payments and enterprise applications.",
    links: [
      { label: "Fintech & Payments", href: "/services/fintech-payments" },
      { label: "Business systems", href: "/solutions#business-systems" },
    ],
  },
  {
    key: "emerging",
    icon: Orbit,
    title: "Emerging Technologies & Digital Transformation",
    description: "IoT, Web3, blockchain, integration and enterprise modernization.",
    links: [
      { label: "Digital Transformation", href: "/services/digital-transformation" },
      { label: "Web3 Readiness", href: "/services/web3-advisory" },
    ],
  },
]

/** Partners page: AI technology partnerships, integration and joint commercialization. */
export const aiPartnership = {
  title: "AI technology and solution partnerships",
  description:
    "We work with AI technology providers, platform companies and solution specialists to bring practical, enterprise-ready AI to more organizations in the Philippines and international markets.",
  models: [
    {
      title: "AI technology partnerships",
      text: "Bring your AI models, platforms or tools to enterprise, government and SME clients through G-enov8 advisory and delivery.",
    },
    {
      title: "AI solution integration",
      text: "Integrate your AI capabilities with GEN AIQ, GEN Suite platforms and the enterprise systems our clients already run.",
    },
    {
      title: "Joint commercialization",
      text: "Package, position and take joint AI solutions to market, with shared go-to-market planning, pilots and client enablement.",
    },
  ],
} as const
