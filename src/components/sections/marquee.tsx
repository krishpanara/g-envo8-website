import { Sparkle } from "lucide-react"

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-navy-900 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-heading text-lg font-semibold whitespace-nowrap text-white/70">
            {t}
            <Sparkle className="size-4 text-brand" />
          </span>
        ))}
      </div>
    </div>
  )
}
