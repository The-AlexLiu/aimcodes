import worker from '../cloudflare/worker.mjs'
import { agentDirectory } from '../src/data/agentDirectory.js'
import { spotlightAgents } from '../src/data/agentsCollectionData.js'
import { collectionDisplayIds } from '../src/data/catalogDisplay.js'
import { crosshairCollections, getCatalogCrosshair } from '../src/data/catalogManifest.js'
import { access, readFile, stat } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { localeRoutes, normalizeLocale } from '../src/i18n/localeRoutes.js'
import { routeMetadata } from '../src/seo/metadata.js'
import { DISCOVERABLE_COLLECTION_KEYS, isIndexableRoute, parseSeoRoute, routePath, SEO_ARTICLE_KEYS, SEO_COLLECTION_KEYS, SEO_TOOL_KEYS, TRUST_PAGE_KEYS } from '../src/seo/routes.js'
import { trials, trialCode } from '../src/utils/profileTrial.js'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;')

function checkCollectionCodes(html, locale, key, path) {
  if (!DISCOVERABLE_COLLECTION_KEYS.includes(key)) return
  const codes = [...html.matchAll(/<details\b[^>]*data-entry-code="([^"]+)"[^>]*><summary[^>]*>[^<]+<\/summary><code>([^<]+)<\/code><\/details>/g)]
  if (!codes.length) errors.push(`${path}: missing readable crosshair code in initial HTML`)
  for (const [, entryId, code] of codes) {
    const id = key === 'visibility' ? entryId.replace(/^contrast-/, '') : entryId
    if (id === 'tool-custom' && ['dot', 'pink'].includes(key)) {
      const { variants, initial, colors, outline } = trials[key]
      if (code !== trialCode(key, variants[initial], colors[key === 'pink' ? 1 : 0], outline)) errors.push(`${path}: initial trial code mismatch`)
    } else if (!crosshairCollections[key].crosshairIds.includes(id) || getCatalogCrosshair(id)?.code !== code) {
      errors.push(`${path}: invalid code or profile outside the collection: ${id}`)
    }
  }
  const gallery = html.match(/data-gallery-preview=""[^>]*>([\s\S]*?)<\/section>/)?.[1]
  if (!gallery) return
  const cards = [...gallery.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)]
  const expected = collectionDisplayIds(key).slice(0, 6)
  if (cards.length !== expected.length || codes.length !== expected.length) errors.push(`${path}: incorrect static preview count`)
  for (const [index, id] of expected.entries()) {
    const card = cards[index]?.[1] || ''
    const href = routePath(locale, { type: 'crosshair', crosshairId: id })
    if (!card.includes(`href="${href}"`) || !card.includes('<rect ') || !card.includes(`data-entry-code="${id}"`)) {
      errors.push(`${path}: preview ${index + 1} does not match the live gallery item ${id}`)
    }
  }
}

