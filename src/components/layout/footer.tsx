import Link from "next/link"
import { Mail, MapPin, Globe } from "lucide-react"
import { FacebookIcon, LinkedInIcon, Logo } from "@/components/brand"
import { NewsletterForm } from "@/components/forms/newsletter-form"
import { services } from "@/lib/data/services"
import { products } from "@/lib/data/products"
import { site } from "@/lib/site"

const company = [
  { title: "About Us", href: "/about-us" },
  { title: "Industries", href: "/industries" },
  { title: "Our Work", href: "/our-work" },
  { title: "Partners", href: "/partners" },
  { title: "Insights", href: "/insights" },
  { title: "Contact Us", href: "/contact" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />

      <div className="container-page relative">
        {/* Newsletter band */}
        <div className="grid gap-8 border-b border-white/10 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Insights newsletter</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Ideas and insights for the digital future.</h2>
            <p className="mt-2 text-white/60">Practical perspectives on Enterprise AI, cloud, fintech and transformation, delivered occasionally.</p>
          </div>
          <NewsletterForm tone="dark" />
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" className="h-11" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/60">
              {site.positioning} {site.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm font-semibold text-brand">{site.brandMessage}</p>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                {site.address.full}
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <Globe className="mt-0.5 size-4 shrink-0 text-brand" />
                {site.domain}
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="G-enov8 on LinkedIn" className="flex size-10 items-center justify-center rounded-lg border border-white/15 text-white/70 transition hover:border-brand hover:bg-brand hover:text-white">
                <LinkedInIcon className="size-4" />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="G-enov8 on Facebook" className="flex size-10 items-center justify-center rounded-lg border border-white/15 text-white/70 transition hover:border-brand hover:bg-brand hover:text-white">
                <FacebookIcon className="size-4" />
              </a>
            </div>
          </div>

          <FooterCol title="Services" className="lg:col-span-3" links={services.map((s) => ({ title: s.shortTitle, href: `/services/${s.slug}` }))} />
          <FooterCol title="Solutions" className="lg:col-span-3" links={products.map((p) => ({ title: `${p.name}`, href: `/solutions/${p.slug}` }))} twoCols />
          <FooterCol title="Company" className="lg:col-span-2" links={company} />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.copyrightYear} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Notice</Link>
            <Link href="/sitemap.xml" className="hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links, className, twoCols }: { title: string; links: { title: string; href: string }[]; className?: string; twoCols?: boolean }) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold tracking-wide text-white">{title}</p>
      <ul className={twoCols ? "mt-4 grid grid-cols-2 gap-x-4 gap-y-3" : "mt-4 space-y-3"}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-brand">
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
