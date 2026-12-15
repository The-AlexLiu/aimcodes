import { access, readFile, readdir, stat } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import {
  catalogCrosshairs,
  crosshairCollectionKeys,
  crosshairCollections,
  indexableCrosshairIds,
  featuredCrosshairIds,
} from '../src/data/catalogManifest.js'
import { createTranslator, localizeCrosshair } from '../src/i18n/translations.js'
import { localeRoutes } from '../src/i18n/localeRoutes.js'
import { HOME_PREVIEW } from '../src/seo/homePreview.js'
import { routeMetadata, SITE_ORIGIN } from '../src/seo/metadata.js'
import { crosshairSlug, isIndexableRoute, routePath } from '../src/seo/routes.js'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicRoot = resolve(projectRoot, 'public')
const distRoot = resolve(projectRoot, 'dist')
const errors = []

async function validateImage(filePath, expected) {
  try {
    const fileStat = await stat(filePath)
    if (fileStat.size < 8_000) errors.push(`${filePath}: image is unexpectedly small (${fileStat.size} bytes)`)
    const metadata = await sharp(filePath).metadata()
    if (metadata.width !== expected.width || metadata.height !== expected.height || metadata.format !== expected.format) {
      errors.push(`${filePath}: expected ${expected.width}x${expected.height} ${expected.format}, found ${metadata.width}x${metadata.height} ${metadata.format}`)
    }
  } catch (error) {
    errors.push(`${filePath}: ${error.message}`)
  }
}

const imageCrosshairs = catalogCrosshairs.filter(item => featuredCrosshairIds.includes(item.id))
if (imageCrosshairs.length !== featuredCrosshairIds.length) errors.push(`featured crosshair image source mismatch: expected ${featuredCrosshairIds.length}`)

for (const crosshair of imageCrosshairs) {
  const slug = crosshairSlug(crosshair.id)
  await validateImage(resolve(publicRoot, `images/crosshairs/${slug}.webp`), { width: 1080, height: 1080, format: 'webp' })
  await validateImage(resolve(publicRoot, `images/og/crosshairs/${slug}.jpg`), { width: 1200, height: 630, format: 'jpeg' })
}

// Check the deployed artifacts for every routable detail, including supplemental profiles.
for (const { id } of catalogCrosshairs) {
  const slug = crosshairSlug(id)
  await validateImage(resolve(distRoot, `images/crosshairs/${slug}.webp`), { width: 1080, height: 1080, format: 'webp' })
  await validateImage(resolve(distRoot, `images/og/crosshairs/${slug}.jpg`), { width: 1200, height: 630, format: 'jpeg' })
}

for (const collection of Object.values(crosshairCollections)) {
  await validateImage(resolve(publicRoot, `images/og/collections/${collection.slug}.jpg`), { width: 1200, height: 630, format: 'jpeg' })
}

const [standaloneFiles, crosshairOgFiles, collectionOgFiles] = await Promise.all([
  readdir(resolve(publicRoot, 'images/crosshairs')),
  readdir(resolve(publicRoot, 'images/og/crosshairs')),
  readdir(resolve(publicRoot, 'images/og/collections')),
])
if (standaloneFiles.filter((name) => name.endsWith('.webp')).length < imageCrosshairs.length) errors.push(`standalone image count mismatch: expected at least ${imageCrosshairs.length}`)
if (crosshairOgFiles.filter((name) => name.endsWith('.jpg')).length < imageCrosshairs.length) errors.push(`crosshair OG image count mismatch: expected at least ${imageCrosshairs.length}`)
if (collectionOgFiles.filter((name) => name.endsWith('.jpg')).length !== crosshairCollectionKeys.length) errors.push(`collection OG image count mismatch: expected ${crosshairCollectionKeys.length}`)

await validateImage(resolve(distRoot, HOME_PREVIEW.path.slice(1)), { width: HOME_PREVIEW.width, height: HOME_PREVIEW.height, format: 'webp' })

