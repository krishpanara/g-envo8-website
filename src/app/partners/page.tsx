import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BrainCircuit, Globe2, Handshake, Network, Plug, Repeat, Rocket, Store, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { CheckList, IconCard, PageHero, Section, SectionHeading } from "@/components/sections/primitives"
import { ProcessSteps } from "@/components/sections/process-steps"
import { InquiryForm } from "@/components/forms/inquiry-form"
import { Illustration } from "@/components/sections/illustration"
import { aiPartnership } from "@/lib/data/ai"

export const metadata: Metadata = {
  title: "Partners — AI, Technology, Reseller & Strategic Partnerships",
  description:
    "Partner with G-enov8 Technologies: AI technology and solution partnerships, joint commercialization, technology and integration partnerships, reseller and channel programs, strategic alliances and business development, in the Philippines and internationally.",
  alternates: { canonical: "/partners" },
}

const types = [
  { icon: <Plug />, title: "Technology partnerships", description: "Integrate your AI, data or software platform with GEN Suite and G-enov8 solutions to deliver more complete outcomes for clients." },
  { icon: <Store />, title: "Reseller & channel partnerships", description: "Offer GEN Suite platforms and G-enov8 business systems to your customers and markets." },
  { icon: <Network />, title: "Strategic alliances", description: "Co-create programs and solutions for enterprises, institutions, government and SMEs." },
  { icon: <TrendingUp />, title: "Business development partnerships", description: "Collaborate on joint go-to-market, referrals and new market entry." },
]

export default function PartnersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Partners" }]}
        eyebrow="Partnerships"
        title={<>Building Technology Partnerships. <span className="text-gradient-brand">Creating Greater Business Opportunities.</span></>}
        description="G-enov8 collaborates with like-minded AI, technology and growth providers and experts to expand access to innovative solutions and create sustainable business opportunities."
        actions={
          <>
            <Button asChild variant="brand" size="xl"><Link href="#apply">Become a Technology Partner <ArrowRight /></Link></Button>
            <Button asChild variant="outline-light" size="xl"><Link href="#models">Partnership models</Link></Button>
          </>
        }
        aside={
          <div className="relative hidden lg:block">
            <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-brand/15 blur-3xl" />
            <Illustration
              src="/images/partners/hero.webp"
              alt="Illustration of two partner puzzle pieces connecting beside a globe with market locations"
              preload
              sizes="(min-width: 1280px) 600px, 45vw"
              className="aspect-[16/10] rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15"
            />
          </div>
        }
      />

      <Section id="models">
        <SectionHeading eyebrow="Partnership models" title="Ways to partner with G-enov8." align="center" />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {types.map((t) => (
            <StaggerItem key={t.title}>
              <IconCard icon={t.icon} title={t.title} description={t.description} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="mist" id="ai-partnerships">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Enterprise AI partnerships"
              title={<>Bring AI to market <span className="text-gradient-brand">together.</span></>}
              description={aiPartnership.description}
              className="mb-8"
            />
            <Reveal className="flex flex-wrap gap-3">
              <Button asChild variant="brand" size="xl"><Link href="#apply">Propose an AI partnership <ArrowRight /></Link></Button>
              <Button asChild variant="outline-navy" size="xl"><Link href="/solutions/gen-aiq">About GEN AIQ</Link></Button>
            </Reveal>
          </div>
          <Stagger className="grid gap-4">
            {aiPartnership.models.map((m, i) => {
              const Icon = [BrainCircuit, Plug, Rocket][i]
              return (
                <StaggerItem key={m.title}>
                  <div className="flex gap-5 rounded-2xl border border-navy/10 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/25"><Icon className="size-6" /></span>
                    <div>
                      <h3 className="text-lg font-bold text-navy">{m.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{m.text}</p>
                    </div>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            tone="dark"
            eyebrow="Why partner with us"
            title="Grow together across the Philippines and beyond."
            description="We combine consulting relationships, a growing product ecosystem and on-the-ground market knowledge — and we welcome international partners."
            className="mb-0"
          />
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: <Handshake />, t: "Access to enterprise, government and SME clients" },
              { icon: <Rocket />, t: "Joint AI and GEN Suite solutions" },
              { icon: <Globe2 />, t: "Philippine home market, international outlook" },
              { icon: <Repeat />, t: "Recurring SaaS and services opportunities" },
            ].map((b) => (
              <StaggerItem key={b.t}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="text-brand [&_svg]:size-6">{b.icon}</span>
                  <p className="font-medium text-white/85">{b.t}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How it works" title="From application to joint success." align="center" />
        <ProcessSteps
          steps={[
            { title: "Apply", description: "Tell us about your company, offering and proposed partnership." },
            { title: "Fit review", description: "We assess alignment, markets and mutual opportunities." },
            { title: "Launch", description: "Agreement, enablement and a joint plan to grow together." },
          ]}
        />
      </Section>

      <Section tone="mist" id="apply">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <p className="eyebrow"><span className="h-px w-6 bg-brand" />Partnership inquiry</p>
            <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">Become a G-enov8 Partner.</h2>
            <p className="mt-4 text-lg text-slate-600">Partners from any country are welcome. Share your details and proposal, and our partnerships team will be in touch.</p>
            <CheckList className="mt-8" items={["International partner inquiries welcome", "AI, technology, reseller, referral and alliance models", "Response within five business days"]} />
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
            <InquiryForm variant="partner" defaultInquiryType="Strategic partnership" />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
