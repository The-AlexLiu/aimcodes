import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'
import { profileImages } from './profile-image-paths.mjs'
import { catalogCrosshairs, crosshairCollections, getCatalogCrosshair, indexableCrosshairIds } from '../src/data/catalogManifest.js'
import { collectionDisplayIds } from '../src/data/catalogDisplay.js'
import { localeRoutes } from '../src/i18n/localeRoutes.js'
import { collectionChoices, groupedCollections } from '../src/seo/collectionChoices.js'
import { profileFit, fitLabels } from '../src/seo/profileFit.js'
import { routePath } from '../src/seo/routes.js'
import { trialCopy } from '../src/seo/trialCopy.js'
import { parseCrosshairCode, updateCrosshairColor } from '../src/utils/crosshairCode.js'
import { crosshairRects } from '../src/utils/crosshairRects.js'
import { comparisonParams, previewFootprint, readComparison } from '../src/utils/previewFootprint.js'
import { profileAlternatives, relatedProfiles } from '../src/utils/profileAlternatives.js'
import { profileGeneratorSettings, codeFromGenerator } from '../src/utils/profileGenerator.js'
import { profileGeometry } from '../src/utils/profileGeometry.js'
import { trialCode, trials, trialPreview } from '../src/utils/profileTrial.js'
import { mapSamples } from '../src/utils/mapContrast.js'

const locales = Object.keys(localeRoutes)
const designs = catalogCrosshairs.filter(item => item.designFamily)
const published = indexableCrosshairIds.map(getCatalogCrosshair)
const displayed = key => collectionDisplayIds(key).map(getCatalogCrosshair)
const parse = code => parseCrosshairCode(code, { requireProfileStructure: true })
const page = (locale, route) => readFile(new URL('../dist' + routePath(locale, route) + 'index.html', import.meta.url), 'utf8')

test('collections serve different tasks without dropping the original dot choices', () => {
  const dots = displayed('dot')
  assert.equal(dots.length, 64)
  const grouped = collectionChoices('en', 'dot', dots)
  assert.deepEqual(grouped.groups[0].items.map(i => i.id), ['demon1', 'needle-cyan'])
  for (const [i, group] of grouped.groups.entries()) {
    for (const item of group.items) {
      const { dot, inner, outer } = parse(item.code).settings
      assert.ok(dot.enabled)
      assert.equal(inner.enabled, i === 1)
      assert.equal(outer.enabled, i === 2)
    }
  }
  const taps = displayed('oneTap')
  for (const item of taps) {
    const { movementError, firingError } = parse(item.code).settings
    assert.ok(!movementError.enabled && !firingError.enabled)
  }
  for (const id of ['demon1', 'aspas-dot', 'forsaken', 'pin-white']) assert.ok(crosshairCollections.oneTap.crosshairIds.includes(id))
  for (const [first, second] of [['oneTap', 'dot'], ['sheriff', 'centerDot']]) {
    const a = collectionDisplayIds(first)
    const b = collectionDisplayIds(second)
    const overlap = a.filter(id => b.includes(id))
    assert.ok(overlap.length / new Set([...a, ...b]).size < 0.2)
    for (const id of crosshairCollections.dot.crosshairIds.filter(id => /^(tap-dot|pinpoint)-/.test(id))) {
      assert.ok(!a.includes(id), 'The full series should remain on the dot page')
    }
  }
  assert.equal(displayed('funny').length, 100)
})

test('every visible choice has one localized group and a reachable public page', async () => {
  for (const key of groupedCollections) {
    const items = displayed(key)
    const hints = new Set()
    for (const locale of locales) {
      const { groups, hint, other } = collectionChoices(locale, key, items)
      assert.equal(other.length, 0)
      assert.equal(groups.length, key === 'funny' ? 6 : 3)
      const html = await page(locale, { type: 'collection', collectionKey: key })
      assert.ok(html.includes(hint), locale + '/' + key)
      const ids = groups.flatMap(group => {
        assert.ok(group.label && group.items.length && html.includes(group.label))
        const links = html.split('<h2>' + group.label + '</h2>')[1]?.split('</ul>')[0]
        for (const item of group.items) {
          const url = routePath(locale, { type: 'crosshair', crosshairId: item.id })
          assert.ok(links?.includes('href="' + url + '"'), key + ' / ' + group.label + ' / ' + item.id)
        }
        return group.items.map(item => item.id)
      })
      if (key === 'funny') assert.equal(html.match(/id="collection"/g)?.length, 1)
      assert.deepEqual(ids.sort(), collectionDisplayIds(key).sort())
      if (['oneTap', 'sheriff'].includes(key)) assert.ok(html.includes(routePath(locale, { type: 'collection', collectionKey: 'dot' })))
      hints.add(hint)
    }
    assert.equal(hints.size, locales.length)
  }
})

