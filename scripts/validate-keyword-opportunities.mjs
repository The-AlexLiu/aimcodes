import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { catalogCrosshairs, crosshairCollections, indexableCrosshairIds } from '../src/data/catalogManifest.js'
import { collectionCopy } from '../src/seo/collectionContent.js'
import { funnyGridTitle } from '../src/seo/collectionLabels.js'
import { routePath } from '../src/seo/routes.js'
import { parseCrosshairCode } from '../src/utils/crosshairCode.js'

// Guard the numeric claims in the editorial shortlist if a profile changes later.
const claims = {
  'needle-cyan': { 'dot.size': 1, 'dot.enabled': true, 'inner.enabled': false, 'outer.enabled': false, 'outline.enabled': false },
  demon1: { 'dot.size': 2, 'dot.enabled': true, 'inner.enabled': false, 'outer.enabled': false, 'outline.enabled': true },
  'tap-dot-apex': { 'dot.size': 1, 'dot.enabled': true, 'inner.enabled': true, 'inner.horizontalLength': 1, 'inner.thickness': 1 },
  'small-dot-thick': { 'dot.size': 2, 'inner.horizontalLength': 1, 'inner.thickness': 4, 'inner.offset': 0 },
  'micro-gap-apex': { 'inner.horizontalLength': 1, 'inner.thickness': 1, 'inner.offset': 1, 'dot.enabled': false, 'outline.enabled': true },
  'micro-gap-bolt': { 'inner.horizontalLength': 1, 'inner.thickness': 1, 'inner.offset': 2, 'dot.enabled': false, 'outline.enabled': false },
  'twin-line-apex': { 'inner.offset': 1, 'outer.offset': 5, 'inner.enabled': true, 'outer.enabled': true },
  'twin-line-drift': { 'inner.offset': 1, 'outer.offset': 7, 'inner.enabled': true, 'outer.enabled': true },
  'forsaken': { 'inner.offset': 4, 'inner.enabled': true },
  'aspas-dot': { 'inner.offset': 0, 'inner.enabled': true },
  'compact-cross-apex': { 'inner.horizontalLength': 2, 'inner.thickness': 3, 'inner.offset': 0, 'dot.enabled': false, 'outer.enabled': false, 'outline.enabled': false },
  'compact-cross-drift': { 'inner.horizontalLength': 2, 'inner.thickness': 3, 'inner.offset': 1, 'outline.enabled': true },
}
for (const [id, values] of Object.entries(claims)) {
  const profile = catalogCrosshairs.find((item) => item.id === id)
  assert(profile, `${id}: missing profile`)
  const { settings, colorKey } = parseCrosshairCode(profile.code)
  if (id === 'demon1') assert.equal(colorKey, 'white')
  if (id === 'needle-cyan') assert.equal(colorKey, 'cyan')
  for (const [path, value] of Object.entries(values)) assert.equal(path.split('.').reduce((obj, key) => obj[key], settings), value, `${id}: review published ${path} claim`)
}
let picks = 0
for (const locale of ['en', 'es', 'pt-BR', 'zh-CN', 'ja']) {
  assert.equal(funnyGridTitle(locale), collectionCopy(locale, 'funny').gridTitle, `${locale}: grid heading parity`)
  for (const key of Object.keys(crosshairCollections)) {
    const content = collectionCopy(locale, key)
    if (!content.quickPicks) continue
    // Existing Best and Dot selection aids are product content shared by all five locales; indexing is unchanged.
    assert(['en', 'ja'].includes(locale) || ['best', 'dot'].includes(key), 'New editorial shortlist outside growth locales')
    const html = await readFile(new URL(`../dist${routePath(locale, { type: 'collection', collectionKey: key })}index.html`, import.meta.url), 'utf8')
    for (const group of (content.quickPickGroups || []).filter(group => group.layout === 'cards')) {
      const heading = `<h2>${group.title}</h2>`
      const start = html.indexOf(heading)
      assert(start > -1, `${key}: missing visual shortlist heading`)
      const shortlist = html.slice(start, html.indexOf('</section>', start))
      for (const pick of group.picks) {
        const href = routePath(locale, { type: 'crosshair', crosshairId: pick.id })
        const item = catalogCrosshairs.find(({ id }) => id === pick.id)
        const card = shortlist.split('<article ').find(fragment => fragment.includes(`href="${href}"`))
        assert(card?.includes(`data-entry-copy="${pick.id}"`) && card.includes('hidden=""'), `${key}/${pick.id}: early copy must start hidden until supported`)
        assert(card && card.includes(pick.reason) && card.includes(`<code>${item.code}</code>`), `${key}/${pick.id}: missing matching static preview, settings or exact code`)
      }
    }
    for (const pick of content.quickPicks) {
      assert(indexableCrosshairIds.includes(pick.id), `${key}: shortlist target is not indexable`)
      assert(crosshairCollections[key].crosshairIds.includes(pick.id), `${key}: shortlist target not in collection`)
      assert(html.includes(routePath(locale, { type: 'crosshair', crosshairId: pick.id })), `${key}: missing prerendered link`)
      assert(html.includes(pick.reason), `${key}: missing prerendered explanation`)
      picks++
    }
  }
}
console.log(`Keyword opportunities passed: ${Object.keys(claims).length} code-setting claims, ${picks} shortlist links and five-locale grid titles.`)
