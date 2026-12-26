import { comparisonSettingRows } from '../src/seo/crosshairSettings.js'
import { footprintCopy } from '../src/seo/footprintCopy.js'
import assert from 'node:assert/strict'
import test from 'node:test'
import { catalogCrosshairs as items, crosshairCollections, indexableCrosshairIds } from '../src/data/catalogManifest.js'
import { parseCrosshairCode } from '../src/utils/crosshairCode.js'
import { crosshairRects } from '../src/utils/crosshairRects.js'
import { profileGeometry } from '../src/utils/profileGeometry.js'
import { collectionDisplayIds } from '../src/data/catalogDisplay.js'
import {
  comparisonPair, comparisonPairs, comparisonParams, previewFootprint, readComparison, sampleSizes,
} from '../src/utils/previewFootprint.js'

test('worked example on Home and About matches the reference drawings', () => {
  const pair = comparisonPair(items, 'home')
  assert.deepEqual(pair.map(item => item.id), ['tenz', 'demon1'])
  assert.deepEqual(pair.map(item => previewFootprint(item, 6).touched), [8, 16])
  assert.deepEqual(pair.map(item => previewFootprint(item, 12).touched), [32, 16])
  assert.throws(() => previewFootprint(pair[0], 9), RangeError)
})

test('curated examples belong to their collections and are different', () => {
  for (const context of Object.keys(comparisonPairs)) {
    if (context === 'home') continue
    const [left, right] = comparisonPair(items, context)
    assert.notEqual(left.id, right.id)
    for (const item of [left, right]) assert.ok(crosshairCollections[context].crosshairIds.includes(item.id))
    assert.ok(sampleSizes.some(size => previewFootprint(left, size).touched !== previewFootprint(right, size).touched))
  }
})

test('practice drills match visible catalog examples and their measured coverage', () => {
  // Each row holds the left/right counts at 6×6, 12×12 and 20×20. Some
  // comparisons tie or reverse as the reference area reaches outer marks.
  const counts = {
    sheriff: [[16, 32], [16, 32], [16, 32]],
    guardian: [[8, 3], [32, 3], [32, 3]],
    outlaw: [[0, 0], [0, 12], [12, 60]],
    marshal: [[16, 9], [16, 33], [16, 45]],
    burst: [[15, 35], [15, 35], [15, 35]],
    spray: [[16, 4], [40, 8], [40, 8]],
    longRange: [[1, 1], [1, 5], [1, 5]],
  }
  for (const [key, expected] of Object.entries(counts)) {
    const pair = comparisonPair(items, key)
    for (const locale of ['en', 'es', 'ja', 'pt-BR', 'zh-CN']) assert(footprintCopy(locale)[key])
    for (const profile of pair) {
      assert(collectionDisplayIds(key).includes(profile.id))
      assert(indexableCrosshairIds.includes(profile.id))
    }
    assert.deepEqual(sampleSizes.map(size => pair.map(profile => previewFootprint(profile, size).touched)), expected, key)
  }
  const settings = key => comparisonPair(items, key).map(item => profileGeometry(item).settings)
  const [dot, thick] = settings('sheriff')
  assert(dot.outline.enabled && !dot.inner.enabled && !dot.outer.enabled)
  assert.deepEqual([dot.dot.size, thick.dot.size, thick.inner.thickness], [2, 2, 4])
  const [gap, point] = settings('guardian')
  assert.deepEqual([gap.inner.offset, gap.inner.horizontalLength, point.dot.size], [2, 4, 1])
  assert(point.dot.enabled && point.inner.enabled)
  assert.deepEqual(settings('outlaw').map(s => s.inner.offset), [6, 6])
  assert(settings('marshal')[1].outer.enabled)
  for (const profile of settings('burst')) {
    assert(!profile.firingError.enabled)
    assert.deepEqual([profile.inner.horizontalLength, profile.inner.thickness], [2, 3])
  }
  assert.deepEqual(settings('spray').map(s => s.inner.offset), [1, 1])
  assert.deepEqual(settings('longRange').map(s => s.outer.enabled), [false, true])
})

test('all profile measurements agree with a cell-by-cell scan of the 1× renderer', () => {
  for (const item of items) {
    const [current, reference] = comparisonPair(items, 'detail', item)
    assert.equal(current.id, item.id)
    assert.notEqual(reference.id, item.id)
    const parsed = parseCrosshairCode(item.code, { fallbackColor: item.color })
    for (const size of sampleSizes) {
      const rects = crosshairRects(parsed, 1, size / 2, size / 2).filter(rect => rect.opacity > 0)
      assert.ok(rects.length > 0, item.id)
      let expected = 0
      for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
          if (rects.some(r => col >= r.x && col < r.x + r.width && row >= r.y && row < r.y + r.height)) expected++
        }
      }
      const actual = previewFootprint(item, size)
      assert.equal(actual.touched, expected, item.id + ' @ ' + size)
      assert.equal(actual.clear + actual.touched, size * size)
    }
  }
})

test('map comparison preserves valid choices and ignores arbitrary codes and invalid parameters', () => {
  const [first, second] = comparisonPair(items, 'home')
  const original = first.code
  const hash = '#' + comparisonParams([first, second], 12, 'bind', 'pink')
  const { left, right, size, background } = readComparison(items, hash)
  assert.equal(left.id, first.id)
  assert.equal(right.id, second.id)
  assert.equal(size, 12)
  assert.equal(background, 'bind')
  assert.equal(parseCrosshairCode(left.code).colorKey, 'pink')
  assert.equal(first.code, original)
  const fallback = readComparison(items, '#a=missing&b=missing&color=anything&map=invalid&size=99999')
  assert.equal(fallback.size, 6)
  assert.equal(fallback.background, 'ascent')
  assert.equal(fallback.left, items[0])
  assert.notEqual(fallback.left.id, fallback.right.id)
  assert.notEqual(readComparison(items, '#a=tenz&b=tenz').right.id, 'tenz')
})

test('detail comparisons use relevant public profiles and localize only actual changes', () => {
  for (const item of items) {
    const pair = comparisonPair(items, 'detail', item)
    if (item.designFamily) assert.equal(item.designFamily, pair[1].designFamily)
    assert.ok(indexableCrosshairIds.includes(pair[1].id))
    for (const locale of ['en', 'es', 'ja', 'pt-BR', 'zh-CN']) {
      assert.ok(footprintCopy(locale).settings)
      const rows = comparisonSettingRows(pair, locale)
      assert.ok(rows.length, item.id)
      for (const [label, a, b] of rows) {
        assert.ok(label && !label.includes('undefined'))
        assert.notEqual(a, b)
      }
    }
  }
  const example = items.find(item => item.id === 'micro-gap-apex')
  const pair = comparisonPair(items, 'detail', example)
  assert.deepEqual(comparisonSettingRows(pair, 'zh-CN'), [['内侧线条 · 间距', 1, 3]])
})