for (const [locale, config] of Object.entries(localeRoutes)) {
  const cases = [
    { type: 'home' },
    { type: 'agents' },
    { type: 'catalog' },
    { type: 'players' },
    { type: 'finder' },
    { type: 'guide' },
    ...SEO_COLLECTION_KEYS.map((collectionKey) => ({ type: 'collection', collectionKey })),
    ...SEO_ARTICLE_KEYS.map((articleKey) => ({ type: 'article', articleKey })),
    ...SEO_TOOL_KEYS.map((toolKey) => ({ type: 'tool', toolKey })),
    ...TRUST_PAGE_KEYS.map((pageKey) => ({ type: 'trust', pageKey })),
  ]
  for (const route of cases) {
    const path = routePath(locale, route)
    const parsed = parseSeoRoute(path)
    if (parsed.locale !== locale || parsed.type !== route.type || parsed.collectionKey !== route.collectionKey || parsed.articleKey !== route.articleKey || parsed.pageKey !== route.pageKey) errors.push(`${path}: route parser mismatch`)
    const filePath = resolve(projectRoot, 'dist', path.slice(1), 'index.html')
    try {
      await access(filePath)
      const html = await readFile(filePath, 'utf8')
      if (route.type === 'tool' || route.type === 'finder') {
        const help = html.match(/<p class="static-tool-help">([\s\S]*?)<\/p>/)?.[1]
        if (!help?.includes('JavaScript') || !help.includes('href="' + routePath(locale, { type: 'catalog' }) + '"')) {
          errors.push(path + ': missing no-script help and working link to the library')
        }
      }
      const metadata = routeMetadata(locale, route)
      const indexed = isIndexableRoute(route, locale)
      const expected = [
        `<html lang="${config.htmlLang}">`,
        `<title>${escapeHtml(metadata.title)}</title>`,
        `content="${metadata.description}"`,
        `rel="canonical" href="${metadata.canonical}"`,
        'rel="icon" href="https://aimcodes.com/favicon.ico"',
        'rel="icon" href="https://aimcodes.com/favicon-48x48.png"',
        'rel="icon" href="https://aimcodes.com/favicon-v2.png"',
        'rel="icon" href="https://aimcodes.com/favicon-192x192.png"',
        'rel="manifest" href="/site.webmanifest"',
        `<meta name="robots" content="${indexed ? 'index,follow,max-image-preview:large' : 'noindex,follow'}"`,
      ]
      for (const value of expected) if (!html.includes(value)) errors.push(`${path}: missing ${value}`)
      const head = html.slice(0, html.indexOf('</head>'))
      const heroPreloads = [...head.matchAll(/<link\b[^>]*\brel="preload"[^>]*>/gi)]
        .map(([tag]) => tag).filter((tag) => /\bas="image"/.test(tag))
      const hasHero = ['collection', 'home', 'catalog'].includes(route.type)
      if (hasHero) {
        const hero = route.collectionKey === 'funny' ? '/images/home/funny-crosshair-lab-v1.webp' : '/images/hero/aimcodes-training-range-v2.webp'
        if (heroPreloads.length !== 1 || !heroPreloads[0].includes(`href="${hero}"`) || !heroPreloads[0].includes('fetchpriority="high"')) {
          errors.push(`${path}: expected one high-priority preload for ${hero}`)
        }
      } else if (route.type === 'agents' || (route.type === 'article' && agentDirectory.some(agent => agent.id === route.articleKey))) {
        const art = route.type === 'agents' ? spotlightAgents[0].image : html.match(/<img class="seo-static-hero-image" src="([^"]+)"/)?.[1]
        if (!art || heroPreloads.length !== 1 || !heroPreloads[0].includes(`href="${art}"`) || !heroPreloads[0].includes('fetchpriority="high"')) {
          errors.push(`${path}: missing or mismatched agent art preload`)
        }
      } else if (route.toolKey === 'decoder') {
        if (heroPreloads.length !== 1 || !/href="\/assets\/ascent-[^"]+\.jpg"/.test(heroPreloads[0])) errors.push(`${path}: missing decoder map preload`)
      } else if (heroPreloads.length) errors.push(`${path}: unexpected image preload`)
      if (head.includes('aimcodes-show-static-fallback') || /\.seo-static-shell\s*\{[^}]*visibility\s*:\s*hidden/.test(head)) {
        errors.push(`${path}: generated content must be visible immediately`)
      }
      if (route.type === 'article' && !agentDirectory.some(agent => agent.id === route.articleKey)) {
        if (!html.includes('data-article-entry') || !html.includes('class="seo-article-summary"') || html.includes('<main class="seo-static-shell">')) {
          errors.push(`${path}: missing immediately visible guide and quick answer`)
        }
      } else if (route.type === 'collection') {
        if (!html.includes('data-collection-entry') || html.includes('<main class="seo-static-shell">')) errors.push(`${path}: missing immediately visible collection entry`)
        checkCollectionCodes(html, locale, route.collectionKey, path)
      } else if (route.type === 'home' || route.type === 'crosshair') {
        if (!html.includes('data-preview-entry') || !html.includes('class="preview-frame"') ||
            !html.includes('class="footprint"') || !html.includes('class="crosshair-canvas"')) errors.push(`${path}: missing immediately visible profile preview`)
      } else {
        if (!/<main class="seo-static-shell">[\s\S]*?<h1>[^<]+<\/h1>/.test(html)) errors.push(`${path}: missing readable static page heading`)
      }
      if (route.type === 'article' && agentDirectory.some(agent => agent.id === route.articleKey)) {
        if (html.includes('<noscript><img class="seo-static-hero-image"')) errors.push(`${path}: agent art must also display before the route script loads`)
        if (!html.includes('<video loading="lazy"') || /<video (?!loading="lazy")/.test(html)) errors.push(`${path}: agent fallback video loading policy missing`)
      }
      if (indexed && !html.includes('hreflang="x-default"')) errors.push(`${path}: missing hreflang="x-default"`)
      if (!indexed && html.includes('hreflang="x-default"')) errors.push(`${path}: noindex page must not declare x-default`)
    } catch (error) {
      errors.push(`${path}: ${error.message}`)
    }
  }
}

