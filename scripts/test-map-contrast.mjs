import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import sharp from 'sharp'
import { catalogCrosshairs, getCatalogCrosshair } from '../src/data/catalogManifest.js'
import { crosshairColorPresets } from '../src/data/crosshairColors.js'
import { localeRoutes } from '../src/i18n/localeRoutes.js'
import { guideArticleCopy } from '../src/seo/articles.js'
import { contrastCopy } from '../src/seo/mapContrastCopy.js'
import { routePath } from '../src/seo/routes.js'
import { updateCrosshairColor, parseCrosshairCode } from '../src/utils/crosshairCode.js'
import { contrastRatio, formatRatio, mapSamples, measureMap } from '../src/utils/mapContrast.js'

test('map colors match the 10×10 source regions under the 1× reticle', async () => {
  for (const [name, points] of Object.entries(mapSamples)) {
    const map = sharp('src/assets/maps/' + name + '.jpg')
    const { width, height } = await map.metadata()
    assert.deepEqual([width, height], [914, 514])
    assert.equal(points.length, 3)
    for (const { x, y, color } of points) {
      assert.ok(x >= 111 && x <= width - 111 && y >= 51 && y <= height - 51, 'preview would show an empty edge')
      const buffer = await map.clone().extract({ left: x - 5, top: y - 5, width: 10, height: 10 })
        .toColourspace('srgb').removeAlpha().raw().toBuffer()
      assert.equal(buffer.length, 300)
      const totals = [0, 0, 0]
      buffer.forEach((value, i) => { totals[i % 3] += value })
      const actual = '#' + totals.map(sum => Math.round(sum / 100).toString(16).padStart(2, '0')).join('')
      assert.equal(actual, color, 're-sample ' + name + ' if the image changes')
    }
  }
})

test('solid color contrast is symmetric and identifies the least distinct patch', () => {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21)
  assert.equal(contrastRatio('#abcd00', '#ABCD00'), 1)
  assert.ok(Math.abs(contrastRatio('#ff0000', '#ffffff') - 3.99848) < 0.00001)
  assert.equal(measureMap('ascent', '#ffffff').lowest, 0)
  assert.equal(measureMap('ascent', '#000000').lowest, 2)
  for (const [map, points] of Object.entries(mapSamples)) {
    for (const { hex } of crosshairColorPresets) {
      const { lowest, ratios } = measureMap(map, hex)
      assert.deepEqual(ratios, points.map(point => contrastRatio(point.color, hex)))
      assert.equal(Math.min(...ratios), ratios[lowest])
    }
  }
})

const initialHtml = (locale, route) => readFile('dist' + routePath(locale, route) + 'index.html', 'utf8')

for (const locale of Object.keys(localeRoutes)) {
  test(locale + ': color charts, selectable profile codes and links work without JavaScript', async () => {
    const copy = contrastCopy[locale]
    for (const map of Object.keys(mapSamples)) assert.equal(copy.samples[map].length, 3)
    for (const route of [{ type: 'home' }, { type: 'collection', collectionKey: 'visibility' }]) {
      const html = await initialHtml(locale, route)
      const chart = html.match(/<section class="map-check"[^>]*>[\s\S]*?<\/section>/)?.[0]
      assert.ok(chart?.includes('aria-label="' + copy.title + '"'))
      if (route.type === 'home') assert.ok(chart.includes('<h2>' + copy.title + '</h2>'))
      assert.equal(chart.match(/class="trial-window"/g)?.length, 3)
      const code = chart.match(/<code>([^<]+)<\/code>/)?.[1]
      if (route.type === 'collection') assert.equal(code, getCatalogCrosshair('tenz').code)
      const { ratios } = measureMap('ascent', parseCrosshairCode(code).color)
      for (const ratio of ratios) assert.ok(chart.includes(formatRatio(ratio, locale)))
      assert.equal(chart.match(/class="weakest"/g)?.length, 1)
    }
    for (const item of catalogCrosshairs) {
      const html = await initialHtml(locale, { type: 'crosshair', crosshairId: item.id })
      const summary = html.match(/class="profile-contrast"[^>]*><summary>([\s\S]*?)<\/summary>/)?.[1]
      const { color, approximate } = parseCrosshairCode(item.code, { fallbackColor: item.color })
      const { ratios, lowest } = measureMap('ascent', color)
      assert.ok(summary && html.includes('data-entry-code="contrast-' + item.id + '"'), item.id)
      if (approximate) assert.ok(!summary.includes('∶1'), item.id + ': no exact claim for unknown colors')
      else assert.ok(summary.includes(formatRatio(ratios[lowest], locale)), item.id)
    }
    for (const articleKey of locale === 'en' ? ['colors', 'yellowEnemies'] : ['colors']) {
      const html = await initialHtml(locale, { type: 'article', articleKey })
      const { crosshairId, variants } = guideArticleCopy(locale, articleKey).colorComparison
      const source = getCatalogCrosshair(crosshairId)
      for (const { preset, hex, key } of variants) {
        const code = updateCrosshairColor(source.code, { preset })
        assert.equal(parseCrosshairCode(code).color, hex)
        assert.deepEqual(parseCrosshairCode(code).settings, parseCrosshairCode(source.code).settings)
        const card = html.split('<article>').find(s => s.split('</article>')[0].includes('data-entry-code="color-' + key + '"'))
        const { ratios, lowest } = measureMap('ascent', hex)
        assert.ok(card && card.split('</article>')[0].includes('<code>' + code + '</code>'))
        assert.ok(card.split('</article>')[0].includes(formatRatio(ratios[lowest], locale)))
      }
    }
  })
}