test('all trial codes reflect the selected dimensions, color and outline', async () => {
  for (const [mode, { variants, colors }] of Object.entries(trials)) {
    const results = new Set()
    for (const variant of variants) for (const color of colors) for (const outline of mode === 'pink' ? [false] : [false, true]) {
      const code = trialCode(mode, variant, color, outline)
      const result = parse(code)
      results.add(code)
      assert.equal(result.color.toUpperCase(), color)
      const { inner, outer, dot } = result.settings
      assert.equal(result.settings.outline.enabled, outline)
      if (mode === 'dot' || variant === 'dot') {
        assert.ok(dot.enabled && !inner.enabled && !outer.enabled)
        assert.equal(dot.size, mode === 'dot' ? Number(variant) : 2)
      } else if (mode === 'stretched') {
        assert.ok(!dot.enabled && !outer.enabled && inner.enabled)
        assert.deepEqual([inner.horizontalLength, inner.verticalLength], variant.split(' × ').map(Number))
        assert.equal(inner.thickness, inner.verticalLength ? 1 : 2)
        assert.equal(inner.offset, inner.verticalLength ? 1 : 0)
      } else if (variant === 'heart') {
        assert.deepEqual(result.settings, parse(getCatalogCrosshair('heart-pink').code).settings)
      } else assert.ok(inner.enabled && !outer.enabled && !dot.enabled)
    }
    assert.equal(results.size, 12)
    const route = mode === 'stretched' ? { type: 'article', articleKey: mode } : { type: 'collection', collectionKey: mode }
    for (const locale of locales) {
      const html = await page(locale, route)
      const trial = html.split('data-trial="' + mode + '"')[1]?.split('</section>')[0]
      assert.ok(trial?.includes(trialCopy[locale][mode][0]))
      assert.ok(trial.includes('/assets/ascent-') && !trial.includes('/src/'))
      const variant = variants[trials[mode].initial]
      const color = colors[mode === 'pink' ? 1 : 0]
      const start = trialPreview(mode, variant, color, trials[mode].outline)
      assert.equal(trial.match(/<code>([^<]+)<\/code>/)?.[1], start.code)
      assert.ok(html.includes('href="#trial"'))
      for (const { x, y } of [mapSamples.ascent[0], mapSamples.ascent[2]]) {
        assert.ok(trial.includes(`margin-left:-${x}px;margin-top:-${y}px`))
      }
      if (mode !== 'pink') {
        for (const outlined of [false, true]) assert.ok(trial.includes(trialPreview(mode, variant, color, outlined).dimensions))
      }
      const windows = [...trial.matchAll(/<svg [^>]+>(.*?)<\/svg>/g)]
      assert.equal(windows.length, 3)
      for (const [, drawing] of windows) {
        const fills = [...drawing.matchAll(/<rect [^>]*fill="([^"]+)"/g)].map(match => match[1])
        assert.deepEqual(fills, crosshairRects(start, 1).map(r => r.fill))
      }
    }
  }
})

test('each set keeps all arm pixels, then paints the next set and the center dot', () => {
  const profiles = [...catalogCrosshairs, ...trials.stretched.variants.map(variant => ({
    id: variant, code: trialCode('stretched', variant, '#FFFFFF', true),
  }))]
  for (const { id, code, color } of profiles) {
    const parsed = parseCrosshairCode(code, { fallbackColor: color })
    const { outline } = parsed.settings
    if (!outline.enabled) continue
    for (const scale of [1, 4]) {
      const layers = ['outer', 'inner', 'dot'].map(key => {
        const shape = { [key]: parsed.settings[key] }
        const plain = crosshairRects({ ...parsed, settings: { ...shape, outline: { enabled: false } } }, scale)
        const edged = crosshairRects({ ...parsed, settings: { ...shape, outline } }, scale)
        for (const rect of plain) {
          for (let y = rect.y; y < rect.y + rect.height; y++) {
            for (let x = rect.x; x < rect.x + rect.width; x++) {
              const top = edged.findLast(r => x >= r.x && x < r.x + r.width && y >= r.y && y < r.y + r.height)
              assert.equal(top?.fill, parsed.color, `${id} ${scale}× ${key} at ${x},${y}`)
            }
          }
        }
        return edged
      })
      assert.deepEqual(crosshairRects(parsed, scale), layers.flat(), `${id}: layer order`)
    }
  }
})

