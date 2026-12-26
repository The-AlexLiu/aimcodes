import { indexableCrosshairs } from '../data/catalogManifest.js'
import { crosshairColorPresets } from '../data/crosshairColors.js'
import { parseCrosshairCode, updateCrosshairColor } from './crosshairCode.js'
import { crosshairRects } from './crosshairRects.js'

export const sampleSizes = Object.freeze([6, 12, 20])

// Use the actual 1× drawing, including partially transparent outlines. The mask
// represents touched cells, not opacity or game hitboxes. Overlaps count once.
export function previewFootprint(item, size = sampleSizes[0]) {
  if (!sampleSizes.includes(size)) throw new RangeError('Unsupported sample size')
  const parsed = parseCrosshairCode(item.code, { fallbackColor: item.color })
  const rects = crosshairRects(parsed, 1).filter(rect => rect.opacity > 0)
  const half = size / 2
  const mask = new Set()
  let extent = half
  for (const { x, y, width, height } of rects) {
    extent = Math.max(extent, -x, -y, x + width, y + height)
    for (let row = Math.max(-half, y); row < Math.min(half, y + height); row++) {
      for (let col = Math.max(-half, x); col < Math.min(half, x + width); col++) {
        mask.add((row + half) * size + col + half)
      }
    }
  }
  return { rects, extent, touched: mask.size, clear: size * size - mask.size }
}

// Each pair is selected from an existing collection. Both cards always use
// the same reference square, scale, and renderer, even for asymmetric designs.
export const comparisonPairs = Object.freeze({
  home: ['tenz', 'demon1'],
  funny: ['pixel-sun', 'disco-core'],
  cute: ['cat-pink', 'heart-pink'],
  pink: ['flower-pink', 'sakura-pink'],
  small: ['micro-gap-bolt', 'micro-gap-apex'],
  dot: ['demon1', 'needle-cyan'],
  oneTap: ['forsaken', 'demon1'],
  sheriff: ['demon1', 'small-dot-thick'],
  guardian: ['tenz', 'tap-dot-apex'],
  outlaw: ['open-cross-apex', 'open-cross-bolt'],
  marshal: ['demon1', 'pinpoint-bolt'],
  burst: ['compact-cross-apex', 'compact-cross-bolt'],
  spray: ['tracker-apex', 'twin-line-apex'],
  longRange: ['needle-cyan', 'pinpoint-apex'],
  horizontal: ['wide-axis-apex', 'wide-axis-drift'],
  plus: ['compact-cross-apex', 'compact-cross-echo'],
  circle: ['circle-dot-cyan', 'small-circle-cyan'],
})

// Compare only visible dimensions. If an element is switched off, its stored
// dimensions cannot change the drawing and should not appear as differences.
export function geometryChanges(first, second) {
  const changes = []
  for (const part of ['dot', 'outline', 'inner', 'outer']) {
    const a = first.settings[part]
    const b = second.settings[part]
    if (a.enabled !== b.enabled) {
      changes.push([part, 'enabled', a.enabled, b.enabled])
    } else if (a.enabled) {
      for (const key of ['size', 'horizontalLength', 'verticalLength', 'thickness', 'offset', 'opacity']) {
        if (a[key] !== b[key]) changes.push([part, key, a[key], b[key]])
      }
    }
  }
  return changes
}

// Prefer a published sibling with the fewest geometric changes. Among ties,
// use the bigger difference inside the small square so the effect is visible.
function relatedExample(current) {
  if (!current.designFamily) return null
  const base = parseCrosshairCode(current.code, { fallbackColor: current.color })
  const touched = previewFootprint(current).touched
  let best
  for (const item of indexableCrosshairs) {
    if (item.designFamily !== current.designFamily || item.id === current.id) continue
    const parsed = parseCrosshairCode(item.code, { fallbackColor: item.color })
    const count = geometryChanges(base, parsed).length
    if (!count || (best && count > best.count)) continue
    const delta = Math.abs(touched - previewFootprint(item).touched)
    if (!best || count < best.count || delta > best.delta) best = { id: item.id, count, delta }
  }
  return best?.id
}

export function comparisonPair(items, context, current) {
  const ids = comparisonPairs[context]
  if (ids) return ids.map(id => items.find(item => item.id === id))
  if (context !== 'detail' || !current) return []
  // A dot makes the gap of an open profile visible, and vice versa.
  const reference = relatedExample(current) || (previewFootprint(current).touched < 12 ? 'demon1' : 'tenz')
  return [current, items.find(item => item.id === reference)]
}

// Use only catalog IDs and preset keys. Never put an arbitrary pasted code in a link.
export function comparisonParams([left, right], size, background, colorKey) {
  const params = new URLSearchParams({ a: left.id, b: right.id })
  if (size !== sampleSizes[0] && sampleSizes.includes(size)) params.set('size', size)
  if (background === 'haven' || background === 'bind') params.set('map', background)
  if (crosshairColorPresets.some(option => option.key === colorKey)) params.set('color', colorKey)
  return params
}

export function readComparison(items, hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const requested = items.find(item => item.id === params.get('a'))
  const first = requested || items[0]
  const second = items.find(item => item.id === params.get('b') && item.id !== first.id)
    || items.find(item => item.id !== first.id)
  const preset = requested && crosshairColorPresets.find(option => option.key === params.get('color'))
  const left = preset ? {
    ...first, code: updateCrosshairColor(first.code, { preset: preset.preset }),
    color: preset.hex, colorKey: preset.key,
  } : first
  const size = sampleSizes.find(value => String(value) === params.get('size')) || sampleSizes[0]
  const background = ['haven', 'bind'].includes(params.get('map')) ? params.get('map') : 'ascent'
  return { left, right: second, size, background, colorKey: preset?.key }
}
