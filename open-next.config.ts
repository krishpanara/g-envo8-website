import { defineCloudflareConfig } from "@opennextjs/cloudflare"
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache"

/**
 * OpenNext adapter config for Cloudflare Workers.
 *
 * Every page on this site is prerendered at build time and nothing uses
 * time-based revalidation, so prerendered pages are served straight from
 * Workers static assets (no R2/KV cache to provision).
 * If you later add ISR / `revalidate`, switch to the R2 incremental cache:
 * https://opennext.js.org/cloudflare/caching
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
})
