import { createHash } from 'node:crypto'
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { catalogCrosshairs, crosshairCollections, indexableCrosshairIds, indexableCrosshairs } from '../src/data/catalogManifest.js'
import { parseCrosshairCode } from '../src/utils/crosshairCode.js'
import { previewRoot, profileImages } from './profile-image-paths.mjs'
import { HOME_PREVIEW } from '../src/seo/homePreview.js'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicRoot = resolve(projectRoot, 'public')
const collectionOgRoot = resolve(publicRoot, 'images/og/collections')
const cacheRoot = resolve(projectRoot, '.cache/aimcodes')
const manifestPath = resolve(cacheRoot, 'image-generation-manifest.json')
const backgroundPath = resolve(projectRoot, 'src/assets/maps/ascent.jpg')
const brandMarkPath = resolve(publicRoot, 'brand/aimcodes-logo-transparent-v2.png')

const [backgroundBuffer, brandMarkBuffer, generatorSource] = await Promise.all([
  readFile(backgroundPath),
  readFile(brandMarkPath),
  readFile(fileURLToPath(import.meta.url)),
])
const backgroundDataUrl = `data:image/jpeg;base64,${backgroundBuffer.toString('base64')}`
const brandMarkDataUrl = `data:image/png;base64,${brandMarkBuffer.toString('base64')}`

await Promise.all([
  mkdir(collectionOgRoot, { recursive: true }),
  mkdir(cacheRoot, { recursive: true }),
])

const rendererHash = createHash('sha256')
  .update(generatorSource)
  .update(backgroundBuffer)
  .update(brandMarkBuffer)
  .digest('hex')

let previousManifest = { version: 1, items: {} }
try {
  previousManifest = JSON.parse(await readFile(manifestPath, 'utf8'))
} catch {
  // A missing or invalid cache is safe: this build regenerates every required image.
}
const nextManifest = { version: 1, rendererHash, items: {} }
let generatedCount = 0
let reusedCount = 0

function contentHash(value) {
  return createHash('sha256').update(JSON.stringify(value)).digest('hex')
}

async function filesExist(paths) {
  try {
    await Promise.all(paths.map((path) => access(path)))
    return true
  } catch {
    return false
  }
}