if (normalizeLocale('zh-Hans') !== 'zh-CN') errors.push('zh-Hans alias did not resolve to zh-CN')
if (normalizeLocale('ja-JP') !== 'ja') errors.push('ja-JP alias did not resolve to ja')

for (const host of ['aimcodes.com', 'www.aimcodes.com', 'preview.workers.dev']) {
  for (const path of ['/en/reaction-test/', '/en/reaction-test']) {
    const search = '?utm_source=archive&qa=1'
    const response = await worker.fetch(new Request(`https://${host}${path}${search}`), {})
    const origin = host === 'www.aimcodes.com' ? 'aimcodes.com' : host
    const expected = `https://${origin}${routePath('en', { type: 'finder' })}${search}`
    if (response.status !== 301 || response.headers.get('location') !== expected) errors.push(`${host}${path}: legacy test redirect does not preserve the query or canonical host`)
    if (host === 'preview.workers.dev' && !response.headers.get('X-Robots-Tag')?.includes('noindex')) errors.push('indexable preview redirect')
  }
}

for (const [source, target] of [
  ['http://aimcodes.com/ads.txt', '/ads.txt'],
  ['http://www.aimcodes.com/ads.txt', '/ads.txt'],
  ['https://www.aimcodes.com/ads.txt', '/ads.txt'],
  ['http://aimcodes.com/', '/'],
  ['http://aimcodes.com/en/', '/en/'],
  ['http://www.aimcodes.com/ja/cute-crosshairs/?qa=1', '/ja/cute-crosshairs/?qa=1'],
  ['http://www.aimcodes.com/en/reaction-test/?qa=1', '/en/reaction-time-test/?qa=1'],
  ['http://aimcodes.com/ja/meme-crosshairs/', '/ja/funny-crosshairs/'],
  ['http://www.aimcodes.com/es/recover-aim-pack/?t=example', '/es/crosshairs/'],
  ['https://www.aimcodes.com/zh-cn/my-aim-pack/?t=example', '/zh-cn/crosshairs/'],
]) {
  for (const method of ['GET', 'HEAD']) {
    const response = await worker.fetch(new Request(source, { method }), {})
    if (response.status !== 301 || response.headers.get('location') !== `https://aimcodes.com${target}`) {
      errors.push(`${method} ${source}: expected a single permanent redirect to the HTTPS destination`)
    }
  }
}
const api = await worker.fetch(new Request('http://aimcodes.com/api/unknown'), {})
if (api.status !== 410 || api.headers.has('location')) errors.push('retired API must not redirect')

