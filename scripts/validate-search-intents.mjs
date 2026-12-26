import assert from 'node:assert/strict'
import { crosshairCollections, getCatalogCrosshair, indexableCrosshairIds } from '../src/data/catalogManifest.js'
import { parseCrosshairCode, updateCrosshairColor } from '../src/utils/crosshairCode.js'
import { trials, trialPreview, trialStarters } from '../src/utils/profileTrial.js'
import { localeRoutes } from '../src/i18n/localeRoutes.js'
import { articleCopy } from '../src/seo/articles.js'
import { collectionCopy } from '../src/seo/collectionContent.js'
import { articleResourceLabel } from '../src/seo/resourceLabels.js'
import { searchIntentArticleKeys } from '../src/seo/searchIntentGuides.js'
import { routeContentUpdatedAt } from '../src/seo/metadata.js'
import {
  DISCOVERABLE_COLLECTION_KEYS,
  isIndexableRoute,
  RETIRED_COLLECTION_REDIRECTS,
  SEO_LOCALE_TIERS,
} from '../src/seo/routes.js'

assert.deepEqual(SEO_LOCALE_TIERS, {
  en: 'growth',
  ja: 'growth',
  es: 'maintenance',
  'pt-BR': 'maintenance',
  'zh-CN': 'product-only',
})
assert.ok(!DISCOVERABLE_COLLECTION_KEYS.includes('pro'))
assert.ok(!DISCOVERABLE_COLLECTION_KEYS.includes('meme'))
assert.equal(RETIRED_COLLECTION_REDIRECTS.meme, 'funny')
assert.ok(crosshairCollections.meme.crosshairIds.every((id) => crosshairCollections.funny.crosshairIds.includes(id)), 'Meme redirect must not orphan unique crosshairs')
for (const locale of Object.keys(localeRoutes)) {
  assert.equal(isIndexableRoute({ type: 'players' }, locale), false)
  assert.equal(isIndexableRoute({ type: 'collection', collectionKey: 'pro' }, locale), false)
  assert.equal(isIndexableRoute({ type: 'collection', collectionKey: 'meme' }, locale), false)
}
assert.equal(isIndexableRoute({ type: 'home' }, 'zh-CN'), true)
assert.equal(isIndexableRoute({ type: 'catalog' }, 'zh-CN'), true)
assert.equal(isIndexableRoute({ type: 'finder' }, 'zh-CN'), true)
assert.equal(isIndexableRoute({ type: 'collection', collectionKey: 'funny' }, 'zh-CN'), false)
assert.equal(isIndexableRoute({ type: 'article', articleKey: 'colors' }, 'zh-CN'), false)
assert.equal(isIndexableRoute({ type: 'tool', toolKey: 'preview' }, 'zh-CN'), false)
assert.equal(isIndexableRoute({ type: 'crosshair', crosshairId: 'tenz' }, 'zh-CN'), false)

// Check the product promise against the actual parser, independently of family names.
for (const key of ['static', 'horizontal']) {
  const ids = crosshairCollections[key].crosshairIds
  assert.equal(ids.length, key === 'static' ? 16 : 17, `${key} count must match localized copy`)
  for (const id of ids) {
    assert.ok(indexableCrosshairIds.includes(id), `${key}: unindexed recommendation ${id}`)
    const { settings, approximate } = parseCrosshairCode(getCatalogCrosshair(id).code)
    assert.equal(approximate, false)
    if (key === 'static') {
      assert.equal(settings.movementError.enabled, false, `${id}: movement error on`)
      assert.equal(settings.firingError.enabled, false, `${id}: firing error on`)
    } else {
      assert.ok(settings.inner.enabled && settings.inner.opacity > 0)
      assert.ok(settings.inner.horizontalLength > settings.inner.verticalLength, `${id}: not wider than tall`)
      assert.ok(settings.inner.verticalLength > 0, `${id}: promised vertical reference absent`)
    }
  }
}

