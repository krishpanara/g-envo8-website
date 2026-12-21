import { Header, type MenuLink } from "@/components/layout/header"
import { services } from "@/lib/data/services"
import { productsByFamily } from "@/lib/data/products"
import { industries } from "@/lib/data/industries"

/** Server wrapper: builds menu data and pre-renders icons for the client header. */
export function SiteHeader() {
  const icons: Record<string, React.ReactNode> = {}
  const toLinks = <T extends { slug: string; icon: React.ComponentType }>(items: T[], href: (i: T) => string, title: (i: T) => string, desc: (i: T) => string): MenuLink[] =>
    items.map((i) => {
      const Icon = i.icon
      icons[i.slug] = <Icon />
      return { title: title(i), href: href(i), description: desc(i), icon: i.slug }
    })

  const product = (family: Parameters<typeof productsByFamily>[0]) =>
    toLinks(productsByFamily(family), (p) => `/solutions/${p.slug}`, (p) => p.name, (p) => p.category)

  const menus = {
    services: toLinks(services, (s) => `/services/${s.slug}`, (s) => s.title, (s) => s.summary),
    suite: product("gen-suite"),
    systems: product("business-systems"),
    digital: product("digital-products"),
    industries: toLinks(industries, (i) => `/industries/${i.slug}`, (i) => i.shortName, (i) => i.capabilities.slice(0, 3).join(", ")),
  }

  return <Header menus={menus} icons={icons} />
}
