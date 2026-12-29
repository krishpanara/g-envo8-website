import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Tailwind CSS is processed through postcss.config.mjs (works with Turbopack and webpack).
  // Earlier drafts of the sitemap used these URLs; keep them working.
  async redirects() {
    return [
      { source: "/services/ai-automation", destination: "/services/enterprise-ai", permanent: true },
      { source: "/services/ai-data-automation", destination: "/services/enterprise-ai", permanent: true },
      { source: "/solutions/gen-suite", destination: "/solutions#gen-suite", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/insights/consulting-and-saas-together", destination: "/insights/turning-strategy-into-results", permanent: true },
    ]
  },
}

export default nextConfig
