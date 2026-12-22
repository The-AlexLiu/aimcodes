import { getCatalogCrosshair } from '../data/catalogManifest.js'
import { crosshairColorPresets } from '../data/crosshairColors.js'
import { generateCrosshairCode, parseCrosshairCode } from './crosshairCode.js'

// Accept only AimCodes designs the editor can round-trip. Arbitrary pasted
// codes, player snapshots and settings outside the primary layer stay out.
export function profileGeneratorSettings(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const item = getCatalogCrosshair(params.get('profile'))
  if (!item?.designFamily) return null
  const { colorKey, settings } = parseCrosshairCode(item.code)
  const color = crosshairColorPresets.find(option => option.key === params.get('color'))
    || crosshairColorPresets.find(option => option.key === colorKey)
  if (!color) return null
  const { dot, outline, inner, outer, movementError, firingError } = settings
  return {
    colorPreset: color.preset, customColor: color.hex,
    outline: outline.enabled, outlineOpacity: outline.opacity, outlineThickness: outline.thickness,
    dot: dot.enabled, dotOpacity: dot.opacity, dotSize: dot.size,
    inner: inner.enabled, innerOpacity: inner.opacity,
    innerLength: inner.horizontalLength, innerVerticalLength: inner.verticalLength,
    innerThickness: inner.thickness, innerOffset: inner.offset,
    outer: outer.enabled, outerOpacity: outer.opacity,
    outerLength: outer.horizontalLength, outerVerticalLength: outer.verticalLength,
    outerThickness: outer.thickness, outerOffset: outer.offset,
    movementError: movementError.enabled, firingError: firingError.enabled,
  }
}

export function codeFromGenerator(settings) {
  return generateCrosshairCode({
    colorPreset: settings.colorPreset, customColor: settings.customColor,
    outline: { enabled: settings.outline, opacity: settings.outlineOpacity, thickness: settings.outlineThickness },
    dot: { enabled: settings.dot, opacity: settings.dotOpacity, size: settings.dotSize },
    inner: { enabled: settings.inner, opacity: settings.innerOpacity, length: settings.innerLength, verticalLength: settings.innerVerticalLength, thickness: settings.innerThickness, offset: settings.innerOffset },
    outer: { enabled: settings.outer, opacity: settings.outerOpacity, length: settings.outerLength, verticalLength: settings.outerVerticalLength, thickness: settings.outerThickness, offset: settings.outerOffset },
    movementError: settings.movementError, firingError: settings.firingError,
  })
}
