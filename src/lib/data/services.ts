import {
  BrainCircuit,
  Blocks,
  Cloud,
  ClipboardCheck,
  CreditCard,
  Layers,
  Sprout,
  type LucideIcon,
} from "lucide-react"

export type Service = {
  slug: string
  /** Illustration (16:9, ideally 1600×900). Placeholders in /public/images — replace with real imagery anytime. */
  image: { src: string; alt: string }
  title: string
  shortTitle: string
  icon: LucideIcon
  summary: string
  heroHeadline: string
  description: string
  challenges: string[]
  capabilities: { title: string; description: string }[]
  targetClients: string[]
  outcomes: string[]
  industries: string[]
  products: string[]
  offer: { label: string; href: string }
  keywords: string[]
}

export const services: Service[] = [
  {
    slug: "enterprise-ai",
    image: { src: "/images/services/ai-data-automation.webp", alt: "Illustration of automation gears connected to an AI neural network" },
    title: "Enterprise AI, Data & Intelligent Automation",
    shortTitle: "Enterprise AI & Automation",
    icon: BrainCircuit,
    summary: "Turn artificial intelligence into practical, governed business value.",
    heroHeadline: "Make your business smarter with Enterprise AI.",
    description:
      "G-enov8 combines strategic technology consulting, enterprise AI and intelligent automation with advanced software engineering to help businesses transform operations, unlock insights and scale smarter.",
    challenges: [
      "Unclear where AI will create real business value",
      "Data that is fragmented, inconsistent or inaccessible",
      "Repetitive manual work consuming skilled staff time",
      "Organizational knowledge locked in documents and inboxes",
      "Pilots that never scale into production",
      "Concerns about AI risk, privacy and governance",
    ],
    capabilities: [
      { title: "Enterprise AI strategy & advisory", description: "AI readiness assessments, AI roadmaps, use-case identification, adoption strategy and governance." },
      { title: "AI-powered business automation", description: "Intelligent workflows, document processing, customer service automation and operational efficiency." },
      { title: "Generative AI & enterprise knowledge", description: "AI assistants, enterprise knowledge management, retrieval-augmented generation (RAG) and internal productivity tools." },
      { title: "AI & data intelligence", description: "Predictive analytics, decision intelligence, business insights and intelligent reporting." },
      { title: "AI integration & development", description: "Custom AI solutions, API integration, enterprise application integration and AI-enabled digital platforms." },
      { title: "Responsible AI governance", description: "Policies, human review, privacy and security controls, and monitoring for compliant, trustworthy AI." },
    ],
    targetClients: ["Enterprises", "Financial institutions", "Government agencies", "Healthcare providers", "Growing SMEs"],
    outcomes: [
      "A prioritized AI use-case portfolio with clear business cases",
      "Automated workflows that free capacity for higher-value work",
      "Secure AI assistants grounded in your own knowledge",
      "Trusted data foundations and decision-ready insight",
      "Responsible AI governance aligned with regulation",
    ],
    industries: ["banking-financial-services", "government-public-sector", "retail-ecommerce", "telecommunications", "manufacturing", "healthcare"],
    products: ["gen-aiq", "gen-engage", "gen-core"],
    offer: { label: "Book an AI Consultation", href: "/get-started/ai-readiness-consultation" },
    keywords: ["Enterprise AI Solutions", "Generative AI Consulting", "Intelligent Automation", "AI Readiness Assessment"],
  },
  {
    slug: "digital-transformation",
    image: { src: "/images/services/digital-transformation.webp", alt: "Illustration of legacy system blocks transforming into modern connected modules" },
    title: "Enterprise Digital Transformation Advisory",
    shortTitle: "Digital Transformation",
    icon: Layers,
    summary: "Modernize business processes, architecture and customer experiences.",
    heroHeadline: "Modernize how your organization operates, decides and serves.",
    description:
      "We help enterprises and institutions move from fragmented systems and manual processes to connected, data-driven operating models — with a clear roadmap, measurable milestones and governance that keeps transformation on track.",
    challenges: [
      "Legacy systems that slow down change and increase operating cost",
      "Disconnected processes and data silos across business units",
      "Digital initiatives without a unified roadmap or clear ownership",
      "Customer experiences that lag behind market expectations",
      "Difficulty prioritizing technology investments by business value",
    ],
    capabilities: [
      { title: "Digital maturity assessment", description: "Baseline your people, process, data and technology capabilities against your strategic goals." },
      { title: "Architecture review", description: "Evaluate application, data and integration architecture for scalability, security and cost." },
      { title: "Operating model redesign", description: "Align structures, roles and decision rights to support digital ways of working." },
      { title: "Customer journey mapping", description: "Identify friction points and design experiences that improve retention and conversion." },
      { title: "Business process transformation", description: "Re-engineer and digitize core workflows for speed, transparency and control." },
      { title: "AI readiness & transformation roadmaps", description: "Sequence initiatives into a pragmatic, funded roadmap with clear outcomes." },
    ],
    targetClients: ["Enterprises", "Financial institutions", "Government agencies", "Large cooperatives"],
    outcomes: [
      "A prioritized, business-aligned transformation roadmap",
      "Reduced process cycle times and manual effort",
      "Modernized architecture ready for cloud and AI",
      "Clear governance, ownership and progress visibility",
    ],
    industries: ["banking-financial-services", "government-public-sector", "telecommunications", "healthcare"],
    products: ["gen-nexus", "gen-aiq", "gen-core"],
    offer: { label: "Request a Digital Maturity Assessment", href: "/get-started/digital-maturity-assessment" },
    keywords: ["Digital Transformation Consulting", "IT Consulting Philippines", "Enterprise Digital Transformation"],
  },
  {
    slug: "finops-cloud",
    image: { src: "/images/services/finops-cloud.webp", alt: "Illustration of a cloud above falling cost bars and an efficiency gauge" },
    title: "FinOps & Cloud Optimization",
    shortTitle: "FinOps & Cloud",
    icon: Cloud,
    summary: "Improve cloud financial accountability and operational efficiency.",
    heroHeadline: "Get full value from every peso and dollar you spend on cloud.",
    description:
      "We bring engineering, finance and business teams together around cloud cost. Our FinOps practice establishes visibility, accountability and continuous optimization across single and multi-cloud environments.",
    challenges: [
      "Cloud bills growing faster than business value",
      "Limited visibility into who is spending what, and why",
      "Idle, oversized or orphaned cloud resources",
      "No shared accountability between engineering and finance",
      "Migration decisions made without a clear cost model",
    ],
    capabilities: [
      { title: "Cloud cost optimization", description: "Rightsizing, commitment planning and waste elimination across workloads." },
      { title: "FinOps maturity assessment", description: "Benchmark practices and define the path from crawl to run." },
      { title: "Cloud governance", description: "Tagging standards, budgets, guardrails and policy automation." },
      { title: "Resource utilization analysis", description: "Identify under-utilized capacity and modernization opportunities." },
      { title: "Cloud financial reporting", description: "Showback and chargeback models with executive-ready dashboards." },
      { title: "Migration reviews & multi-cloud optimization", description: "Validate business cases and optimize across providers." },
    ],
    targetClients: ["Enterprises with growing cloud estates", "Banks and fintechs", "Telecommunications providers", "Digital-native businesses"],
    outcomes: [
      "Transparent cost allocation by team, product and environment",
      "Reduced cloud waste and improved unit economics",
      "Shared accountability between engineering and finance",
      "Governance that scales with your cloud footprint",
    ],
    industries: ["telecommunications", "banking-financial-services", "retail-ecommerce"],
    products: ["gen-pulse", "gen-nexus"],
    offer: { label: "Request a Cloud Cost Assessment", href: "/get-started/cloud-cost-assessment" },
    keywords: ["FinOps Consulting", "Cloud Cost Optimization", "Multi-cloud Management"],
  },
  {
    slug: "web3-advisory",
    image: { src: "/images/services/web3-advisory.webp", alt: "Illustration of connected blockchain blocks protected by a security shield" },
    title: "Web3 Readiness & Digital Asset Advisory",
    shortTitle: "Web3 & Digital Assets",
    icon: Blocks,
    summary: "Evaluate blockchain and Web3 opportunities responsibly.",
    heroHeadline: "Explore blockchain and digital assets with clarity and control.",
    description:
      "We help organizations separate hype from opportunity. Our advisory practice assesses where blockchain, tokenization and digital identity genuinely add value — and how to pursue them within regulatory and risk boundaries.",
    challenges: [
      "Uncertainty about where blockchain creates real value",
      "Evolving regulatory expectations for digital assets",
      "Smart contract and custody risks",
      "Lack of internal expertise to evaluate Web3 proposals",
    ],
    capabilities: [
      { title: "Blockchain readiness assessment", description: "Assess organizational, technical and regulatory readiness." },
      { title: "Digital asset strategy", description: "Define objectives, models and risk appetite for digital assets." },
      { title: "Tokenization opportunities", description: "Evaluate tokenization of assets, rewards and value flows." },
      { title: "Smart contract governance", description: "Review, audit coordination and lifecycle governance." },
      { title: "Regulatory readiness", description: "Prepare policies and controls for applicable frameworks." },
      { title: "Digital identity", description: "Explore verifiable credentials and decentralized identity models." },
    ],
    targetClients: ["Financial institutions", "Fintechs", "Enterprises exploring tokenization", "Public-sector innovation units"],
    outcomes: [
      "A clear, evidence-based view of Web3 opportunities",
      "Risk-aware strategy aligned with regulation",
      "Governance for smart contracts and digital assets",
      "Pilot roadmaps with defined success criteria",
    ],
    industries: ["banking-financial-services", "government-public-sector", "retail-ecommerce"],
    products: ["gen-flow", "gen-access"],
    offer: { label: "Explore the Web3 Readiness Program", href: "/services#packages" },
    keywords: ["Web3 Advisory", "Blockchain Readiness", "Digital Asset Strategy"],
  },
  {
    slug: "fintech-payments",
    image: { src: "/images/services/fintech-payments.webp", alt: "Illustration of a payment card, coins and a phone showing a QR payment" },
    title: "Fintech & Digital Payments Transformation",
    shortTitle: "Fintech & Payments",
    icon: CreditCard,
    summary: "Design and integrate next-generation financial ecosystems.",
    heroHeadline: "Build connected payment and financial ecosystems that scale.",
    description:
      "We design and integrate digital payment ecosystems — from QR strategy and merchant onboarding to embedded finance and open finance readiness — helping institutions extend financial access and grow transaction volumes.",
    challenges: [
      "Low digital payment adoption among merchants and customers",
      "Complex, slow merchant onboarding",
      "Fragmented payment integrations and settlement visibility",
      "Preparing for open finance and embedded finance models",
    ],
    capabilities: [
      { title: "QR payment strategy", description: "Design QR acceptance programs for merchants and communities." },
      { title: "Merchant ecosystem design", description: "Structure acquiring, onboarding and merchant value propositions." },
      { title: "Embedded finance", description: "Integrate payments, lending and financial services into platforms." },
      { title: "Open finance readiness", description: "Prepare APIs, consent and data-sharing capabilities." },
      { title: "Payment integrations", description: "Connect gateways, wallets, banks and settlement systems." },
      { title: "Merchant onboarding", description: "Digitize KYC and activation to grow active merchant bases." },
    ],
    targetClients: ["Banks and digital banks", "Payment providers and fintechs", "Cooperatives and rural banks", "Retail and platform businesses"],
    outcomes: [
      "Faster merchant onboarding and activation",
      "Higher digital payment adoption and transaction volume",
      "Unified payment integrations and settlement monitoring",
      "Progress toward financial inclusion goals",
    ],
    industries: ["banking-financial-services", "retail-ecommerce", "government-public-sector"],
    products: ["gen-flow", "gen-elevate", "gen-commerce"],
    offer: { label: "Request a Payment Ecosystem Consultation", href: "/get-started/payment-ecosystem-consultation" },
    keywords: ["Digital Payment Solutions", "Merchant Enablement", "Payment Integration"],
  },
  {
    slug: "pmo",
    image: { src: "/images/services/pmo.webp", alt: "Illustration of a checklist, a program timeline and a delivery health gauge" },
    title: "PMO-as-a-Service",
    shortTitle: "PMO-as-a-Service",
    icon: ClipboardCheck,
    summary: "Deliver transformation governance and program management.",
    heroHeadline: "Execute transformation programs with discipline and accountability.",
    description:
      "Our PMO-as-a-Service provides experienced program governance on demand — setting up the structures, reporting and controls that keep complex, multi-vendor transformation programs on time, on budget and on value.",
    challenges: [
      "Programs running late or over budget",
      "Limited executive visibility into progress and risk",
      "Multiple vendors without coordinated governance",
      "Benefits that are promised but never tracked",
    ],
    capabilities: [
      { title: "PMO setup", description: "Stand up governance structures, standards and cadences." },
      { title: "Program governance", description: "Steering committees, stage gates and decision frameworks." },
      { title: "KPI management", description: "Define, track and report the metrics that matter." },
      { title: "Vendor management", description: "Coordinate deliverables, SLAs and performance across vendors." },
      { title: "Risk management", description: "Identify, escalate and mitigate risks and dependencies early." },
      { title: "Executive reporting & benefits tracking", description: "Board-ready reporting tied to realized benefits." },
    ],
    targetClients: ["Enterprises running multi-year programs", "Government agencies", "Financial institutions", "Development programs"],
    outcomes: [
      "Predictable delivery across complex programs",
      "Real-time executive visibility of progress and risk",
      "Coordinated, accountable vendor ecosystems",
      "Benefits tracked from business case to realization",
    ],
    industries: ["government-public-sector", "banking-financial-services", "telecommunications"],
    products: ["gen-nexus"],
    offer: { label: "Discuss a Transformation PMO Retainer", href: "/contact?type=consulting&interest=pmo" },
    keywords: ["PMO as a Service", "Program Governance", "Transformation Management"],
  },
  {
    slug: "sme-acceleration",
    image: { src: "/images/services/sme-acceleration.webp", alt: "Illustration of a small store, a growth dashboard and a growing plant" },
    title: "SME Digital Acceleration Programs",
    shortTitle: "SME Acceleration",
    icon: Sprout,
    summary: "Enable digitization, payments and business growth.",
    heroHeadline: "Help small businesses digitize, get paid and grow sustainably.",
    description:
      "We design and run SME digital acceleration programs with partners, cooperatives and institutions — combining business digitization, e-payment adoption, financial literacy and marketplace access to create inclusive growth.",
    challenges: [
      "SMEs operating on cash and manual records",
      "Limited access to affordable digital tools and training",
      "Low digital payment and marketplace participation",
      "Programs that are hard to scale and measure",
    ],
    capabilities: [
      { title: "Business digitization", description: "Practical digital tools for records, inventory and sales." },
      { title: "E-payment adoption", description: "Enable SMEs to accept and manage digital payments." },
      { title: "Financial literacy", description: "Learning programs that build financial capability." },
      { title: "Merchant onboarding", description: "Structured onboarding into payment and partner ecosystems." },
      { title: "Marketplace enablement", description: "Help businesses sell through online marketplaces." },
      { title: "Entrepreneurship programs", description: "Design and deliver growth programs with partners." },
    ],
    targetClients: ["SMEs and micro-enterprises", "Cooperatives", "Banks and fintechs with SME portfolios", "Government and development programs"],
    outcomes: [
      "More SMEs operating digitally and accepting e-payments",
      "Improved business and financial capability",
      "Access to new markets and customers",
      "Measurable, reportable program impact",
    ],
    industries: ["retail-ecommerce", "banking-financial-services", "government-public-sector"],
    products: ["gen-elevate", "gen-flow", "gen-commerce"],
    offer: { label: "Apply for an SME Digitization Program", href: "/get-started/sme-digitization-program" },
    keywords: ["SME Digital Transformation", "Business Digitization", "Digital Payments for SMEs"],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)

export const engagementProcess = [
  { step: "01", title: "Discover", description: "Understand your objectives, constraints and current state through workshops and assessments." },
  { step: "02", title: "Assess", description: "Diagnose gaps and opportunities, quantify value and define success measures." },
  { step: "03", title: "Design", description: "Co-create the target state, roadmap, business case and governance model." },
  { step: "04", title: "Implement", description: "Deliver solutions, integrations and change management in focused increments." },
  { step: "05", title: "Optimize", description: "Measure outcomes, refine and scale what works — with ongoing support." },
]

export const flagshipPackages = [
  {
    slug: "enterprise-ai-accelerator",
    title: "Enterprise AI Readiness & Adoption Accelerator",
    overview: "Move from AI interest to a governed, prioritized adoption plan, with your first high-value use case scoped for a pilot.",
    scope: ["AI readiness assessment", "Use-case discovery and prioritization", "Data, security and governance review"],
    deliverables: ["AI readiness report", "Enterprise AI roadmap & business case", "Pilot design for a priority use case"],
    service: "enterprise-ai",
  },
  {
    slug: "transformation-accelerator",
    title: "Enterprise Digital Transformation Accelerator",
    overview: "A structured engagement that takes your organization from assessment to an approved, funded transformation roadmap.",
    scope: ["Digital maturity assessment", "Architecture and process review", "Prioritized initiative portfolio"],
    deliverables: ["Maturity report", "Target operating model", "12–24 month roadmap & business case"],
    service: "digital-transformation",
  },
  {
    slug: "finops-program",
    title: "FinOps & Cloud Optimization Program",
    overview: "Establish cloud cost visibility, accountability and continuous optimization across your cloud estate.",
    scope: ["Cost & utilization baseline", "Tagging and governance design", "Optimization backlog"],
    deliverables: ["Cloud cost assessment", "FinOps operating model", "Executive cost dashboards"],
    service: "finops-cloud",
  },
  {
    slug: "web3-readiness",
    title: "Web3 Readiness Program",
    overview: "A responsible, evidence-based evaluation of blockchain and digital asset opportunities for your organization.",
    scope: ["Opportunity screening", "Regulatory & risk review", "Pilot design"],
    deliverables: ["Readiness assessment", "Digital asset strategy", "Pilot roadmap"],
    service: "web3-advisory",
  },
  {
    slug: "pmo-retainer",
    title: "Transformation PMO Retainer",
    overview: "Ongoing program governance, reporting and vendor coordination for complex transformation portfolios.",
    scope: ["PMO setup and standards", "Governance cadence", "Risk & vendor management"],
    deliverables: ["Program dashboards", "Executive reports", "Benefits tracking"],
    service: "pmo",
  },
  {
    slug: "sme-ecosystem",
    title: "SME Ecosystem Enablement Program",
    overview: "A partner-led program to digitize SMEs, drive e-payment adoption and connect businesses to markets.",
    scope: ["Program design", "Merchant onboarding", "Learning and enablement"],
    deliverables: ["Program playbook", "Onboarding toolkit", "Impact reporting"],
    service: "sme-acceleration",
  },
]
