import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion/reveal"
import { CtaBanner, PageHero, Pill, Section } from "@/components/sections/primitives"
import { industries } from "@/lib/data/industries"
import { getProduct } from "@/lib/data/products"
import { getService } from "@/lib/data/services"
import { cn } from "@/lib/utils"
import { Illustration } from "@/components/sections/illustration"

export const metadata: Metadata = {
  title: "Industries — Banking, Government, Retail, Telecom, Manufacturing & Healthcare",
  description:
    "Sector-specific technology consulting and solutions for banking & financial services, government, retail & e-commerce, telecommunications, manufacturing and healthcare.",
  alternates: { canonical: "/industries" },
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industries"
        title={<>Transforming Industries Through <span className="text-gradient-brand">Intelligent Digital Solutions.</span></>}
        description="Technology solutions for industries that move the economy, combining sector expertise, Enterprise AI, advisory practices and G-enov8 platforms."
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {industries.map((i) => (
            <a key={i.slug} href={`#${i.slug}`} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:border-brand hover:bg-brand hover:text-white">
              {i.shortName}
            </a>
          ))}
        </div>
      </PageHero>

      <Section>
        <div className="space-y-8">
          {industries.map((ind, idx) => {
            const Icon = ind.icon
            const flip = idx % 2 === 1
            return (
              <Reveal key={ind.slug} id={ind.slug} className="scroll-mt-28">
                <div className={cn("grid overflow-hidden rounded-[2rem] border border-navy/10 lg:grid-cols-2", flip && "lg:[&>*:first-child]:order-2")}>
                  <div className="relative overflow-hidden bg-navy p-8 text-white sm:p-12">
                    <div className="bg-grid absolute inset-0" />
                    <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-brand/25 blur-3xl" />
                    <div className="relative">
                      <Illustration
                        src={ind.image.src}
                        alt={ind.image.alt}
                        sizes="(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 100vw"
                        className="mb-8 aspect-[16/9] rounded-2xl ring-1 ring-white/10"
                      >
                        <span className="absolute bottom-4 left-4 flex size-12 items-center justify-center rounded-xl bg-brand shadow-lg shadow-brand/30"><Icon className="size-6" /></span>
                      </Illustration>
                      <h2 className="text-[clamp(1.6rem,7.5vw,1.875rem)] font-extrabold [overflow-wrap:anywhere]">{ind.name}</h2>
                      <p className="mt-4 text-lg text-white/70">{ind.summary}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {ind.capabilities.map((c) => <Pill key={c} tone="dark">{c}</Pill>)}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col bg-white p-8 sm:p-12">
                    <p className="text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">Recommended solutions</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {ind.solutions.map((s) => {
                        const svc = getService(s)!
                        return <Link key={s} href={`/services/${s}`}><Pill>{svc.shortTitle}</Pill></Link>
                      })}
                    </div>
                    <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">Relevant products</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {ind.products.map((p) => {
                        const prod = getProduct(p)!
                        return (
                          <Link key={p} href={`/solutions/${p}`} className="rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white transition hover:bg-brand">
                            {prod.name}
                          </Link>
                        )
                      })}
                    </div>
                    <div className="mt-6 rounded-2xl bg-gradient-to-br from-brand-50 to-white p-5 ring-1 ring-brand/15">
                      <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-brand uppercase"><Sparkles className="size-3.5" /> Enterprise AI applications</p>
                      <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                        {ind.aiUseCases.map((u) => (
                          <li key={u.title} className="flex items-start gap-2 text-sm font-medium text-navy">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                            {u.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">Example use cases</p>
                    <ul className="mt-3 space-y-2">
                      {ind.useCases.map((u) => (
                        <li key={u.title} className="text-[15px] text-slate-600"><span className="font-semibold text-navy">{u.title}.</span> {u.description}</li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-3 pt-8">
                      <Button asChild variant="brand" size="lg">
                        <Link href={`/contact?type=consulting&industry=${ind.slug}`}>Inquire for {ind.shortName.split(" ")[0]} <ArrowRight /></Link>
                      </Button>
                      <Button asChild variant="outline-navy" size="lg">
                        <Link href={`/industries/${ind.slug}`}>Industry details</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Section>

      <CtaBanner />
    </>
  )
}