const imageSitemapPath = resolve(distRoot, 'sitemap-images.xml')
await access(imageSitemapPath).catch((error) => errors.push(`${imageSitemapPath}: ${error.message}`))
const imageSitemap = await readFile(imageSitemapPath, 'utf8').catch(() => '')
const sitemapPages = [...imageSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
const sitemapImages = [...imageSitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((match) => match[1])
const expectedSitemapCount = Object.keys(localeRoutes).reduce((count, locale) => (
  count
  + Number(isIndexableRoute({ type: 'home' }, locale))
  + crosshairCollectionKeys.filter((collectionKey) => isIndexableRoute({ type: 'collection', collectionKey }, locale)).length
  + indexableCrosshairIds.filter((crosshairId) => isIndexableRoute({ type: 'crosshair', crosshairId }, locale)).length
), 0)
const expectedSitemapImageCount = Object.keys(localeRoutes).reduce((count, locale) => (
  count
  + Number(isIndexableRoute({ type: 'home' }, locale))
  + crosshairCollectionKeys.filter((collectionKey) => isIndexableRoute({ type: 'collection', collectionKey }, locale)).length
  + indexableCrosshairIds.filter((crosshairId) => isIndexableRoute({ type: 'crosshair', crosshairId }, locale)).length * 2
), 0)
if (sitemapPages.length !== expectedSitemapCount) errors.push(`sitemap-images.xml: expected ${expectedSitemapCount} page URLs, found ${sitemapPages.length}`)
if (sitemapImages.length !== expectedSitemapImageCount) errors.push(`sitemap-images.xml: expected ${expectedSitemapImageCount} image URLs, found ${sitemapImages.length}`)
if (new Set(sitemapPages).size !== sitemapPages.length) errors.push('sitemap-images.xml: duplicate page URLs found')
if (sitemapImages.some((url) => !url.startsWith(`${SITE_ORIGIN}/images/`))) errors.push('sitemap-images.xml: image URL outside the public image directory found')

for (const locale of Object.keys(localeRoutes)) {
  const home = routeMetadata(locale, { type: 'home' })
  const homeHtml = await readFile(resolve(distRoot, routePath(locale, { type: 'home' }).slice(1), 'index.html'), 'utf8')
  for (const expected of [
    `<meta property="og:image" content="${home.image}" />`,
    `<meta name="twitter:image" content="${home.image}" />`,
    `"primaryImageOfPage":{"@id":"${home.canonical}#primaryimage"}`,
    `<img src="${home.image}" width="${HOME_PREVIEW.width}" height="${HOME_PREVIEW.height}"`,
  ]) if (!homeHtml.includes(expected)) errors.push(`${home.canonical}: missing ${expected}`)
  const homeEntry = imageSitemap.split('</url>').find((entry) => entry.includes(`<loc>${home.canonical}</loc>`))
  if (isIndexableRoute({ type: 'home' }, locale) && !homeEntry?.includes(`<image:loc>${home.image}</image:loc>`)) {
    errors.push(`sitemap-images.xml: missing homepage image for ${home.canonical}`)
  }

  const t = createTranslator(locale)
  const localizedCrosshairs = catalogCrosshairs.map((item) => localizeCrosshair(item, locale, t))

  for (const crosshairId of featuredCrosshairIds) {
    const crosshair = localizedCrosshairs.find((item) => item.id === crosshairId)
    const route = { type: 'crosshair', crosshairId }
    const metadata = routeMetadata(locale, route, crosshair)
    const pageUrl = `${SITE_ORIGIN}${routePath(locale, route)}`
    const indexed = isIndexableRoute(route, locale)
    if (indexed && !sitemapPages.includes(pageUrl)) errors.push(`sitemap-images.xml: missing ${pageUrl}`)
    if (!indexed && sitemapPages.includes(pageUrl)) errors.push(`sitemap-images.xml: noindex page included ${pageUrl}`)
    if (indexed && !sitemapImages.includes(metadata.image)) errors.push(`sitemap-images.xml: missing ${metadata.image}`)
    if (indexed && !sitemapImages.includes(metadata.standaloneImage)) errors.push(`sitemap-images.xml: missing ${metadata.standaloneImage}`)
    const html = await readFile(resolve(distRoot, routePath(locale, route).slice(1), 'index.html'), 'utf8')
    for (const expected of [
      `<meta property="og:image" content="${metadata.image}" />`,
      `<meta property="og:image:alt" content="${metadata.imageAlt}" />`,
      `<meta name="twitter:image" content="${metadata.image}" />`,
      `"primaryImageOfPage":{"@id":"${metadata.canonical}#primaryimage"}`,
      `<img class="seo-static-hero-image" src="${metadata.standaloneImage}"`,
    ]) if (!html.includes(expected)) errors.push(`${pageUrl}: missing ${expected}`)
  }

  for (const collectionKey of crosshairCollectionKeys) {
    const route = { type: 'collection', collectionKey }
    const metadata = routeMetadata(locale, route)
    const pageUrl = `${SITE_ORIGIN}${routePath(locale, route)}`
    const indexed = isIndexableRoute(route, locale)
    if (indexed && !sitemapPages.includes(pageUrl)) errors.push(`sitemap-images.xml: missing ${pageUrl}`)
    if (!indexed && sitemapPages.includes(pageUrl)) errors.push(`sitemap-images.xml: noindex page included ${pageUrl}`)
    if (indexed && !sitemapImages.includes(metadata.image)) errors.push(`sitemap-images.xml: missing ${metadata.image}`)
  }
}

const robots = await readFile(resolve(distRoot, 'robots.txt'), 'utf8')
if (!robots.includes(`${SITE_ORIGIN}/sitemap-images.xml`)) errors.push('robots.txt: image sitemap URL missing')

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log(`Validated ${catalogCrosshairs.length} deployed preview pairs, ${imageCrosshairs.length} featured standalone images, ${imageCrosshairs.length + crosshairCollectionKeys.length} required OG images, ${expectedSitemapCount} localized image sitemap pages, and ${expectedSitemapImageCount} image references.`)
