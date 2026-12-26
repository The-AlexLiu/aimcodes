// Rounded channel means of 10×10 sRGB patches centered at (x, y) in the
// original 914×514 map images. test-map-contrast recomputes all nine samples.
export const mapSamples = {
  ascent: [
    { x: 182, y: 58, color: '#cccbdf' },
    { x: 332, y: 290, color: '#925a31' },
    { x: 618, y: 332, color: '#74392e' },
  ],
  haven: [
    { x: 116, y: 114, color: '#c7dcf1' },
    { x: 370, y: 365, color: '#f6dbbc' },
    { x: 465, y: 302, color: '#7a5f47' },
  ],
  bind: [
    { x: 762, y: 100, color: '#d1ac8d' },
    { x: 521, y: 307, color: '#e9af81' },
    { x: 116, y: 260, color: '#65543f' },
  ],
}

function luminance(hex) {
  const [red, green, blue] = hex.slice(1).match(/../g).map(pair => {
    const channel = parseInt(pair, 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

// This compares the selected solid color only. An outline, line opacity and
// shape can all change the player's perception, so always show the rendering.
export function contrastRatio(first, second) {
  const a = luminance(first)
  const b = luminance(second)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

export function measureMap(map, hex) {
  const ratios = mapSamples[map].map(sample => contrastRatio(hex, sample.color))
  return { ratios, lowest: ratios.indexOf(Math.min(...ratios)) }
}

export function formatRatio(value, locale) {
  return value.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '∶1'
}
