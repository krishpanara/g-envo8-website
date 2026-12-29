/**
 * The portfolio organized around business problems, not technologies.
 * Each outcome links only to services and products that exist on the site.
 */
export type OutcomeKey = "transform" | "optimize" | "automate" | "connect" | "grow"

export type BusinessOutcome = {
  key: OutcomeKey
  verb: string
  title: string
  challenge: string
  promise: string
  capabilities: string[]
  links: { label: string; href: string; kind: "service" | "product" }[]
}

export const outcomesIntro = {
  eyebrow: "What we help you do",
  title: "Start with your business challenge. We bring the right technology.",
  description:
    "Whatever your priority, we help you find the right technology, from AI and automation to cloud, FinOps, IoT, fintech and Web3, applied where it creates real business value.",
}

export const businessOutcomes: BusinessOutcome[] = [
  {
    key: "transform",
    verb: "Transform",
    title: "Digital transformation & modernization",
    challenge: "Legacy systems, manual processes and stalled programs are holding the organization back.",
    promise: "Modernize with a clear roadmap, the right architecture and the governance to see change through.",
    capabilities: ["Transformation strategy & roadmaps", "Legacy and core-system modernization", "Program governance & PMO", "Customer and employee experience"],
    links: [
      { label: "Digital Transformation Advisory", href: "/services/digital-transformation", kind: "service" },
      { label: "PMO-as-a-Service", href: "/services/pmo", kind: "service" },
      { label: "GEN Nexus", href: "/solutions/gen-nexus", kind: "product" },
      { label: "GEN Core", href: "/solutions/gen-core", kind: "product" },
    ],
  },
  {
    key: "optimize",
    verb: "Optimize",
    title: "FinOps, cloud & operational efficiency",
    challenge: "Cloud and technology costs keep rising without clear ownership or measurable return.",
    promise: "Make every peso and dollar of technology spend accountable, efficient and aligned with business value.",
    capabilities: ["Cloud cost optimization", "FinOps governance & accountability", "Architecture & infrastructure efficiency", "Operational performance insight"],
    links: [
      { label: "FinOps & Cloud Optimization", href: "/services/finops-cloud", kind: "service" },
      { label: "GEN Pulse", href: "/solutions/gen-pulse", kind: "product" },
    ],
  },
  {
    key: "automate",
    verb: "Intelligently automate",
    title: "AI, data & workflow automation",
    challenge: "Repetitive work, scattered knowledge and decisions made without the right data.",
    promise: "Put AI, data and automation to work on real processes, adopted responsibly and measured by outcomes.",
    capabilities: ["AI strategy & generative AI", "Intelligent document & workflow automation", "Enterprise knowledge assistants", "Data intelligence & reporting"],
    links: [
      { label: "Enterprise AI, Data & Intelligent Automation", href: "/services/enterprise-ai", kind: "service" },
      { label: "GEN AIQ", href: "/solutions/gen-aiq", kind: "product" },
    ],
  },
  {
    key: "connect",
    verb: "Connect",
    title: "IoT, integration & digital ecosystems",
    challenge: "Disconnected systems, assets and partners that cannot share data or act together.",
    promise: "Connect people, systems, devices and partners into one reliable, interoperable digital ecosystem.",
    capabilities: ["System & API integration", "IoT monitoring & connected operations", "Geospatial intelligence", "Web3 & digital asset readiness"],
    links: [
      { label: "GEN Connect", href: "/solutions/gen-connect", kind: "product" },
      { label: "GEN Terrain", href: "/solutions/gen-terrain", kind: "product" },
      { label: "GEN Access", href: "/solutions/gen-access", kind: "product" },
      { label: "Web3 Readiness Advisory", href: "/services/web3-advisory", kind: "service" },
    ],
  },
  {
    key: "grow",
    verb: "Grow",
    title: "Fintech, payments & SME digitization",
    challenge: "Customers, merchants and small businesses left outside the digital economy.",
    promise: "Grow revenue and reach through digital payments, connected commerce and SMEs ready to compete.",
    capabilities: ["Digital payments & merchant ecosystems", "SME digitization programs", "E-commerce & customer platforms", "Financial inclusion initiatives"],
    links: [
      { label: "Fintech & Digital Payments", href: "/services/fintech-payments", kind: "service" },
      { label: "SME Digital Acceleration", href: "/services/sme-acceleration", kind: "service" },
      { label: "GEN Flow", href: "/solutions/gen-flow", kind: "product" },
      { label: "GEN Elevate", href: "/solutions/gen-elevate", kind: "product" },
      { label: "GEN Commerce", href: "/solutions/gen-commerce", kind: "product" },
    ],
  },
]
