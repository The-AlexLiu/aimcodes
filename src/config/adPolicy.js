import { DISCOVERABLE_COLLECTION_KEYS, isIndexableRoute, SEO_ARTICLES } from '../seo/routes.js'

/**
 * This allowlist is intentionally conservative. It prevents future ad code from
 * appearing beside reaction-test controls, error states, legal pages, or thin
 * crosshair routes where an ad could be mistaken for a product action.
 */
export function isAdEligibleRoute(route, locale) {
  if (!route) return false
  if (route.type === 'collection' && !DISCOVERABLE_COLLECTION_KEYS.includes(route.collectionKey)) return false
  if (route.type === 'article' && !Object.hasOwn(SEO_ARTICLES, route.articleKey)) return false
  if (!isIndexableRoute(route, locale)) return false
  // Keep individual profiles, including all copy/share workspaces, ad-free.
  return ['home', 'catalog', 'collection', 'article', 'guide'].includes(route.type)
}
