export const insightCategories = [
  "Enterprise AI & Intelligent Automation",
  "Enterprise Digital Transformation",
  "FinOps & Cloud Optimization",
  "Fintech & Digital Payments",
  "Web3 & Emerging Technologies",
  "SME Digitization",
  "Business & Technology Strategy",
] as const

export type InsightCategory = (typeof insightCategories)[number]

export type Article = {
  slug: string
  title: string
  category: InsightCategory
  excerpt: string
  date: string // ISO
  readTime: string
  /** Cover image (16:9, ideally 1600×900). Placeholder illustrations live in /public/insights — replace with real imagery anytime. */
  cover: { src: string; alt: string }
  featured?: boolean
  author: { name: string; role: string }
  related: { service?: string; product?: string }
  body: ({ type: "p"; text: string } | { type: "h2"; text: string } | { type: "ul"; items: string[] })[]
}

const team = { name: "G-enov8 Insights Team", role: "Technology & Strategy" }

export const articles: Article[] = [
  {
    slug: "enterprise-knowledge-assistants",
    cover: { src: "/insights/enterprise-knowledge-assistants.webp", alt: "Illustration of company documents and a search lens feeding an AI knowledge assistant" },
    title: "Enterprise Knowledge Assistants: Getting Generative AI Right Inside Your Organization",
    category: "Enterprise AI & Intelligent Automation",
    excerpt: "Generative AI is most useful when it knows your business. Here is how to build assistants that give staff accurate, governed answers from your own knowledge.",
    date: "2026-12-10",
    readTime: "6 min read",
    author: team,
    related: { service: "enterprise-ai", product: "gen-aiq" },
    body: [
      { type: "p", text: "Most organizations already hold the answers their people need: in policies, manuals, procedures, product documentation and years of email. The problem is finding them. Enterprise knowledge assistants use generative AI to put that knowledge within reach, but only if they are designed with care." },
      { type: "h2", text: "Ground the assistant in approved sources" },
      { type: "p", text: "Retrieval-augmented generation (RAG) lets an assistant search a curated set of your documents and answer from them, rather than from general internet knowledge. Answers should cite their sources, so staff can check them and trust them." },
      { type: "h2", text: "Start with one well-defined audience" },
      { type: "p", text: "A focused first use case, such as HR policy questions or operations procedures for one department, is easier to curate, test and measure than an assistant that tries to answer everything for everyone." },
      { type: "h2", text: "Build governance in from day one" },
      { type: "ul", items: ["Respect existing access rights: people should only see answers from documents they are allowed to read", "Keep a clear owner for each knowledge source and review it regularly", "Log questions and answers for quality monitoring and audit", "Tell users when to escalate to a person"] },
      { type: "h2", text: "Measure usefulness, not just usage" },
      { type: "p", text: "Track whether answers were accepted, corrected or escalated. That feedback shows which documents need updating and where the assistant adds real value." },
      { type: "p", text: "Done well, a knowledge assistant becomes one of the most practical first steps into generative AI: visible to staff, low-risk to pilot and grounded in information the organization already trusts." },
    ],
  },
  {
    slug: "intelligent-document-processing",
    cover: { src: "/insights/intelligent-document-processing.webp", alt: "Illustration of a document being scanned by AI and checked against a validation list" },
    title: "Intelligent Document Processing: Where AI Automation Pays Off First",
    category: "Enterprise AI & Intelligent Automation",
    excerpt: "Forms, invoices, claims and applications are some of the most practical places to start with AI. A guide to choosing the right first process.",
    date: "2026-12-02",
    readTime: "5 min read",
    author: team,
    related: { service: "enterprise-ai", product: "gen-aiq" },
    body: [
      { type: "p", text: "Many operations still depend on people reading documents and typing what they find into another system. Intelligent document processing combines AI that reads and classifies documents with business rules and human review, so routine work moves faster without losing control." },
      { type: "h2", text: "Look for high volume and clear rules" },
      { type: "p", text: "The best first candidates are processes with many similar documents, well-understood fields and a clear definition of a correct result: invoices, claims, application forms, delivery receipts and onboarding documents." },
      { type: "h2", text: "Keep people in the loop" },
      { type: "p", text: "No extraction is perfect. Good designs route low-confidence results and exceptions to staff, who review and correct them. Those corrections then improve the process over time." },
      { type: "h2", text: "Connect it to the systems that matter" },
      { type: "ul", items: ["Send validated data straight into core, ERP or case-management systems", "Keep the original document linked to every record for audit", "Apply data-privacy controls to sensitive personal and financial information", "Report on volumes, exceptions and turnaround times"] },
      { type: "p", text: "Document processing is rarely the most glamorous AI project, but it is often the one that delivers visible, measurable improvement first, and builds the confidence to tackle more ambitious use cases." },
    ],
  },
  {
    slug: "ai-readiness-before-ai-adoption",
    cover: { src: "/insights/ai-readiness-before-ai-adoption.webp", alt: "Illustration of an AI readiness gauge beside a neural network" },
    title: "AI Readiness Comes Before AI Adoption: Five Questions Every Leadership Team Should Ask",
    category: "Enterprise AI & Intelligent Automation",
    excerpt: "Most AI programs stall not because of the technology, but because the organization was not ready. Here is how to assess readiness before you invest.",
    date: "2026-11-18",
    readTime: "6 min read",
    featured: true,
    author: team,
    related: { service: "enterprise-ai", product: "gen-aiq" },
    body: [
      { type: "p", text: "Artificial intelligence has moved from experimentation to boardroom priority. Yet many organizations discover, after the first pilots, that scaling AI is harder than expected. The bottleneck is rarely the model — it is data quality, process clarity, skills and governance." },
      { type: "h2", text: "1. Which business problems are worth solving?" },
      { type: "p", text: "Start with outcomes, not tools. Identify the processes where speed, accuracy or capacity constraints have a measurable cost, and rank them by value and feasibility." },
      { type: "h2", text: "2. Is our data fit for purpose?" },
      { type: "p", text: "AI depends on accessible, consistent and well-governed data. A readiness review should map where critical data lives, who owns it and how reliable it is." },
      { type: "h2", text: "3. Do we have the skills to adopt — not just build?" },
      { type: "p", text: "Adoption requires people who can redesign workflows around AI and judge its outputs. Training and change management matter as much as engineering." },
      { type: "h2", text: "4. How will we govern AI responsibly?" },
      { type: "ul", items: ["Clear policies for acceptable use", "Human review for high-impact decisions", "Privacy, security and audit controls", "Ongoing monitoring of quality and bias"] },
      { type: "h2", text: "5. How will we measure success?" },
      { type: "p", text: "Define success metrics before the pilot begins — cycle time, error rates, capacity released or customer satisfaction — so scaling decisions are based on evidence." },
      { type: "p", text: "A structured readiness assessment turns these questions into a prioritized, funded roadmap. That is the foundation for AI that delivers sustained value." },
    ],
  },
  {
    slug: "finops-is-a-team-sport",
    cover: { src: "/insights/finops-is-a-team-sport.webp", alt: "Illustration of a cloud above cost bars trending down, with a stack of coins" },
    title: "FinOps Is a Team Sport: Building Cloud Cost Accountability Across Finance and Engineering",
    category: "FinOps & Cloud Optimization",
    excerpt: "Cloud cost optimization fails when it is treated as a one-off cleanup. Sustainable savings come from shared accountability.",
    date: "2026-10-29",
    readTime: "5 min read",
    author: team,
    related: { service: "finops-cloud", product: "gen-pulse" },
    body: [
      { type: "p", text: "Cloud made infrastructure fast and flexible — and made spending decentralized. Engineers can provision resources in minutes, but finance often sees the impact weeks later. FinOps closes that gap." },
      { type: "h2", text: "Visibility first" },
      { type: "p", text: "You cannot optimize what you cannot see. Consistent tagging and cost allocation by team, product and environment are the foundation of every FinOps practice." },
      { type: "h2", text: "Accountability second" },
      { type: "p", text: "When teams see the cost of what they run, behavior changes. Showback reports and budgets give engineering owners the context to make cost-aware decisions." },
      { type: "h2", text: "Optimization as a habit" },
      { type: "ul", items: ["Rightsize over-provisioned resources", "Remove idle and orphaned assets", "Plan commitments for steady workloads", "Review unit costs alongside business metrics"] },
      { type: "p", text: "The most mature organizations treat cloud cost as a product metric — reviewed regularly, owned clearly and improved continuously." },
    ],
  },
  {
    slug: "qr-payments-merchant-activation",
    cover: { src: "/insights/qr-payments-merchant-activation.webp", alt: "Illustration of a storefront connected to a phone showing a QR payment" },
    title: "From Sign-Up to Active Use: Why Merchant Activation Matters More Than Merchant Count",
    category: "Fintech & Digital Payments",
    excerpt: "Onboarding numbers look good in reports, but inclusive digital payments depend on merchants who actually transact.",
    date: "2026-10-08",
    readTime: "5 min read",
    author: team,
    related: { service: "fintech-payments", product: "gen-flow" },
    body: [
      { type: "p", text: "Digital payment programs often celebrate the number of merchants onboarded. But a QR code on a counter only creates value when customers use it and merchants trust it." },
      { type: "h2", text: "Design for the first 30 days" },
      { type: "p", text: "The weeks after onboarding determine whether a merchant becomes an active user. Simple settlement, clear support and visible benefits build that trust." },
      { type: "h2", text: "Measure what matters" },
      { type: "ul", items: ["Activation rate within 30 days", "Transactions per active merchant", "Settlement exceptions and resolution time", "Merchant retention over time"] },
      { type: "p", text: "Programs that track activation — not just enrollment — can intervene early, target support and build ecosystems that last." },
    ],
  },
  {
    slug: "sme-digitization-starts-small",
    cover: { src: "/insights/sme-digitization-starts-small.webp", alt: "Illustration of a laptop growth dashboard beside a growing plant" },
    title: "SME Digitization Starts Small: Practical First Steps for Micro and Small Businesses",
    category: "SME Digitization",
    excerpt: "Digital transformation is not only for large enterprises. For SMEs, the right first steps can unlock growth quickly.",
    date: "2026-09-16",
    readTime: "4 min read",
    author: team,
    related: { service: "sme-acceleration", product: "gen-elevate" },
    body: [
      { type: "p", text: "Small businesses are the backbone of the economy, yet many still run on cash and notebooks. Digitization does not need to be complex or expensive to make a difference." },
      { type: "h2", text: "Three practical first steps" },
      { type: "ul", items: ["Accept digital payments to reach more customers", "Keep simple digital records of sales and stock", "List products on an online channel or marketplace"] },
      { type: "p", text: "Each step builds capability and data — and data opens doors to better financing, planning and growth." },
      { type: "h2", text: "The role of ecosystems" },
      { type: "p", text: "Banks, cooperatives, government programs and technology partners each play a role. When they coordinate, SMEs get tools, training and market access together." },
    ],
  },
  {
    slug: "transformation-roadmaps-that-work",
    cover: { src: "/insights/transformation-roadmaps-that-work.webp", alt: "Illustration of a transformation roadmap with completed milestones and a goal flag" },
    title: "Transformation Roadmaps That Actually Get Delivered",
    category: "Enterprise Digital Transformation",
    excerpt: "A roadmap is only as good as the governance behind it. How to connect strategy, funding and execution.",
    date: "2026-08-27",
    readTime: "6 min read",
    author: team,
    related: { service: "digital-transformation", product: "gen-nexus" },
    body: [
      { type: "p", text: "Many transformation strategies look compelling on paper but lose momentum in execution. The difference lies in how initiatives are prioritized, funded and governed." },
      { type: "h2", text: "Prioritize by value and readiness" },
      { type: "p", text: "Sequence initiatives so early wins build credibility and capabilities for larger changes later." },
      { type: "h2", text: "Govern with clarity" },
      { type: "ul", items: ["Named executive owners for each initiative", "Stage gates linked to measurable outcomes", "Integrated risk and dependency management", "Benefits tracked after go-live"] },
      { type: "p", text: "A dedicated transformation office — in-house or as a service — keeps the roadmap alive, visible and accountable." },
    ],
  },
  {
    slug: "web3-separating-signal-from-noise",
    cover: { src: "/insights/web3-separating-signal-from-noise.webp", alt: "Illustration of connected isometric blockchain blocks" },
    title: "Web3 Readiness: Separating Signal From Noise",
    category: "Web3 & Emerging Technologies",
    excerpt: "Blockchain can create real value in the right contexts. A disciplined readiness approach helps organizations find them.",
    date: "2026-07-30",
    readTime: "5 min read",
    author: team,
    related: { service: "web3-advisory" },
    body: [
      { type: "p", text: "After cycles of hype, organizations are asking a more mature question: where does blockchain genuinely outperform existing approaches?" },
      { type: "h2", text: "Start with the problem" },
      { type: "p", text: "Use cases with multiple parties, shared records and a need for verifiable trust are the strongest candidates — for example, credentials, provenance and certain settlement scenarios." },
      { type: "h2", text: "Assess readiness and risk" },
      { type: "ul", items: ["Regulatory requirements in each market", "Smart contract and custody risks", "Integration with existing systems", "Internal skills and governance"] },
      { type: "p", text: "A readiness program gives leadership an evidence-based view — and a responsible path to pilots where the value is clear." },
    ],
  },
  {
    slug: "consulting-and-saas-together",
    cover: { src: "/insights/consulting-and-saas-together.webp", alt: "Illustration of advisory and platform circles overlapping into a shared outcome" },
    title: "Why Advisory and Platforms Work Better Together",
    category: "Business & Technology Strategy",
    excerpt: "Strategy without execution stalls; tools without strategy disappoint. Integrated delivery closes the gap.",
    date: "2026-06-24",
    readTime: "4 min read",
    author: team,
    related: { service: "digital-transformation" },
    body: [
      { type: "p", text: "Organizations often buy advice from one firm and technology from another — then struggle to connect them. An integrated approach aligns recommendations with platforms that can implement them." },
      { type: "h2", text: "From insight to implementation" },
      { type: "p", text: "A FinOps assessment becomes more valuable when its findings flow directly into a cost intelligence platform. An AI readiness review is more actionable when use cases can be tracked and governed in one place." },
      { type: "p", text: "This is the model behind G-enov8: consulting practices and GEN Suite platforms designed to reinforce each other." },
    ],
  },
]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
