import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { PageHero, Section } from "@/components/sections/primitives"
import { ArticleCover } from "@/components/sections/article-card"
import { InsightsExplorer } from "@/components/sections/insights-explorer"
import { NewsletterForm } from "@/components/forms/newsletter-form"
import { articles, formatDate, insightCategories } from "@/lib/data/insights"

export const metadata: Metadata = {
  title: "Insights — Enterprise AI, Cloud & FinOps, Fintech, Web3 and Digital Transformation",
  description:
    "Thought leadership from G-enov8 on Enterprise AI & intelligent automation, enterprise digital transformation, FinOps & cloud, fintech & digital payments, Web3 and SME digitization.",
  alternates: { canonical: "/insights" },
}

export default function InsightsPage() {
  const featured = articles.find((a) => a.featured) ?? articles[0]
  return (
    <>
      <PageHero
        crumbs={[{ label: "Insights" }]}
        eyebrow="Insights"
        title={<>Ideas, Innovation and Insights for the <span className="text-gradient-brand">Digital Future.</span></>}
        description="Practical perspectives on Enterprise AI, cloud, fintech, emerging technology and transformation, for leaders building what comes next."
      />

      <Section>
        {/* Featured */}
        <Reveal>
          <Link href={`/insights/${featured.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-navy/10 bg-white transition hover:shadow-[0_40px_80px_-40px_rgba(23,35,52,0.45)] lg:grid-cols-2">
            <ArticleCover article={featured} className="aspect-[16/9] lg:aspect-auto lg:min-h-80" large preload sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw" />
            <div className="flex flex-col p-8 sm:p-12">
              <span className="w-fit rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">Featured</span>
              <h2 className="mt-5 text-2xl leading-tight font-extrabold text-navy transition group-hover:text-brand sm:text-3xl">{featured.title}</h2>
              <p className="mt-4 text-lg text-slate-600">{featured.excerpt}</p>
              <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                <span className="size-1 rounded-full bg-slate-300" />
                <span className="flex items-center gap-1"><Clock className="size-3.5" /> {featured.readTime}</span>
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold text-brand transition-all group-hover:gap-2.5">
                Read the featured article <ArrowRight className="size-4" />
              </span>
            </div>
          </Link>
        </Reveal>

        <div className="mt-20">
          <InsightsExplorer articles={articles} categories={insightCategories} />
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Newsletter</p>
            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Get new insights in your inbox.</h2>
            <p className="mt-3 text-lg text-white/65">Occasional, practical perspectives — no spam.</p>
          </div>
          <NewsletterForm tone="dark" />
        </div>
      </Section>
    </>
  )
}
