import { getCatalogCrosshair } from '../data/catalogManifest.js'
import { generateCrosshairCode, parseCrosshairCode, updateCrosshairColor } from './crosshairCode.js'
import { profileGeometry } from './profileGeometry.js'

// Each trial changes a few primary settings only. Generated examples are
// local tool results, never new catalog records or player profiles.
const lightColors = ['#FFFFFF', '#00FFFF']
export const trials = {
  dot: { variants: ['1', '2', '3'], colors: lightColors, initial: 1, outline: true },
  pink: { variants: ['dot', 'cross', 'heart'], colors: ['#FFB8DB', '#F97AC0', '#FF2385', '#FF00FF'], initial: 1, outline: false },
  stretched: { variants: ['2 × 0', '5 × 1', '8 × 1'], colors: ['#00FFFF', '#FFFFFF'], initial: 0, outline: false },
}

// Keep the original import string for the four profiles shown above the
// trials, including any additional settings outside their primary preview.
function starter(id) {
  const { code } = getCatalogCrosshair(id)
  const { color, settings: { dot, inner, outline } } = parseCrosshairCode(code)
  return {
    id, code, color: color.toUpperCase(), outline: outline.enabled,
    variant: dot.enabled ? String(dot.size) : `${inner.horizontalLength} × ${inner.verticalLength}`,
  }
}

export const trialStarters = {
  dot: ['demon1', 'needle-cyan'].map(starter),
  stretched: ['wide-axis-apex', 'wide-axis-bolt'].map(starter),
}

export function trialCode(mode, variant, color, outline) {
  if (!trials[mode]?.variants.includes(variant) || !trials[mode].colors.includes(color)) {
    throw new RangeError('Unknown preview option')
  }
  const preset = trialStarters[mode]?.find(row => row.variant === variant && row.color === color && row.outline === outline)
  if (preset) return preset.code
  if (mode === 'pink' && variant === 'heart') {
    // Keep the catalog shape intact, including its outer lines and scope.
    return updateCrosshairColor(getCatalogCrosshair('heart-pink').code, { hex: color })
  }
  const dot = mode === 'dot' || variant === 'dot'
  const [horizontalLength, verticalLength] = mode === 'stretched' ? variant.split(' × ').map(Number) : [3, 3]
  const dash = verticalLength === 0
  return generateCrosshairCode({
    colorPreset: mode === 'pink' ? '8' : color === '#FFFFFF' ? '0' : '5',
    customColor: color,
    outline: { enabled: outline, thickness: 1, opacity: 1 },
    dot: { enabled: dot, size: mode === 'dot' ? Number(variant) : 2, opacity: 1 },
    inner: { enabled: !dot, horizontalLength, verticalLength, thickness: dash ? 2 : 1, offset: dash ? 0 : 1 },
    outer: { enabled: false },
  })
}

// Measure the very same code the copy action uses, on the preview's 1× grid.
export function trialPreview(mode, variant, color, outline) {
  const code = trialCode(mode, variant, color, outline)
  const geometry = profileGeometry({ code })
  return { ...geometry, dimensions: `${geometry.width} × ${geometry.height} px` }
}