// A renderer change invalidates every cache key. Avoid touching checked-in
// preview files when the freshly encoded bytes are identical.
async function saveImage(path, image) {
  const bytes = await image.toBuffer()
  try {
    if ((await readFile(path)).equals(bytes)) return
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  await writeFile(path, bytes)
}

const round = (value) => Number(Number(value).toFixed(2))

function escapeAttribute(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function rectSvg({ x, y, width, height, color, opacity, outline, outlineWidth, fills }) {
  const w = Math.max(1, round(width))
  const h = Math.max(1, round(height))
  const left = round(x - w / 2)
  const top = round(y - h / 2)
  const blocks = []

  if (outline.enabled) {
    blocks.push(`<rect x="${round(left - outlineWidth)}" y="${round(top - outlineWidth)}" width="${round(w + outlineWidth * 2)}" height="${round(h + outlineWidth * 2)}" fill="#080a0d" fill-opacity="${outline.opacity}" />`)
  }
  const foreground = fills ?? blocks
  foreground.push(`<rect x="${left}" y="${top}" width="${w}" height="${h}" fill="${escapeAttribute(color)}" fill-opacity="${opacity}" />`)
  return blocks.join('')
}

function lineSetSvg(centerX, centerY, line, color, scale, outline) {
  if (!line?.enabled) return ''
  const horizontalLength = line.horizontalLength * scale
  const verticalLength = line.verticalLength * scale
  const thickness = Math.max(1, line.thickness * scale)
  const horizontalOffset = line.offset * scale + horizontalLength / 2
  const verticalOffset = line.offset * scale + verticalLength / 2
  const outlineWidth = Math.max(1, outline.thickness * Math.max(1, scale * 0.32))
  // Match crosshairRects: skip absent arms and finish each layer before
  // starting the next, keeping the larger image's own scale and edge width.
  const edges = []
  const fills = []
  const options = { color, opacity: line.opacity, outline, outlineWidth, fills }
  if (verticalLength > 0) {
    edges.push(rectSvg({ ...options, x: centerX, y: centerY - verticalOffset, width: thickness, height: verticalLength }))
    edges.push(rectSvg({ ...options, x: centerX, y: centerY + verticalOffset, width: thickness, height: verticalLength }))
  }
  if (horizontalLength > 0) {
    edges.push(rectSvg({ ...options, x: centerX - horizontalOffset, y: centerY, width: horizontalLength, height: thickness }))
    edges.push(rectSvg({ ...options, x: centerX + horizontalOffset, y: centerY, width: horizontalLength, height: thickness }))
  }
  return edges.concat(fills).join('')
}

function crosshairSvg(crosshair, centerX, centerY, baseScale, maxScale = 18) {
  const parsed = parseCrosshairCode(crosshair.code, { fallbackColor: crosshair.color })
  const scale = Math.min(maxScale, baseScale * Math.max(1, crosshair.previewScale || 1))
  const { settings } = parsed
  const blocks = [
    lineSetSvg(centerX, centerY, settings.outer, parsed.color, scale, settings.outline),
    lineSetSvg(centerX, centerY, settings.inner, parsed.color, scale, settings.outline),
  ]

  if (settings.dot?.enabled) {
    const size = Math.max(1, settings.dot.size * scale)
    const outlineWidth = Math.max(1, settings.outline.thickness * Math.max(1, scale * 0.32))
    blocks.push(rectSvg({
      x: centerX,
      y: centerY,
      width: size,
      height: size,
      color: parsed.color,
      opacity: settings.dot.opacity,
      outline: settings.outline,
      outlineWidth,
    }))
  }

  return blocks.join('')
}

function cornerMarks(width, height, inset, length) {
  const right = width - inset
  const bottom = height - inset
  return `<g fill="none" stroke="#ff5b57" stroke-width="6" stroke-linecap="square" opacity="0.96">
    <path d="M ${inset} ${inset + length} V ${inset} H ${inset + length}" />
    <path d="M ${right - length} ${inset} H ${right} V ${inset + length}" />
    <path d="M ${inset} ${bottom - length} V ${bottom} H ${inset + length}" />
    <path d="M ${right - length} ${bottom} H ${right} V ${bottom - length}" />
  </g>`
}

function previewSvg(crosshair, width, height, { square = false } = {}) {
  const centerX = width / 2
  const centerY = height / 2
  const logoSize = square ? 92 : 72
  const cornerInset = square ? 48 : 34
  const vignette = square ? 0.5 : 0.42
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <radialGradient id="focus" cx="50%" cy="50%" r="62%">
        <stop offset="0" stop-color="#091116" stop-opacity="0" />
        <stop offset="1" stop-color="#05090d" stop-opacity="${vignette}" />
      </radialGradient>
      <filter id="crosshairGlow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="2.2" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <rect width="${width}" height="${height}" fill="#091116" />
    <image href="${backgroundDataUrl}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" />
    <rect width="${width}" height="${height}" fill="url(#focus)" />
    <g filter="url(#crosshairGlow)">${crosshairSvg(crosshair, centerX, centerY, square ? 10 : 8)}</g>
    ${cornerMarks(width, height, cornerInset, square ? 70 : 52)}
    <rect x="${cornerInset}" y="${cornerInset}" width="${logoSize}" height="${logoSize}" rx="18" fill="#071015" fill-opacity="0.82" stroke="#ff5b57" stroke-opacity="0.48" />
    <image href="${brandMarkDataUrl}" x="${cornerInset + 10}" y="${cornerInset + 10}" width="${logoSize - 20}" height="${logoSize - 20}" preserveAspectRatio="xMidYMid meet" />
  </svg>`)
}

async function createCrosshairImages(crosshair) {
  const cacheId = `crosshair:${crosshair.id}`
  const root = previewRoot(projectRoot, crosshair.id)
  const outputPaths = profileImages(crosshair.id).map(file => resolve(root, file))
  const cacheKey = contentHash({
    rendererHash,
    kind: 'crosshair',
    id: crosshair.id,
    code: crosshair.code,
    color: crosshair.color,
    previewScale: crosshair.previewScale || 1,
  })
  nextManifest.items[cacheId] = cacheKey
  if (previousManifest.items?.[cacheId] === cacheKey && await filesExist(outputPaths)) {
    reusedCount += 2
    return
  }
  await Promise.all(outputPaths.map(file => mkdir(dirname(file), { recursive: true })))
  const squareSvg = previewSvg(crosshair, 1080, 1080, { square: true })
  const ogSvg = previewSvg(crosshair, 1200, 630)

  await Promise.all([
    saveImage(outputPaths[0], sharp(squareSvg).webp({ quality: 86, effort: 5 })),
    saveImage(outputPaths[1], sharp(ogSvg).jpeg({ quality: 88, chromaSubsampling: '4:4:4', mozjpeg: true })),
  ])
  generatedCount += 2
}

function collectionTileSvg(crosshair, x, y, width, height) {
  const centerX = x + width / 2
  const centerY = y + height / 2
  return `<g>
    <clipPath id="tile-${escapeAttribute(crosshair.id)}"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="22" /></clipPath>
    <g clip-path="url(#tile-${escapeAttribute(crosshair.id)})">
      <image href="${backgroundDataUrl}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" />
      <rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#050b0f" fill-opacity="0.34" />
      <g>${crosshairSvg(crosshair, centerX, centerY, 7.2)}</g>
    </g>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="22" fill="none" stroke="#46535e" stroke-width="2" />
  </g>`
}

function collectionSvg(collection) {
  const items = collection.crosshairIds
    .map((id) => catalogCrosshairs.find((crosshair) => crosshair.id === id))
    .filter(Boolean)
    .slice(0, 4)
  const positions = [
    [52, 52], [610, 52], [52, 326], [610, 326],
  ]
  const tiles = items.map((crosshair, index) => collectionTileSvg(crosshair, ...positions[index], 538, 252)).join('')
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#071015" />
    <defs><radialGradient id="collectionGlow" cx="50%" cy="15%" r="80%"><stop offset="0" stop-color="#ff5b57" stop-opacity="0.16" /><stop offset="1" stop-color="#071015" stop-opacity="0" /></radialGradient></defs>
    <rect width="1200" height="630" fill="url(#collectionGlow)" />
    ${tiles}
    ${cornerMarks(1200, 630, 24, 44)}
    <rect x="548" y="268" width="104" height="94" rx="24" fill="#071015" stroke="#ff5b57" stroke-width="3" />
    <image href="${brandMarkDataUrl}" x="562" y="275" width="76" height="76" preserveAspectRatio="xMidYMid meet" />
  </svg>`)
}

const imageCrosshairs = indexableCrosshairs

if (imageCrosshairs.length !== indexableCrosshairIds.length) {
  throw new Error(`Expected ${indexableCrosshairIds.length} indexable crosshairs, found ${imageCrosshairs.length}`)
}

// A noindex profile can still be opened, shared and previewed without JavaScript.
for (const crosshair of catalogCrosshairs) await createCrosshairImages(crosshair)

for (const collection of Object.values(crosshairCollections)) {
  const cacheId = `collection:${collection.slug}`
  const outputPath = resolve(collectionOgRoot, `${collection.slug}.jpg`)
  const relatedCrosshairs = collection.crosshairIds
    .map((id) => catalogCrosshairs.find((crosshair) => crosshair.id === id))
    .filter(Boolean)
    .slice(0, 4)
    .map(({ id, code, color, previewScale }) => ({ id, code, color, previewScale: previewScale || 1 }))
  const cacheKey = contentHash({ rendererHash, kind: 'collection', slug: collection.slug, relatedCrosshairs })
  nextManifest.items[cacheId] = cacheKey
  if (previousManifest.items?.[cacheId] === cacheKey && await filesExist([outputPath])) {
    reusedCount += 1
    continue
  }
  await saveImage(outputPath, sharp(collectionSvg(collection))
    .jpeg({ quality: 88, chromaSubsampling: '4:4:4', mozjpeg: true }))
  generatedCount += 1
}

// Frame the actual homepage profile for the small, often square search crop.
const { crosshairId, path: homePreviewPath, width, height } = HOME_PREVIEW
const homeCrosshair = catalogCrosshairs.find(({ id }) => id === crosshairId)
if (!homeCrosshair) throw new Error(`Homepage preview profile not found: ${crosshairId}`)
const homeSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="#101c24" />
  <image href="${backgroundDataUrl}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" />
  <rect width="100%" height="100%" fill="#0a141c" fill-opacity="0.73" />
  ${crosshairSvg(homeCrosshair, width / 2, height / 2, 42, 42)}
</svg>`)
const homeOutputPath = resolve(publicRoot, homePreviewPath.slice(1))
await mkdir(dirname(homeOutputPath), { recursive: true })
await saveImage(homeOutputPath, sharp(homeSvg).webp({ quality: 84 }))
generatedCount += 1

await writeFile(manifestPath, `${JSON.stringify(nextManifest, null, 2)}\n`)
console.log(`Image generation complete: ${generatedCount} generated, ${reusedCount} reused from verified content hashes.`)
