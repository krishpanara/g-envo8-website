import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Eye, Flag, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections/primitives"
import { businessStructure, differentiators, mission, vision } from "@/lib/data/company"
import { ctas, site } from "@/lib/site"
import { AccessibleInnovation, EnterpriseQuality, PartnershipPromise } from "@/components/sections/trust"
import { Illustration } from "@/components/sections/illustration"
import { TechnologyPillars } from "@/components/sections/enterprise-ai"

export const metadata: Metadata = {
  title: "About Us — Bridging Enterprise Transformation and Inclusive Digital Growth",
  description:
    "G-enov8 Technologies is an Enterprise AI and digital transformation partner: a technology consulting, systems design and SaaS solutions company based in Taguig City, Philippines, serving enterprises, institutions, government and SMEs.",
  alternates: { canonical: "/about-us" },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }]}
        eyebrow="About G-enov8"
        title={<>Bridging Enterprise Transformation and <span className="text-gradient-brand">Inclusive Digital Growth.</span></>}
        description="An Enterprise AI and digital transformation partner: technology consulting, systems design and SaaS solutions that make enterprise innovation accessible."
        actions={
          <>
            <Button asChild variant="brand" size="xl"><Link href="/partners#apply">Partner With G-enov8 <ArrowRight /></Link></Button>
            <Button asChild variant="outline-light" size="xl"><Link href="/contact">Connect With Our Team</Link></Button>
          </>
        }
      />

      {/* Overview */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow"><span className="h-px w-6 bg-brand" />Company overview</p>
            <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">{site.positioning}</h2>
            <p className="mt-3 font-heading text-lg font-semibold text-brand">{site.brandMessage}</p>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>
                G-enov8 Technologies is a next-generation technology consulting, systems design and SaaS solutions company, and an{" "}
                <strong className="font-semibold text-navy">Enterprise AI &amp; Digital Transformation Partner</strong>.
              </p>
              <p>
                We help organizations adopt, integrate and maximize the value of artificial intelligence, automation and emerging technologies through strategic
                consulting, intelligent platforms and practical business solutions.
              </p>
              <p>
                We help enterprises, financial institutions, government agencies, cooperatives and SMEs accelerate digital transformation through practical,
                scalable and future-ready technology.
              </p>
              <p>
                We bridge enterprise innovation and inclusive economic growth through expertise in Enterprise AI and intelligent automation, technology
                governance, FinOps, cloud optimization, digital payments and Web3 readiness — delivering enterprise-grade solutions without the excessive cost and complexity
                traditionally associated with enterprise technology.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="grid grid-cols-2 gap-4">
            <Illustration
              src="/images/about/overview.webp"
              alt="Illustration of G-enov8’s connected advisory, technology and growth capabilities"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="col-span-2 aspect-[16/9] rounded-3xl ring-1 ring-navy/10"
            />
            {[
              { k: "Advise", v: "Strategy, governance & transformation" },
              { k: "Design", v: "Architecture, systems & roadmaps" },
              { k: "Develop", v: "SaaS, software & integrations" },
              { k: "Support", v: "Implementation, PMO & optimization" },
            ].map((x, i) => (
              <div key={x.k} className={`rounded-3xl p-6 ${i === 0 || i === 3 ? "bg-navy text-white" : "border border-navy/10 bg-mist"}`}>
                <p className={`font-heading text-3xl font-extrabold ${i === 0 || i === 3 ? "text-brand" : "text-navy"}`}>{x.k}</p>
                <p className={`mt-3 text-sm ${i === 0 || i === 3 ? "text-white/65" : "text-slate-600"}`}>{x.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Vision & Mission */}
      <Section tone="navy">
        <Stagger className="grid gap-6 lg:grid-cols-2">
          {[
            { icon: <Eye />, label: "Our Vision", text: vision },
            { icon: <Flag />, label: "Our Mission", text: mission },
          ].map((b) => (
            <StaggerItem key={b.label}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
                <div className="absolute -top-20 -right-20 size-56 rounded-full bg-brand/15 blur-3xl" />
                <span className="relative flex size-12 items-center justify-center rounded-xl bg-brand text-white [&_svg]:size-6">{b.icon}</span>
                <h2 className="relative mt-6 text-2xl font-bold text-white">{b.label}</h2>
                <p className="relative mt-4 text-lg leading-relaxed text-white/75">{b.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Differentiators */}
      <Section>
        <SectionHeading eyebrow="What makes us different" title="Strategy meets technology. Innovation meets execution." align="center" />
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((d, i) => (
            <StaggerItem key={d.title} className={i === 6 ? "sm:col-span-2 lg:col-span-1" : undefined}>
              <div className="group h-full rounded-2xl border border-navy/10 bg-white p-6 transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg">
                <span className="flex size-10 items-center justify-center rounded-full bg-brand-50 font-heading text-sm font-bold text-brand transition group-hover:bg-brand group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-bold text-navy">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{d.text}</p>
              </div>
            </StaggerItem>
          ))}
          <StaggerItem>
            <Link href={ctas.consultation.href} className="flex h-full flex-col justify-between rounded-2xl bg-brand p-6 text-white transition hover:bg-brand-600">
              <p className="font-heading text-lg font-bold">See how we can help your organization.</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold">Book a consultation <ArrowRight className="size-4" /></span>
            </Link>
          </StaggerItem>
        </Stagger>
      </Section>

      {/* Accessible innovation */}
      <AccessibleInnovation />

      {/* Technology portfolio */}
      <Section tone="mist">
        <SectionHeading
          eyebrow="Our technology portfolio"
          title="Four technology pillars. Enterprise AI leads."
          description="AI is our leading differentiator, while cloud, digital platforms and emerging technologies remain the complementary capabilities that make it work."
        />
        <TechnologyPillars />
      </Section>

      {/* Business structure */}
      <Section>
        <SectionHeading
          eyebrow="Our business structure"
          title="Three integrated teams. One accountable partner."
          description="Advisory, engineering and growth teams work as one — so strategy, technology and impact stay connected."
        />
        <Stagger className="grid gap-5 lg:grid-cols-3">
          {businessStructure.map((p, i) => (
            <StaggerItem key={p.title}>
              <div className="h-full overflow-hidden rounded-3xl border border-navy/10 bg-white">
                <div className={`p-7 ${i === 1 ? "bg-brand text-white" : "bg-navy text-white"}`}>
                  <p className="font-heading text-sm font-semibold tracking-widest opacity-70">TEAM 0{i + 1}</p>
                  <h3 className="mt-2 text-2xl font-bold">{p.title}</h3>
                </div>
                <ul className="divide-y divide-navy/5 p-3">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 px-4 py-3 text-[15px] font-medium text-navy">
                      <span className="size-1.5 rounded-full bg-brand" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Enterprise-grade quality */}
      <EnterpriseQuality tone="mist" />

      {/* Strategic partnership */}
      <PartnershipPromise showCta={false} />

      {/* Leadership */}
      <Section>
        <SectionHeading eyebrow="Leadership" title="Led with vision for inclusive digital growth." />
        <Reveal className="grid overflow-hidden rounded-3xl border border-navy/10 bg-white lg:grid-cols-[380px_1fr]">
          {/* TODO: replace with the professional executive portrait supplied by the company (next/image). */}
          <div className="relative flex min-h-80 items-end bg-navy p-8">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute top-1/2 left-1/2 flex size-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-brand to-brand-700 font-heading text-5xl font-extrabold text-white shadow-[0_30px_60px_-20px_rgba(244,119,33,0.6)]">
              RG
            </div>
            <div className="relative">
              <p className="font-heading text-2xl font-bold text-white">Reyna Genove</p>
              <p className="text-brand">Chief Executive Officer</p>
            </div>
          </div>
          <div className="p-8 sm:p-12">
            <Quote className="size-10 text-brand/30" />
            <p className="mt-4 text-xl leading-relaxed font-medium text-navy sm:text-2xl">
              G-enov8 exists to make enterprise innovation accessible — helping institutions transform responsibly while extending the benefits of technology
              to SMEs and communities.
            </p>
            <p className="mt-6 leading-relaxed text-slate-600">
              As Chief Executive Officer, Reyna Genove leads G-enov8 Technologies’ strategy across consulting, SaaS and digital inclusion, guiding the
              company’s vision to become the Philippines’ most trusted bridge between enterprise transformation and inclusive digital growth.
            </p>
            {/* Executive biography, background and credentials to be supplied by G-enov8 — do not add unverified details. */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="brand" size="lg"><Link href="/contact">Connect With Our Team <ArrowRight /></Link></Button>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBanner
        title="Partner with G-enov8."
        description="Join us in building inclusive, future-ready digital ecosystems — as a client, technology partner or strategic ally."
        actions={[
          { label: "Partner With G-enov8", href: "/partners#apply", variant: "brand" },
          { label: "Book a Consultation", href: ctas.consultation.href },
        ]}
      />
    </>
  )
}
