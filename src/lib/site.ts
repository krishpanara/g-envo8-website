/**
 * Global site configuration. Update contact details and social URLs here —
 * every page, the footer, structured data and forms read from this file.
 */
export const site = {
  name: "G-enov8 Technologies",
  shortName: "G-enov8",
  url: "https://www.genov8tech.io",
  domain: "www.genov8tech.io",
  positioning: "Enterprise Innovation. Made Accessible.",
  tagline: "Enterprise-Grade Solutions. Without the Enterprise Price Tag.",
  description:
    "G-enov8 Technologies is an integrated technology consulting and solutions company helping enterprises, financial institutions, government and SMEs modernize operations through digital transformation, AI, cloud & FinOps, fintech and SaaS platforms.",
  email: "connect@genov8tech.io",
  executiveEmail: "reyna.genove@genov8tech.io",
  address: {
    line1: "Vireo, South Union Drive",
    line2: "Arca South, Taguig City",
    country: "Philippines",
    full: "Vireo, South Union Drive, Arca South, Taguig City, Philippines",
  },
  // TODO: replace with the official company page URLs once confirmed.
  social: {
    linkedin: "https://www.linkedin.com/company/",
    facebook: "https://www.facebook.com/",
  },
  // Static year avoids non-deterministic rendering under Cache Components.
  copyrightYear: 2026,
} as const

export type NavChild = { title: string; href: string; description?: string }
export type NavItem = { title: string; href: string; children?: NavChild[] }

export const mainNav: NavItem[] = [
  { title: "About Us", href: "/about-us" },
  { title: "Services", href: "/services" },
  { title: "Solutions & Products", href: "/solutions" },
  { title: "Industries", href: "/industries" },
  { title: "Our Work", href: "/our-work" },
  { title: "Partners", href: "/partners" },
  { title: "Insights", href: "/insights" },
  { title: "Contact Us", href: "/contact" },
]

export const ctas = {
  consultation: { label: "Book a Consultation", href: "/contact?type=consulting" },
  proposal: { label: "Request a Proposal", href: "/contact?type=proposal" },
  demo: { label: "Request a Product Demo", href: "/get-started/product-demo" },
  assessment: { label: "Request an Assessment", href: "/get-started/digital-maturity-assessment" },
  partner: { label: "Become a Partner", href: "/partners#apply" },
  contact: { label: "Contact Our Team", href: "/contact" },
} as const
