import Link from "next/link"
import { ArrowUpRight, Clock } from "lucide-react"
import { formatDate, type Article } from "@/lib/data/insights"
import { cn } from "@/lib/utils"

const coverTones = [
  "from-[#1e2d42] via-[#172334] to-[#0e1622]",
  "from-[#2a1a10] via-[#172334] to-[#0e1622]",
  "from-[#13263d] via-[#172334] to-[#22180f]",
]

export function ArticleCover({ article, className, large }: { article: Pick<Article, "category" | "slug">; className?: string; large?: boolean }) {
  const tone = coverTones[article.slug.length % coverTones.length]
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br", tone, className)}>
      <div className="bg-grid absolute inset-0 opacity-80" />
      <div className="absolute -right-10 -bottom-16 size-48 rounded-full bg-brand/40 blur-3xl transition-transform duration-500 group-hover:scale-125" />
      <svg viewBox="0 0 200 100" className="absolute inset-0 size-full opacity-40" preserveAspectRatio="none" aria-hidden>
        <path d="M0,70 C30,60 50,75 80,50 C110,25 140,45 170,30 L200,20" fill="none" stroke="#F47721" strokeWidth="0.8" />
        <path d="M0,85 C40,80 70,90 110,70 C150,50 170,60 200,50" fill="none" stroke="white" strokeOpacity="0.3" strokeWidth="0.5" />
      </svg>
      <span className={cn("absolute top-4 left-4 rounded-full bg-white/10 px-3 py-1 font-medium text-white backdrop-blur", large ? "text-sm" : "text-[11px]")}>
        {article.category}
      </span>
    </div>
  )
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/insights/${article.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(23,35,52,0.35)]">
      <ArticleCover article={article} className="h-44" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span className="size-1 rounded-full bg-slate-300" />
          <span className="flex items-center gap-1"><Clock className="size-3" /> {article.readTime}</span>
        </div>
        <h3 className="mt-3 text-lg leading-snug font-bold text-navy transition-colors group-hover:text-brand">{article.title}</h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-slate-600">{article.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand">
          Read article <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  )
}
