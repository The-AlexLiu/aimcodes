import { parseCrosshairCode } from './crosshairCode.js'
import { crosshairRects } from './crosshairRects.js'

// Bounds are measured on the same 1× grid as the preview. Counting unique
// cells avoids inflating area where a dot and a line overlap. Any visible
// part of an outline counts, including a translucent one.
const cache = new WeakMap()

export function profileGeometry(item) {
  const cached = cache.get(item)
  if (cached?.code === item.code) return cached
  const parsed = parseCrosshairCode(item.code, { fallbackColor: item.color })
  const rects = crosshairRects(parsed, 1).filter(rect => rect.opacity > 0)
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity
  const cells = new Set()
  let center = 0
  for (const { x, y, width, height } of rects) {
    left = Math.min(left, x)
    right = Math.max(right, x + width)
    top = Math.min(top, y)
    bottom = Math.max(bottom, y + height)
    for (let i = x; i < x + width; i++) {
      for (let j = y; j < y + height; j++) {
        const key = i + ',' + j
        if (cells.has(key)) continue
        cells.add(key)
        if (i >= -3 && i < 3 && j >= -3 && j < 3) center++
      }
    }
  }
  const result = {
    ...parsed, code: item.code, center, ink: cells.size,
    width: cells.size ? right - left : 0,
    height: cells.size ? bottom - top : 0,
  }
  cache.set(item, result)
  return result
}