const titles = new Set()
const descriptions = new Set()
for (const locale of Object.keys(localeRoutes)) {
  for (const key of searchIntentArticleKeys) {
    const page = articleCopy(locale, key)
    assert.equal(articleResourceLabel(locale, key), page.title, `${locale}: navigation fallback`)
    assert.equal(page.sections.length, 4)
    assert.equal(new Set(page.sections.map(s => s.paragraphs.join(' '))).size, 4)
    assert.equal(page.recommendedCrosshairIds.length, 4)
    for (const id of page.recommendedCrosshairIds) assert.ok(indexableCrosshairIds.includes(id))
    const hasWidePresets = key === 'stretched'
    const hasYellowComparison = locale === 'en' && key === 'yellowEnemies'
    assert.equal(routeContentUpdatedAt(locale, { type: 'article', articleKey: key }), hasYellowComparison || hasWidePresets ? '2026-12-26' : '2026-09-04')
    if (hasYellowComparison) {
      const { crosshairId, variants } = page.colorComparison
      const { code } = getCatalogCrosshair(crosshairId)
      const { settings } = parseCrosshairCode(code)
      assert.deepEqual(settings.outline, { enabled: true, opacity: 1, thickness: 1 })
      assert.deepEqual(variants.map(({ key }) => key), ['cyan', 'pink', 'white'])
      for (const variant of variants) {
        const recolored = parseCrosshairCode(updateCrosshairColor(code, { preset: variant.preset }))
        assert.equal(recolored.color, variant.hex)
        assert.deepEqual(recolored.settings, settings)
      }
    }
    if (hasWidePresets) {
      assert.deepEqual(page.featuredCodes.ids, ['wide-axis-apex', 'wide-axis-bolt'])
      assert.equal(page.quickLinks[0].fragment, 'trial')
      assert.deepEqual(page.quickLinks[1].route, { type: 'collection', collectionKey: 'dot' })
      const { rows } = page.sections.find(section => section.table).table
      assert.deepEqual(rows.slice(1).map(([variant]) => variant), trials.stretched.variants)
      for (const [index, [setting, ...dimensions]] of rows.entries()) {
        const mode = index === 0 ? 'dot' : 'stretched'
        const variant = index === 0 ? '2' : setting
        if (index === 0) assert.match(setting, /2$/)
        for (const color of trials[mode].colors) {
          const measured = [false, true].map(outline => {
            const { width, height } = trialPreview(mode, variant, color, outline)
            return `${width} × ${height}`
          })
          assert.deepEqual(dimensions, measured, `${locale}: ${setting} must match the 1× preview`)
        }
      }
      const placedIds = {
        dot: collectionCopy(locale, 'dot').quickPickGroups[0].picks.map(pick => pick.id),
        stretched: page.featuredCodes.ids,
      }
      for (const [mode, starters] of Object.entries(trialStarters)) {
        assert.deepEqual(starters.map(row => row.id), placedIds[mode])
        for (const { id, variant, color, outline } of starters) {
          assert.equal(trialPreview(mode, variant, color, outline).code, getCatalogCrosshair(id).code)
        }
      }
      for (const id of page.featuredCodes.ids) {
        assert.ok(page.recommendedCrosshairIds.includes(id))
        assert.ok(crosshairCollections.horizontal.crosshairIds.includes(id))
        const { settings, color } = parseCrosshairCode(getCatalogCrosshair(id).code)
        const { horizontalLength, verticalLength, thickness, offset } = settings.inner
        assert.deepEqual([horizontalLength, verticalLength, thickness, offset], [5, 1, 1, 1])
        assert.equal(color, id === 'wide-axis-apex' ? '#00ffff' : '#ffffff')
        assert.equal(settings.outline.enabled, id === 'wide-axis-bolt')
      }
    } else {
      assert.equal(page.featuredCodes, undefined)
    }
    assert.ok(!titles.has(page.metaTitle), `${locale}: duplicate title`)
    assert.ok(!descriptions.has(page.metaDescription), `${locale}: duplicate description`)
    titles.add(page.metaTitle)
    descriptions.add(page.metaDescription)
  }
  for (const key of ['static', 'horizontal']) {
    const page = collectionCopy(locale, key)
    assert.equal(page.introCollectionKeys.length, 4, 'Keep mobile collection navigation focused')
    assert.ok(page.introCollectionKeys.includes(key))
    assert.ok(page.relatedArticleKeys.length >= 2)
    assert.equal(routeContentUpdatedAt(locale, { type: 'collection', collectionKey: key }), key === 'horizontal' ? '2026-12-26' : '2026-09-04')
    assert.ok(!titles.has(page.metaTitle))
    assert.ok(!descriptions.has(page.metaDescription), `${locale}: duplicate collection description`)
    titles.add(page.metaTitle)
    descriptions.add(page.metaDescription)
  }
  for (const [parent, child] of [['colors', 'yellowEnemies'], ['gapOffset', 'offCenter'], ['innerVsOuter', 'stretched'], ['notWorking', 'invisible']]) {
    assert.ok(articleCopy(locale, parent).relatedArticleKeys.includes(child), `${locale}: missing ${parent} -> ${child}`)
  }
  assert.ok(articleCopy(locale, 'staticVsDynamic').relatedCollectionKeys.includes('static'))
  assert.ok(collectionCopy(locale, 'plus').relatedCollectionKeys.includes('horizontal'))
}
console.log('Search intent validation passed: locale tiers, retired intent redirects, 30 localized pages, 33 exact code selections, five-language labels and contextual inbound links.')
