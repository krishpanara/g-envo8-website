"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, ChevronDown, Menu, Sparkles, X } from "lucide-react"
import { Logo } from "@/components/brand"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import { ctas, mainNav } from "@/lib/site"

export type MenuLink = { title: string; href: string; description: string; icon: string }
export type MegaMenus = {
  services: MenuLink[]
  suite: MenuLink[]
  systems: MenuLink[]
  digital: MenuLink[]
  industries: MenuLink[]
}

const megaKeys: Record<string, keyof typeof labels> = {
  "/services": "services",
  "/solutions": "solutions",
  "/industries": "industries",
}
const labels = { services: "Services", solutions: "Solutions", industries: "Industries" }

export function Header({ menus, icons }: { menus: MegaMenus; icons: Record<string, React.ReactNode> }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close menus on navigation (adjusting state during render, not in an effect).
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setOpen(null)
    setMobileOpen(false)
  }

  const solid = scrolled || open !== null

  const openMenu = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(key)
  }
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140)
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid ? "border-b border-navy/10 bg-white/90 shadow-[0_8px_30px_-12px_rgba(23,35,52,0.18)] backdrop-blur-xl" : "bg-transparent"
      )}
      onMouseLeave={scheduleClose}
    >
      <div className={cn("container-page flex items-center justify-between gap-6 transition-all", scrolled ? "h-16" : "h-20")}>
        <Logo variant={solid ? "dark" : "light"} className="h-9 sm:h-10" priority />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const key = megaKeys[item.href]
              const active = isActive(item.href)
              const base = cn(
                "relative inline-flex h-10 items-center gap-1 rounded-lg px-3 text-[14px] font-medium transition-colors",
                solid ? "text-navy/80 hover:text-navy" : "text-white/80 hover:text-white",
                active && (solid ? "text-navy" : "text-white")
              )
              return (
                <li key={item.href} onMouseEnter={() => (key ? openMenu(key) : setOpen(null))}>
                  {key ? (
                    <button
                      type="button"
                      className={base}
                      aria-expanded={open === key}
                      onClick={() => setOpen(open === key ? null : key)}
                      onFocus={() => openMenu(key)}
                    >
                      {item.title === "Solutions & Products" ? "Solutions" : item.title}
                      <ChevronDown className={cn("size-3.5 transition-transform", open === key && "rotate-180")} />
                      {active && <ActiveDot />}
                    </button>
                  ) : (
                    <Link href={item.href} className={base}>
                      {item.title}
                      {active && <ActiveDot />}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="brand" size="lg" className="hidden sm:inline-flex">
            <Link href={ctas.consultation.href}>
              {ctas.consultation.label}
              <ArrowRight />
            </Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-xl border transition-colors xl:hidden",
                  solid ? "border-navy/15 text-navy hover:bg-mist" : "border-white/20 text-white hover:bg-white/10"
                )}
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              onOpenAutoFocus={(e) => e.preventDefault()}
              className="flex h-dvh w-full flex-col gap-0 border-l-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex h-18 shrink-0 items-center justify-between border-b border-navy/10 px-5">
                <Logo className="h-9" />
                <SheetClose asChild>
                  <button
                    type="button"
                    aria-label="Close menu"
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-navy/15 text-navy transition-colors hover:bg-mist"
                  >
                    <X className="size-5" />
                  </button>
                </SheetClose>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <nav aria-label="Mobile" className="px-3 py-3">
                  {[{ title: "Home", href: "/" }, ...mainNav].map((item) => {
                    const key = megaKeys[item.href]
                    const active = isActive(item.href)
                    const row = cn(
                      "relative flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left font-sans text-[17px] font-semibold tracking-normal transition-colors",
                      active ? "bg-brand/[0.07] text-brand" : "text-navy hover:bg-mist"
                    )
                    if (!key)
                      return (
                        <Link key={item.href} href={item.href} className={row} aria-current={active ? "page" : undefined}>
                          {item.title}
                          {active && <span className="size-1.5 rounded-full bg-brand" />}
                        </Link>
                      )
                    const links =
                      key === "services"
                        ? menus.services
                        : key === "industries"
                          ? menus.industries
                          : [...menus.suite, ...menus.systems, ...menus.digital]
                    return (
                      <Accordion key={item.href} type="single" collapsible>
                        <AccordionItem value={item.href} className="border-none">
                          <AccordionTrigger className={cn(row, "items-center border-0 hover:no-underline aria-expanded:bg-mist focus-visible:ring-2 focus-visible:ring-brand/40 **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-current")}>
                            {item.title}
                          </AccordionTrigger>
                          <AccordionContent className="pt-1 pb-3 [&_a]:no-underline">
                            <div className="ml-6 border-l border-navy/10 pl-2">
                              {links.map((l) => (
                                <Link
                                  key={l.href}
                                  href={l.href}
                                  className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] transition-colors",
                                    pathname === l.href ? "bg-mist font-semibold text-navy" : "text-slate-600 hover:bg-mist hover:text-navy"
                                  )}
                                >
                                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand [&_svg]:size-4">
                                    {icons[l.icon]}
                                  </span>
                                  <span className="min-w-0 leading-snug">{l.title}</span>
                                </Link>
                              ))}
                              <Link href={item.href} className="mt-1 flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-brand">
                                View all {labels[key].toLowerCase()} <ArrowRight className="size-4" />
                              </Link>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    )
                  })}
                </nav>

                <div className="px-5 pb-5">
                  <Link
                    href={ctas.exploreAi.href}
                    className="group relative block overflow-hidden rounded-2xl bg-navy p-5 text-white"
                  >
                    <span className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-brand/30 blur-2xl" aria-hidden />
                    <span className="relative inline-flex items-center gap-1.5 rounded-full bg-brand/15 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-brand uppercase">
                      <Sparkles className="size-3.5" /> Enterprise AI
                    </span>
                    <span className="relative mt-3 block font-heading text-lg leading-snug font-bold">
                      Make your business smarter with Enterprise AI.
                    </span>
                    <span className="relative mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-all group-hover:gap-2.5">
                      {ctas.exploreAi.label} <ArrowRight className="size-4" />
                    </span>
                  </Link>
                </div>
              </div>

              <div className="shrink-0 space-y-2.5 border-t border-navy/10 bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <Button asChild variant="brand" size="lg" className="w-full">
                  <Link href={ctas.consultation.href}>
                    {ctas.consultation.label} <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline-navy" size="lg" className="w-full">
                  <Link href={ctas.demo.href}>{ctas.demo.label}</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-full hidden border-b border-navy/10 bg-white shadow-[0_30px_60px_-30px_rgba(23,35,52,0.35)] xl:block"
            onMouseEnter={() => openMenu(open)}
            onMouseLeave={scheduleClose}
          >
            <div className="container-page grid grid-cols-12 gap-8 py-8">
              {open === "services" && (
                <>
                  <MenuIntro
                    title="Consulting & Advisory"
                    text="Seven practices, led by Enterprise AI & intelligent automation, from strategy to measurable outcomes."
                    href="/services"
                    cta="All services"
                  />
                  <MenuGrid links={menus.services} icons={icons} cols="grid-cols-2" className="col-span-9" />
                </>
              )}
              {open === "solutions" && (
                <>
                  <MenuIntro
                    title="Solutions & Products"
                    text="GEN AIQ enterprise AI, GEN Suite platforms, business systems and digital products."
                    href="/solutions"
                    cta="Explore all solutions"
                  />
                  <div className="col-span-9 grid grid-cols-3 gap-6">
                    <MenuColumn title="GEN Suite" links={menus.suite} icons={icons} />
                    <MenuColumn title="Business Systems" links={menus.systems} icons={icons} />
                    <MenuColumn title="Digital Products" links={menus.digital} icons={icons} />
                  </div>
                </>
              )}
              {open === "industries" && (
                <>
                  <MenuIntro
                    title="Industries"
                    text="Sector-specific capabilities for the industries that move the economy."
                    href="/industries"
                    cta="All industries"
                  />
                  <MenuGrid links={menus.industries} icons={icons} cols="grid-cols-3" className="col-span-9" />
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function ActiveDot() {
  return <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand" />
}

function MenuIntro({ title, text, href, cta }: { title: string; text: string; href: string; cta: string }) {
  return (
    <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-navy p-6 text-white">
      <div>
        <p className="eyebrow">G-enov8</p>
        <p className="mt-3 font-heading text-xl font-bold">{title}</p>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
      </div>
      <Link href={href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all">
        {cta} <ArrowRight className="size-4" />
      </Link>
    </div>
  )
}

function MenuGrid({ links, icons, cols, className }: { links: MenuLink[]; icons: Record<string, React.ReactNode>; cols: string; className?: string }) {
  return (
    <div className={cn("grid gap-1", cols, className)}>
      {links.map((l) => (
        <MenuEntry key={l.href} link={l} icon={icons[l.icon]} />
      ))}
    </div>
  )
}

function MenuColumn({ title, links, icons }: { title: string; links: MenuLink[]; icons: Record<string, React.ReactNode> }) {
  return (
    <div>
      <p className="mb-2 px-3 text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">{title}</p>
      <div className="grid gap-1">
        {links.map((l) => (
          <MenuEntry key={l.href} link={l} icon={icons[l.icon]} compact />
        ))}
      </div>
    </div>
  )
}

function MenuEntry({ link, icon, compact }: { link: MenuLink; icon: React.ReactNode; compact?: boolean }) {
  return (
    <Link href={link.href} className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-mist">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white [&_svg]:size-[18px]">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-semibold text-navy">{link.title}</span>
        <span className={cn("mt-0.5 block text-[13px] leading-snug text-slate-500", compact && "line-clamp-1")}>{link.description}</span>
      </span>
    </Link>
  )
}
