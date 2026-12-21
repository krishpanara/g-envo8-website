import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy-950 pt-24 text-white">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[120px]" />
      <div className="container-page relative text-center">
        <p className="font-heading text-8xl font-extrabold text-gradient-brand sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">This page could not be found.</h1>
        <p className="mx-auto mt-4 max-w-md text-white/65">The page may have moved. Explore our services and solutions, or get in touch with our team.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="brand" size="xl"><Link href="/">Back to home <ArrowRight /></Link></Button>
          <Button asChild variant="outline-light" size="xl"><Link href="/contact">Contact us</Link></Button>
        </div>
      </div>
    </section>
  )
}
