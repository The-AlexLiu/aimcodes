function drawRect(rects, x, y, width, height, color, opacity, outline, outlineWidth, fills = rects) {
  const left = Math.round(x - width / 2)
  const top = Math.round(y - height / 2)
  const w = Math.max(1, Math.round(width))
  const h = Math.max(1, Math.round(height))

  if (outline.enabled) {
    rects.push({ x: left - outlineWidth, y: top - outlineWidth, width: w + outlineWidth * 2,
      height: h + outlineWidth * 2, fill: '#080a0d', opacity: Math.min(1, outline.opacity) })
  }
  fills.push({ x: left, y: top, width: w, height: h, fill: color, opacity })
}

function drawLineSet(rects, centerX, centerY, line, color, scale, outline) {
  if (!line?.enabled) return
  const horizontalLength = line.horizontalLength * scale
  const verticalLength = line.verticalLength * scale
  const thickness = Math.max(1, line.thickness * scale)
  const horizontalOffset = line.offset * scale + horizontalLength / 2
  const verticalOffset = line.offset * scale + verticalLength / 2
  const outlineWidth = Math.max(1, Math.round(outline.thickness * Math.max(1, scale * 0.5)))

  // One outline layer per set. A later arm's edge must not erase the color
  // of its neighbor. Outer lines, inner lines and the dot still stack in order.
  const fills = []
  if (verticalLength > 0) {
    drawRect(rects, centerX, centerY - verticalOffset, thickness, verticalLength, color, line.opacity, outline, outlineWidth, fills)
    drawRect(rects, centerX, centerY + verticalOffset, thickness, verticalLength, color, line.opacity, outline, outlineWidth, fills)
  }
  if (horizontalLength > 0) {
    drawRect(rects, centerX - horizontalOffset, centerY, horizontalLength, thickness, color, line.opacity, outline, outlineWidth, fills)
    drawRect(rects, centerX + horizontalOffset, centerY, horizontalLength, thickness, color, line.opacity, outline, outlineWidth, fills)
  }
  rects.push(...fills)
}

// Both the Canvas and the HTML entry draw these same CSS-pixel rectangles.
export function crosshairRects(parsed, scale, centerX = 0, centerY = 0) {
  const rects = []
  const pixelScale = Math.max(1, scale)
  const settings = parsed.settings

  drawLineSet(rects, centerX, centerY, settings.outer, parsed.color, pixelScale, settings.outline)
  drawLineSet(rects, centerX, centerY, settings.inner, parsed.color, pixelScale, settings.outline)

  if (settings.dot?.enabled) {
    const size = Math.max(1, settings.dot.size * pixelScale)
    const outlineWidth = Math.max(1, Math.round(settings.outline.thickness * Math.max(1, pixelScale * 0.5)))
    drawRect(rects, centerX, centerY, size, size, parsed.color, settings.dot.opacity, settings.outline, outlineWidth)
  }
  return rects
}