const netlifyConfig = await readFile(resolve(projectRoot, 'netlify.toml'), 'utf8')
const expectedLanguageRedirects = [
  `[[redirects]]
  from = "/"
  to = "/zh-cn/"
  status = 302
  force = true
  conditions = { Language = ["zh", "zh-cn", "zh-hans"] }`,
  `[[redirects]]
  from = "/"
  to = "/es/"
  status = 302
  force = true
  conditions = { Language = ["es"] }`,
  `[[redirects]]
  from = "/"
  to = "/pt-br/"
  status = 302
  force = true
  conditions = { Language = ["pt", "pt-br"] }`,
  `[[redirects]]
  from = "/"
  to = "/ja/"
  status = 302
  force = true
  conditions = { Language = ["ja", "ja-jp"] }`,
  `[[redirects]]
  from = "/"
  to = "/en/"
  status = 302
  force = true`,
]

for (const redirect of expectedLanguageRedirects) {
  if (!netlifyConfig.includes(redirect)) errors.push(`netlify.toml: missing device-language redirect to ${redirect.match(/to = "([^"]+)"/)?.[1]}`)
}

const expectedRetiredRedirects = [
  ['/:locale/meme-crosshairs/', '/:locale/funny-crosshairs/'],
  ['/:locale/pro-players/', '/:locale/crosshairs/'],
  ['/:locale/pro-player-crosshairs/', '/:locale/crosshairs/'],
]
for (const [from, to] of expectedRetiredRedirects) {
  const redirect = `[[redirects]]\n  from = "${from}"\n  to = "${to}"\n  status = 301\n  force = true`
  if (!netlifyConfig.includes(redirect)) errors.push(`netlify.toml: missing retired-route redirect ${from} -> ${to}`)
}

const redirectPositions = expectedLanguageRedirects.map((redirect) => netlifyConfig.indexOf(redirect))
if (redirectPositions.some((position) => position < 0) || redirectPositions.some((position, index) => index > 0 && position <= redirectPositions[index - 1])) {
  errors.push('netlify.toml: device-language redirects must run before the English fallback')
}

const robots = await readFile(resolve(projectRoot, 'dist/robots.txt'), 'utf8')
const faviconIco = await stat(resolve(projectRoot, 'dist/favicon.ico'))
const favicon48 = await stat(resolve(projectRoot, 'dist/favicon-48x48.png'))
const favicon96 = await stat(resolve(projectRoot, 'dist/favicon-v2.png'))
const favicon192 = await stat(resolve(projectRoot, 'dist/favicon-192x192.png'))
const manifest = await readFile(resolve(projectRoot, 'dist/site.webmanifest'), 'utf8')
if (!robots.includes('https://aimcodes.com/sitemap.xml')) errors.push('robots.txt: sitemap URL missing')
if (!robots.includes('https://aimcodes.com/sitemap-crosshairs.xml')) errors.push('robots.txt: crosshair sitemap URL missing')
if (!robots.includes('https://aimcodes.com/sitemap-images.xml')) errors.push('robots.txt: image sitemap URL missing')
if (!robots.includes('User-agent: OAI-SearchBot')) errors.push('robots.txt: explicit OAI-SearchBot rule missing')
if (faviconIco.size < 1000) errors.push('favicon.ico: file is unexpectedly small')
if (favicon48.size < 500) errors.push('favicon-48x48.png: file is unexpectedly small')
if (favicon96.size < 1000) errors.push('favicon-v2.png: file is unexpectedly small')
if (favicon192.size < 1000) errors.push('favicon-192x192.png: file is unexpectedly small')
if (!manifest.includes('"name": "AimCodes"') || !manifest.includes('/favicon-192x192.png')) errors.push('site.webmanifest: AimCodes icon metadata missing')

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log(`Validated localized routes for all ${Object.keys(localeRoutes).length} languages, including Netlify device-language redirects and the English fallback.`)
