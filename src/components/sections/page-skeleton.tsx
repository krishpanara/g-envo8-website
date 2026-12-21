/**
 * Navigation fallback for dynamic detail pages (used by `loading.tsx`).
 * Mirrors the dark PageHero + first content section so the switch is seamless.
 */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading page…</span>
      <section className="relative overflow-hidden bg-navy-950 pt-36 pb-20 sm:pt-44 sm:pb-28">
        <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-32 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-brand/20 blur-[120px]" />
        <div className="container-page relative animate-pulse">
          <div className="h-4 w-48 rounded-full bg-white/10" />
          <div className="mt-10 h-3 w-40 rounded-full bg-brand/40" />
          <div className="mt-6 h-12 w-full max-w-2xl rounded-2xl bg-white/10" />
          <div className="mt-3 h-12 w-2/3 max-w-xl rounded-2xl bg-white/10" />
          <div className="mt-8 h-4 w-full max-w-xl rounded-full bg-white/[0.07]" />
          <div className="mt-3 h-4 w-5/6 max-w-lg rounded-full bg-white/[0.07]" />
          <div className="mt-10 flex gap-3">
            <div className="h-11 w-44 rounded-xl bg-brand/50" />
            <div className="h-11 w-40 rounded-xl bg-white/10" />
          </div>
        </div>
      </section>
      <section className="py-20 sm:py-28">
        <div className="container-page grid animate-pulse gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-48 rounded-2xl bg-mist" />
          ))}
        </div>
      </section>
    </div>
  )
}
