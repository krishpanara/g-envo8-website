"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowRight, RotateCw } from "lucide-react"
import { Button } from "@/components/ui/button"

const RELOAD_KEY = "g8_chunk_reload"

/**
 * Friendly fallback for unexpected errors.
 *
 * The most common cause in production is a visitor whose open tab still
 * references files from a previous deployment (a "chunk load" error). In that
 * case we reload once automatically so the visitor gets the latest version.
 */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    const message = error instanceof Error ? `${error.name} ${error.message}` : String(error)
    const staleDeployment = /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(message)
    if (staleDeployment && !sessionStorage.getItem(RELOAD_KEY)) {
      sessionStorage.setItem(RELOAD_KEY, "1")
      window.location.reload()
      return
    }
    sessionStorage.removeItem(RELOAD_KEY)
    console.error(error)
  }, [error])

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy-950 pt-24 text-white">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[120px]" />
      <div className="container-page relative text-center">
        <h1 className="text-3xl font-extrabold sm:text-4xl">This page didn’t load properly.</h1>
        <p className="mx-auto mt-4 max-w-md text-white/65">
          This is usually temporary, for example after a website update or a brief connection issue. Please try again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="brand" size="xl" onClick={() => window.location.reload()}>
            Reload page <RotateCw />
          </Button>
          <Button variant="outline-light" size="xl" onClick={() => retry()}>
            Try again
          </Button>
          <Button asChild variant="outline-light" size="xl">
            <Link href="/">Back to home <ArrowRight /></Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
