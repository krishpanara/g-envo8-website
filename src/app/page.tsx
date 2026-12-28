import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  Code2,
  Compass,
  Handshake,
  Landmark,
  Layers,
  Lightbulb,
  Rocket,
  Sparkles,
  Sprout,
  Store,
  Workflow,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { AnimatedHeadline, HeroDashboard, NetworkBackground } from "@/components/sections/hero-visuals"
import { Marquee } from "@/components/sections/marquee"
import { CtaBanner, IconCard, Section, SectionHeading } from "@/components/sections/primitives"
import { ProcessSteps } from "@/components/sections/process-steps"
import { SuiteShowcase } from "@/components/sections/suite-showcase"
import { ArticleCard } from "@/components/sections/article-card"
import { Illustration } from "@/components/sections/illustration"
import { AccessibleInnovation, EnterpriseQuality, PartnershipPromise } from "@/components/sections/trust"
import { EnterpriseAiSection } from "@/components/sections/enterprise-ai"
import { BusinessOutcomes } from "@/components/sections/outcomes"
import { services } from "@/lib/data/services"
import { getProduct, productsByFamily } from "@/lib/data/products"
import { industries } from "@/lib/data/industries"
import { articles } from "@/lib/data/insights"
import { differentiators, approach } from "@/lib/data/company"
import { ctas, site } from "@/lib/site"

