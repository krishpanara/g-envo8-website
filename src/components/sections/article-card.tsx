import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Clock } from "lucide-react"
import { formatDate, type Article } from "@/lib/data/insights"
import { cn } from "@/lib/utils"

export function ArticleCover({
  article,
  className,
  large,
  preload,
  sizes = "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw",
}: {
  article: Pick<Article, "category" | "cover">
  className?: string
  large?: boolean
  /** Preload above-the-fold covers (e.g. the featured article). */
  preload?: boolean
  sizes?: string
}) {
  return (
    <div className={cn("relative overflow-hidden bg-navy", className)}>
      <Image
        src={article.cover.src}
        alt={article.cover.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
      {/* keeps the category label readable on any image */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/45 via-transparent to-transparent" />
      <span
        className={cn(
          "absolute top-4 left-4 rounded-full border border-white/15 bg-navy-950/55 px-3 py-1 font-medium text-white backdrop-blur-md",
          large ? "text-sm" : "text-[11px]"
        )}
      >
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
