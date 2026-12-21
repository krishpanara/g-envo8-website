import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Clock, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion/reveal"
import { Breadcrumbs, Section } from "@/components/sections/primitives"
import { ArticleCard } from "@/components/sections/article-card"
import { NewsletterForm } from "@/components/forms/newsletter-form"
import { FacebookIcon, LinkedInIcon } from "@/components/brand"
import { articles, formatDate, getArticle } from "@/lib/data/insights"
import { getService } from "@/lib/data/services"
import { getProduct } from "@/lib/data/products"
import { site } from "@/lib/site"

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) return {}
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.excerpt,
      publishedTime: a.date,
      images: [{ url: a.cover.src, width: 1600, height: 900, alt: a.cover.alt }],
    },
  }
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  const url = `${site.url}/insights/${article.slug}`
  const service = article.related.service ? getService(article.related.service) : undefined
  const product = article.related.product ? getProduct(article.related.product) : undefined
  const related = articles.filter((a) => a.slug !== article.slug).sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category)).slice(0, 3)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `${site.url}${article.cover.src}`,
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author.name },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/logo-dark.png` } },
    mainEntityOfPage: url,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden bg-navy-950 pt-36 pb-36 text-white sm:pt-44 sm:pb-48">
        <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/20 blur-[120px]" />
        <div className="container-page relative max-w-4xl">
          <Breadcrumbs crumbs={[{ label: "Insights", href: "/insights" }, { label: article.category }]} />
          <Reveal>
            <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">{article.category}</span>
            <h1 className="mt-5 text-3xl leading-tight font-extrabold sm:text-5xl">{article.title}</h1>
            <p className="mt-5 text-lg text-white/70 sm:text-xl">{article.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/60">
              <span className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-brand font-heading font-bold text-white">G8</span>
                <span>
                  <span className="block font-semibold text-white">{article.author.name}</span>
                  <span className="block text-xs">{article.author.role}</span>
                </span>
              </span>
              <span className="size-1 rounded-full bg-white/30" />
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span className="size-1 rounded-full bg-white/30" />
              <span className="flex items-center gap-1"><Clock className="size-3.5" /> {article.readTime}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cover image */}
      <div className="container-page relative z-10 -mt-24 max-w-5xl sm:-mt-36">
        {/* Not animated: this is the page's main (LCP) image and should paint immediately. */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-navy shadow-[0_40px_80px_-40px_rgba(23,35,52,0.6)] ring-1 ring-white/10">
          <Image src={article.cover.src} alt={article.cover.alt} fill preload sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
        </div>
      </div>

      <Section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_300px]">
          <article className="prose-article min-w-0">
            {article.body.map((b, i) =>
              b.type === "h2" ? <h2 key={i}>{b.text}</h2> : b.type === "ul" ? <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul> : <p key={i}>{b.text}</p>
            )}

            {/* Article CTA */}
            <div className="not-prose mt-12 overflow-hidden rounded-3xl bg-navy p-8 text-white sm:p-10">
              <p className="eyebrow">Put this into practice</p>
              <p className="mt-3 font-heading text-2xl font-bold">
                {service ? `Talk to our ${service.shortTitle} team.` : "Talk to a G-enov8 specialist."}
              </p>
              <p className="mt-2 text-white/65">Get a practical perspective on your organization’s priorities.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="brand" size="lg">
                  <Link href={service?.offer.href ?? "/contact?type=consulting"}>{service?.offer.label ?? "Book a Consultation"} <ArrowRight /></Link>
                </Button>
                {product && (
                  <Button asChild variant="outline-light" size="lg"><Link href={`/solutions/${product.slug}`}>Explore {product.name}</Link></Button>
                )}
              </div>
            </div>

            <Link href="/insights" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand">
              <ArrowLeft className="size-4" /> Back to all insights
            </Link>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-navy/10 p-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">Share</p>
              <div className="mt-3 flex gap-2">
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className="flex size-10 items-center justify-center rounded-lg bg-mist text-navy transition hover:bg-brand hover:text-white"><LinkedInIcon className="size-4" /></a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className="flex size-10 items-center justify-center rounded-lg bg-mist text-navy transition hover:bg-brand hover:text-white"><FacebookIcon className="size-4" /></a>
                <a href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(url)}`} aria-label="Share by email" className="flex size-10 items-center justify-center rounded-lg bg-mist text-navy transition hover:bg-brand hover:text-white"><Mail className="size-4" /></a>
              </div>
            </div>
            <div className="rounded-2xl border border-navy/10 p-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">About the author</p>
              <p className="mt-3 font-heading font-bold text-navy">{article.author.name}</p>
              <p className="mt-1 text-sm text-slate-600">G-enov8’s consultants and engineers share practical perspectives from across our advisory practices and platforms.</p>
            </div>
            <div className="rounded-2xl bg-mist p-6">
              <p className="font-heading font-bold text-navy">Subscribe to insights</p>
              <NewsletterForm className="mt-4 [&>div]:flex-col [&>div]:sm:flex-col" />
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="mb-10 text-3xl font-extrabold text-navy">Related articles</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </Section>
    </>
  )
}
