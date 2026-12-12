import { resolve } from 'node:path'
import { indexableCrosshairIds } from '../src/data/catalogManifest.js'
import { crosshairSlug } from '../src/seo/routes.js'

// Keep public product previews independent of the editorial indexing policy.
// Supplemental profiles are built into the cache and copied by ID after Vite
// clears dist. Retired cache entries can never be published by a directory copy.
export function profileImages(id) {
  const slug = crosshairSlug(id)
  return [`images/crosshairs/${slug}.webp`, `images/og/crosshairs/${slug}.jpg`]
}

export function previewRoot(projectRoot, id) {
  return resolve(projectRoot, indexableCrosshairIds.includes(id) ? 'public' : '.cache/aimcodes/previews')
}