test('both public image formats preserve the cyan center of the joined cross', async () => {
  for (const path of profileImages('compact-cross-bolt')) {
    const image = sharp(await readFile(new URL('../dist/' + path, import.meta.url)))
    const { width, height } = await image.metadata()
    // An interleaved outline used to cut a dark seam immediately left of center.
    const [red, green, blue] = await image.extract({ left: width / 2 - 1, top: height / 2, width: 1, height: 1 }).raw().toBuffer()
    assert.ok(red < 90 && green > 180 && blue > 180, `${path}: the center should be cyan`)
  }
})

test('1× measurements include every visible rectangle and count intersections once', () => {
  for (const item of catalogCrosshairs) {
    const { center, width, height, ink } = profileGeometry(item)
    assert.equal(center, previewFootprint(item).touched)
    const rects = crosshairRects(parseCrosshairCode(item.code, { fallbackColor: item.color }), 1).filter(r => r.opacity > 0)
    const xs = rects.flatMap(r => [r.x, r.x + r.width])
    const ys = rects.flatMap(r => [r.y, r.y + r.height])
    assert.equal(width, Math.max(...xs) - Math.min(...xs))
    assert.equal(height, Math.max(...ys) - Math.min(...ys))
    let count = 0
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      for (let x = Math.min(...xs); x < Math.max(...xs); x++) {
        if (rects.some(r => x >= r.x && x < r.x + r.width && y >= r.y && y < r.y + r.height)) count++
      }
    }
    assert.equal(ink, count)
  }
})

test('all original designs round-trip exactly and map alternatives match their labels', () => {
  assert.equal(profileGeneratorSettings('#profile=tenz'), null)
  assert.equal(profileGeneratorSettings('#profile=missing'), null)
  assert.equal(profileGeneratorSettings('#code=0%3BP'), null)
  const lists = new Set()
  for (const item of designs) {
    const hash = '#profile=' + item.id
    assert.equal(codeFromGenerator(profileGeneratorSettings(hash)), item.code, item.id)
    assert.equal(codeFromGenerator(profileGeneratorSettings(hash + '&color=unknown')), item.code)
    const recolored = codeFromGenerator(profileGeneratorSettings(hash + '&color=pink'))
    assert.equal(recolored, updateCrosshairColor(item.code, { preset: '6' }))
    const { options, relatedIds } = profileAlternatives(item)
    assert.equal(options.length, 3)
    assert.equal(new Set(options.map(o => o.id)).size, 3)
    assert.deepEqual(relatedProfiles(item, published).map(i => i.id), relatedIds)
    for (const id of relatedIds) {
      assert.notEqual(id, item.id)
      assert.equal(getCatalogCrosshair(id).designFamily, item.designFamily)
      assert.ok(indexableCrosshairIds.includes(id))
    }
    if (indexableCrosshairIds.includes(item.id)) lists.add(relatedIds.join('/'))
    for (const { id, field, before, after } of options) {
      const match = getCatalogCrosshair(id)
      assert.notEqual(before, after)
      assert.equal(before, profileGeometry(item)[field])
      assert.equal(after, profileGeometry(match)[field])
      const params = comparisonParams([item, match], 6, 'haven', 'pink')
      const comparison = readComparison(catalogCrosshairs, '#' + params)
      assert.equal(comparison.left.code, recolored)
      assert.equal(comparison.right.code, match.code)
      assert.equal(comparison.background, 'haven')
    }
    for (const locale of locales) {
      const { bestFor, tradeoff } = profileFit(locale, item)
      assert.ok(bestFor && tradeoff && !bestFor.includes('undefined'), item.id)
      for (const { field } of options) assert.ok(fitLabels[locale][field].every(Boolean))
    }
  }
  assert.ok(lists.size > 200, 'Avoid reverting to a generic six-item category list')
})

test('initial HTML includes the original setup, a profile-specific editor and three comparisons', async () => {
  for (const locale of locales) {
    for (const item of published.filter(i => i.designFamily)) {
      const html = await page(locale, { type: 'crosshair', crosshairId: item.id })
      assert.ok(html.includes(item.code))
      assert.ok(html.includes('generator/#profile=' + item.id + '"'))
      const panel = html.split('class="profile-options"')[1]?.split('</div>')[0]
      assert.ok(panel)
      for (const { id } of profileAlternatives(item).options) {
        assert.ok(panel.includes('comparison/#a=' + item.id + '&amp;b=' + id + '"'))
      }
      const { bestFor } = profileFit(locale, item)
      assert.ok(html.includes('<p>' + bestFor + '</p>'))
      assert.ok(html.includes('"description":"' + bestFor + '"'))
    }
  }
})