export default function HomePage() {
  const suite = productsByFamily("gen-suite")
  const showcase = suite.map((p) => {
    const Icon = p.icon
    return {
      slug: p.slug,
      name: p.name,
      category: p.category,
      stage: p.stage,
      summary: p.summary,
      features: p.features.slice(0, 4).map((f) => f.title),
      mockup: p.mockup,
      icon: <Icon />,
    }
  })

  // Lead with the newest Enterprise AI article, then the latest from other topics.
  const homeArticles = [articles[0], ...articles.filter((a) => a.category !== articles[0].category).slice(0, 2)]

  return (
    <>
      {/* ───────────── 1. HERO ───────────── */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <NetworkBackground />
        <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute top-[-10%] right-[-5%] h-[40rem] w-[40rem] rounded-full bg-brand/20 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-[#2a5bd7]/15 blur-[120px]" />

        <div className="container-page relative grid gap-16 pt-36 pb-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12 lg:pt-44 lg:pb-32">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand">
                <span className="size-1.5 animate-pulse-soft rounded-full bg-brand" />
                {site.positioning}
              </span>
            </Reveal>
            <AnimatedHeadline parts={[{ text: "Transforming Businesses Through" }, { text: "Intelligent Technology.", highlight: true }]} />
            <Reveal delay={0.5}>
              <p className="mt-6 font-heading text-xl font-semibold text-brand sm:text-2xl">{site.tagline}</p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                From Enterprise AI and intelligent automation to cloud, fintech and digital transformation, we help businesses modernize, innovate and grow with
                practical, scalable technology solutions.
              </p>
            </Reveal>
            <Reveal delay={0.65} className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild variant="brand" size="xl">
                <Link href="/solutions">
                  Explore Our Solutions <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="xl">
                <Link href={ctas.consultation.href}>{ctas.consultation.label}</Link>
              </Button>
              <Link href={ctas.exploreAi.href} className="ml-2 inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 transition hover:text-white">
                {ctas.exploreAi.label} <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
            <Reveal delay={0.8} className="mt-10 flex flex-wrap gap-2">
              {["Enterprise AI", "Intelligent Automation", "Cloud & FinOps", "Digital Transformation"].map((t, i) => (
                <span
                  key={t}
                  className={
                    i === 0
                      ? "inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/15 px-3.5 py-1.5 text-sm font-semibold text-white"
                      : "rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm font-medium text-white/70"
                  }
                >
                  {i === 0 && <Sparkles className="size-3.5 text-brand" />}
                  {t}
                </span>
              ))}
            </Reveal>
          </div>
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <HeroDashboard />
          </div>
        </div>

        {/* Fact strip — only verifiable facts about the portfolio */}
        <div className="relative border-t border-white/10 bg-navy-950/60 backdrop-blur">
          <Stagger className="container-page grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
            {[
              { v: "5", l: "Enterprise AI capabilities" },
              { v: "7", l: "Advisory & delivery practices" },
              { v: "11", l: "Platforms & products" },
              { v: "PH + Global", l: "Philippine home market, international reach" },
            ].map((s) => (
              <StaggerItem key={s.l} className="px-2 py-7 lg:px-8">
                <p className="font-heading text-3xl font-extrabold text-white">{s.v}</p>
                <p className="mt-1 text-sm text-white/50">{s.l}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Marquee items={["Enterprise AI", "Intelligent Automation", "Generative AI", "Data Intelligence", "Technology Consulting", "Digital Transformation", "SaaS Platforms", "FinOps & Cloud", "Fintech & Payments", "Web3 Readiness", "SME Acceleration"]} />

      {/* ───────────── Enterprise AI (lead pillar) ───────────── */}
      <EnterpriseAiSection />

      {/* ───────────── 2. COMPANY INTRODUCTION ───────────── */}
      <Section>
        <SectionHeading
          eyebrow="Who we are"
          title={<>Your Partner in Business and <span className="text-brand">Technology Transformation.</span></>}
          description="G-enov8 is an integrated consulting and technology solutions company — we advise, design, develop, integrate, implement and support the technology that moves organizations forward."
        />
        <Stagger className="grid gap-5 md:grid-cols-3">
          {[
            { icon: <Compass />, title: "Consulting & Advisory", text: "Enterprise AI strategy, digital transformation, governance and advisory.", href: "/services" },
            { icon: <Code2 />, title: "Technology Solutions", text: "AI platforms, SaaS, software development, enterprise systems and integrations.", href: "/solutions" },
            { icon: <Sprout />, title: "Growth & Digital Inclusion", text: "SME acceleration, merchant enablement and inclusive digital ecosystems.", href: "/services/sme-acceleration" },
          ].map((p, i) => (
            <StaggerItem key={p.title}>
              <Link
                href={p.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-b from-white to-mist/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(23,35,52,0.4)]"
              >
                <span className="absolute top-6 right-7 font-heading text-6xl font-extrabold text-navy/[0.04]">0{i + 1}</span>
                <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-brand transition-colors group-hover:bg-brand group-hover:text-white [&_svg]:size-6">{p.icon}</span>
                <h3 className="mt-8 text-2xl font-bold text-navy">{p.title}</h3>
                <p className="mt-3 text-slate-600">{p.text}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-all group-hover:gap-2.5">
                  Learn more <ArrowRight className="size-4" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Audiences */}
        <Reveal className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Landmark />, title: "Enterprises & financial institutions", text: "Transformation, governance, technology optimization and scalable platforms." },
            { icon: <Building />, title: "Government & public sector", text: "Digital government, citizen platforms, financial inclusion and program delivery." },
            { icon: <Store />, title: "SMEs & cooperatives", text: "Affordable digitization, business tools, digital payments and growth." },
            { icon: <Handshake />, title: "Strategic partners", text: "Integration, reseller opportunities, alliances and joint business development." },
          ].map((a) => (
            <div key={a.title} className="bg-white p-6 sm:p-7">
              <span className="text-brand [&_svg]:size-6">{a.icon}</span>
              <p className="mt-4 font-heading font-bold text-navy">{a.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{a.text}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* ───────────── Accessible innovation ───────────── */}
      <AccessibleInnovation />

      {/* ───────────── Business priorities (Transform · Optimize · Automate · Connect · Grow) ───────────── */}
      <BusinessOutcomes />

      {/* ───────────── 3. SERVICES ───────────── */}
      <Section tone="mist" id="services">
        <SectionHeading
          eyebrow="What we do"
          title="Technology consulting that moves business transformation forward."
          description="Seven advisory and delivery practices, led by Enterprise AI, each connected to the platforms that help put recommendations into action."
          action={
            <Button asChild variant="outline-navy" size="lg">
              <Link href="/services">
                View All Services <ArrowRight />
              </Link>
            </Button>
          }
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = s.icon
            return (
              <StaggerItem key={s.slug}>
                <IconCard icon={<Icon />} title={s.title} description={s.summary} href={`/services/${s.slug}`} />
              </StaggerItem>
            )
          })}
          <StaggerItem>
            <Link
              href={ctas.assessment.href}
              className="group flex h-full flex-col justify-between rounded-2xl bg-brand p-7 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-600 hover:shadow-[0_24px_50px_-20px_rgba(244,119,33,0.8)]"
            >
              <Lightbulb className="size-8" />
              <div>
                <p className="mt-8 font-heading text-xl font-bold">Not sure where to start?</p>
                <p className="mt-2 text-white/85">Request a digital maturity assessment and get a clear, prioritized view.</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-semibold transition-all group-hover:gap-2.5">
                  {ctas.assessment.label} <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        </Stagger>
      </Section>

      {/* ───────────── 4. GEN SUITE ───────────── */}
      <Section tone="navy" id="gen-suite">
        <SectionHeading
          tone="dark"
          eyebrow="GEN Suite"
          title={<>Future-Ready Platforms for <span className="text-gradient-brand">Intelligent Business Growth.</span></>}
          description="Five flagship SaaS platforms that turn strategy into everyday operations, led by GEN AIQ for enterprise AI, alongside cloud cost intelligence, portfolio management, payments and SME growth."
          action={
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="brand" size="lg">
                <Link href="/solutions">Explore GEN Suite <ArrowRight /></Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <Link href={ctas.demo.href}>{ctas.demo.label}</Link>
              </Button>
            </div>
          }
        />
        <SuiteShowcase items={showcase} />
      </Section>

      {/* ───────────── 5. SYSTEMS & DIGITAL PRODUCTS ───────────── */}
      <Section>
        <SectionHeading
          eyebrow="Enterprise systems & digital products"
          title="The systems that run your business — and the products that connect it."
          align="center"
        />
        <Stagger className="grid gap-5 lg:grid-cols-3">
          {[
            { icon: <Layers />, title: "Business Systems", items: productsByFamily("business-systems"), text: "ERP, CRM and self-service portals built for growing organizations." },
            { icon: <Workflow />, title: "Digital Products", items: productsByFamily("digital-products"), text: "E-commerce, IoT and geospatial intelligence for connected operations." },
          ].map((c) => (
            <StaggerItem key={c.title}>
              <div className="flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-8">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand [&_svg]:size-6">{c.icon}</span>
                <h3 className="mt-6 text-2xl font-bold text-navy">{c.title}</h3>
                <p className="mt-2 text-slate-600">{c.text}</p>
                <ul className="mt-6 space-y-2">
                  {c.items.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/solutions/${p.slug}`} className="group flex items-center justify-between rounded-xl border border-navy/5 bg-mist/60 px-4 py-3 transition hover:border-brand/30 hover:bg-brand-50">
                        <span>
                          <span className="font-semibold text-navy">{p.name}</span>
                          <span className="ml-2 text-sm text-slate-500">{p.category}</span>
                        </span>
                        <ArrowRight className="size-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
          <StaggerItem>
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy p-8 text-white">
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
              <div className="relative flex h-full flex-col">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-white"><Rocket className="size-6" /></span>
                <h3 className="mt-6 text-2xl font-bold">Custom Technology Development</h3>
                <p className="mt-2 text-white/65">Tailored enterprise platforms, integrations and software engineering — designed around your processes and scaled with your growth.</p>
                <div className="mt-auto pt-8">
                  <Button asChild variant="brand" size="lg">
                    <Link href="/contact?type=software">Discuss your project <ArrowRight /></Link>
                  </Button>
                </div>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </Section>

      {/* ───────────── Consulting × SaaS ecosystem ───────────── */}
      <Section tone="mist">
        <SectionHeading
          eyebrow="One connected ecosystem"
          title="Consulting and platforms that reinforce each other."
          description="Every advisory practice connects to a GEN Suite platform — so insights turn into operating capability, not shelf-ware."
          align="center"
        />
        <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["enterprise-ai", "gen-aiq"],
            ["finops-cloud", "gen-pulse"],
            ["fintech-payments", "gen-flow"],
            ["pmo", "gen-nexus"],
            ["sme-acceleration", "gen-elevate"],
            ["digital-transformation", "gen-core"],
          ].map(([sSlug, pSlug]) => {
            const s = services.find((x) => x.slug === sSlug)!
            const p = getProduct(pSlug)!
            return (
              <StaggerItem key={sSlug}>
                <div className="group flex h-full items-stretch gap-3 rounded-2xl border border-navy/10 bg-white p-4 transition hover:border-brand/30 hover:shadow-md">
                  <Link href={`/services/${s.slug}`} className="min-w-0 flex-1 rounded-xl bg-mist px-4 py-3 transition hover:bg-brand-50">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Service</p>
                    <p className="text-sm leading-snug font-semibold text-navy">{s.shortTitle}</p>
                  </Link>
                  <span className="flex size-8 shrink-0 items-center justify-center self-center rounded-full bg-brand text-white transition group-hover:scale-110">
                    <ArrowRight className="size-4" />
                  </span>
                  <Link href={`/solutions/${p.slug}`} className="min-w-0 flex-1 rounded-xl bg-navy px-4 py-3 transition hover:bg-navy-800">
                    <p className="text-[11px] font-semibold tracking-wider text-brand uppercase">Platform</p>
                    <p className="text-sm leading-snug font-semibold text-white">{p.name}</p>
                  </Link>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      {/* ───────────── 6. INDUSTRIES ───────────── */}
      <Section>
        <SectionHeading
          eyebrow="Industries served"
          title="Technology solutions for industries that move the economy."
          action={
            <Button asChild variant="outline-navy" size="lg">
              <Link href="/industries">All industries <ArrowRight /></Link>
            </Button>
          }
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const Icon = ind.icon
            return (
              <StaggerItem key={ind.slug}>
                <Link href={`/industries/${ind.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(23,35,52,0.5)]">
                  <Illustration
                    src={ind.image.src}
                    alt={ind.image.alt}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/9] shrink-0"
                    imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  >
                    <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30"><Icon className="size-5" /></span>
                  </Illustration>
                  <div className="relative flex flex-1 flex-col p-7">
                    <div className="absolute inset-0 bg-navy opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative">
                    <h3 className="text-xl font-bold text-navy transition-colors group-hover:text-white">{ind.name}</h3>
                    <p className="mt-2 text-[15px] text-slate-600 transition-colors group-hover:text-white/65">{ind.capabilities.join(" · ")}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  </div>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      {/* ───────────── 7. WHY G-ENOV8 ───────────── */}
      <Section tone="navy">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              tone="dark"
              eyebrow="Why G-enov8"
              title={<>Strategy Meets Technology. <span className="text-brand">Innovation Meets Execution.</span></>}
              description="Enterprise-grade thinking with SME-inclusive impact — consulting and technology delivery under one ecosystem, without the enterprise price tag."
              className="mb-8"
            />
            <Reveal className="flex flex-wrap gap-3">
              <Button asChild variant="brand" size="lg"><Link href="/about-us">About G-enov8 <ArrowRight /></Link></Button>
            </Reveal>
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {differentiators.map((d, i) => (
              <StaggerItem key={d.title} className={i === differentiators.length - 1 ? "sm:col-span-2" : undefined}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand/40 hover:bg-white/[0.06]">
                  <span className="font-heading text-sm font-bold text-brand">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-white">{d.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">{d.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* ───────────── Enterprise-grade quality ───────────── */}
      <EnterpriseQuality tone="mist" showMethodology={false} />

      {/* ───────────── 8. APPROACH ───────────── */}
      <Section>
        <SectionHeading eyebrow="Our approach" title="Assess. Design. Transform." description="A proven, practical path from business challenge to measurable outcome." align="center" />
        <ProcessSteps steps={approach} />
      </Section>

      {/* ───────────── Strategic partnership ───────────── */}
      <PartnershipPromise />

      {/* ───────────── Insights ───────────── */}
      <Section tone="mist">
        <SectionHeading
          eyebrow="Insights"
          title="Ideas, innovation and insights for the digital future."
          action={
            <Button asChild variant="outline-navy" size="lg">
              <Link href="/insights">All insights <ArrowRight /></Link>
            </Button>
          }
        />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {homeArticles.map((a) => (
            <StaggerItem key={a.slug}>
              <ArticleCard article={a} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ───────────── 9. FINAL CTA ───────────── */}
      <CtaBanner />
    </>
  )
}
