import { catalogExpansionCrosshairs, crosshairs } from './crosshairs.js'
import { expansionIdsForFamily, indexableExpansionIds, indexableLimitForFamily } from './catalogExpansion.js'
import { FUNNY_CROSSHAIR_IDS } from './funnyCrosshairs.js'

const INDEXABLE_EXPANSION_IDS = Object.freeze(indexableExpansionIds(catalogExpansionCrosshairs))
const INDEXABLE_EXPANSION_SET = new Set(INDEXABLE_EXPANSION_IDS)

const indexedFamilyIds = (familyKey, limit = indexableLimitForFamily(familyKey)) => expansionIdsForFamily(catalogExpansionCrosshairs, familyKey)
  .filter((id) => INDEXABLE_EXPANSION_SET.has(id))
  .slice(0, limit)

const indexedColorIds = (colorKey, limit = 6) => catalogExpansionCrosshairs
  .filter((item) => INDEXABLE_EXPANSION_SET.has(item.id) && item.colorKey === colorKey)
  .slice(0, limit)
  .map((item) => item.id)

const primaryValue = (code, key, fallback = '0') => {
  const tokens = code.split(';')
  const primaryIndex = tokens.indexOf('P')
  for (let index = primaryIndex + 1; index < tokens.length; index += 2) {
    if (['P', 'A', 'S'].includes(tokens[index])) break
    if (tokens[index] === key) return tokens[index + 1] ?? fallback
  }
  return fallback
}

const lightweightSettings = (item) => ({
  outline: { enabled: primaryValue(item.code, 'h', '1') !== '0' && Number(primaryValue(item.code, 'o', '0.5')) > 0 },
  dot: { enabled: primaryValue(item.code, 'd') !== '0' && Number(primaryValue(item.code, 'a', '1')) > 0 },
  inner: {
    enabled: primaryValue(item.code, '0b', '1') !== '0' && Number(primaryValue(item.code, '0a', '0.8')) > 0 && Number(primaryValue(item.code, '0l', '6')) > 0,
    thickness: Number(primaryValue(item.code, '0t', '2')),
    offset: Number(primaryValue(item.code, '0o', '3')),
  },
})

const indexedCrosshairsMatching = (predicate, limit = 24) => catalogExpansionCrosshairs
  .filter((item) => INDEXABLE_EXPANSION_SET.has(item.id))
  .filter((item) => predicate(item, lightweightSettings(item)))
  .slice(0, limit)
  .map((item) => item.id)

const expansionHighlights = Object.freeze([
  ...indexedFamilyIds('microGap', 1),
  ...indexedFamilyIds('tapDot', 1),
  ...indexedFamilyIds('compactCross', 1),
  ...indexedFamilyIds('openCross', 1),
  ...indexedFamilyIds('tracker', 1),
  ...indexedFamilyIds('twinLine', 1),
  ...indexedFamilyIds('pinpoint', 1),
  ...indexedFamilyIds('outerMark', 1),
  ...indexedFamilyIds('tallAxis', 1),
  ...indexedFamilyIds('wideAxis', 1),
  ...indexedFamilyIds('burstRing', 1),
  ...indexedFamilyIds('guardFrame', 1),
])

export const catalogCrosshairs = crosshairs

export const featuredCrosshairIds = Object.freeze([
  'tenz',
  'aspas-dot',
  'forsaken',
  'demon1',
  'scream-dot',
  'less',
  'boaster',
  'cned',
  'jinggg',
  'sacy',
  'saadhak',
  'mwzera',
  'cortezia',
  'sato',
  'tteuw',
  'cat-pink',
  'pig-pink',
  'heart-pink',
  'flower-pink',
  'bunny-white',
  'small-dot-thick',
  'needle-cyan',
  ...INDEXABLE_EXPANSION_IDS,
  ...FUNNY_CROSSHAIR_IDS,
])

// Keep published assets, catalog order and shareable routes independent from search.
// These shape variants are still fully usable. See docs/ADSENSE_SUBMISSION.md.
export const catalogOnlyVariants = Object.freeze([
  'micro-gap-flux', 'micro-gap-ion', 'micro-gap-jolt', 'micro-gap-kite',
  'micro-gap-lynx', 'micro-gap-mint', 'micro-gap-nova', 'micro-gap-arc',
  'micro-gap-beacon', 'micro-gap-comet', 'micro-gap-dash', 'micro-gap-ember',
  'micro-gap-glide', 'micro-gap-helix',
  'tap-dot-kite', 'tap-dot-lynx', 'tap-dot-comet', 'tap-dot-ember',
  'tap-dot-frost', 'tap-dot-helix', 'tap-dot-pixel', 'tap-dot-radar',
  'tap-dot-spark', 'tap-dot-vector', 'tap-dot-vertex', 'tap-dot-volt',
  'compact-cross-jolt', 'compact-cross-kite', 'compact-cross-mint', 'compact-cross-arc',
  'compact-cross-ember', 'compact-cross-frost', 'compact-cross-glide',
  'open-cross-jolt', 'open-cross-mint', 'open-cross-beacon', 'open-cross-comet',
  'open-cross-frost',
  'tracker-jolt', 'tracker-beacon', 'tracker-ember', 'tracker-frost',
  'tracker-helix', 'tracker-blade', 'tracker-circuit', 'tracker-delta',
  'tracker-meteor', 'tracker-neon', 'tracker-vertex',
  'twin-line-bolt', 'twin-line-jolt', 'twin-line-lynx', 'twin-line-mint',
  'twin-line-beacon', 'twin-line-comet', 'twin-line-frost', 'twin-line-helix',
  'twin-line-zenith', 'twin-line-circuit', 'twin-line-laser', 'twin-line-meteor',
  'twin-line-storm', 'twin-line-vector',
  'pinpoint-ghost', 'pinpoint-jolt', 'pinpoint-lynx', 'pinpoint-mint',
  'pinpoint-ember', 'pinpoint-frost',
  'outer-mark-bolt', 'outer-mark-drift', 'outer-mark-ghost', 'outer-mark-ion',
  'outer-mark-jolt', 'outer-mark-lynx', 'outer-mark-mint', 'outer-mark-arc',
  'outer-mark-beacon', 'outer-mark-dash', 'outer-mark-ember', 'outer-mark-frost',
  'outer-mark-glide', 'outer-mark-helix',
  'tall-axis-drift', 'tall-axis-echo', 'tall-axis-flux', 'tall-axis-ghost',
  'tall-axis-ion', 'tall-axis-jolt', 'tall-axis-kite', 'tall-axis-lynx',
  'tall-axis-mint', 'tall-axis-arc', 'tall-axis-beacon', 'tall-axis-comet',
  'tall-axis-ember', 'tall-axis-frost', 'tall-axis-helix',
  'wide-axis-beacon', 'wide-axis-comet',
  'burst-ring-flux', 'burst-ring-ghost', 'burst-ring-ion', 'burst-ring-jolt',
  'burst-ring-kite', 'burst-ring-mint', 'burst-ring-beacon', 'burst-ring-comet',
  'burst-ring-dash', 'burst-ring-ember', 'burst-ring-frost', 'burst-ring-glide',
  'burst-ring-helix',
  'guard-frame-bolt', 'guard-frame-drift', 'guard-frame-flux', 'guard-frame-ion',
  'guard-frame-jolt', 'guard-frame-kite', 'guard-frame-mint', 'guard-frame-arc',
  'guard-frame-beacon', 'guard-frame-comet', 'guard-frame-ember', 'guard-frame-frost',
  'guard-frame-glide', 'guard-frame-helix',
])
const catalogOnlySet = new Set(catalogOnlyVariants)
export const indexableCrosshairIds = Object.freeze(featuredCrosshairIds.filter(id => !catalogOnlySet.has(id)))

export const crosshairCollections = Object.freeze({
  best: Object.freeze({
    slug: 'best-valorant-crosshairs',
    crosshairIds: Object.freeze(['tenz', 'aspas-dot', 'forsaken', 'demon1', 'scream-dot', 'less', 'boaster', 'cned', 'sacy', 'saadhak', ...expansionHighlights]),
  }),
  pro: Object.freeze({
    slug: 'pro-player-crosshairs',
    crosshairIds: Object.freeze(['tenz', 'aspas-dot', 'forsaken', 'demon1', 'scream-dot', 'less', 'boaster', 'cned', 'jinggg', 'sacy', 'saadhak', 'mwzera', 'cortezia', 'sato', 'tteuw']),
  }),
  dot: Object.freeze({
    slug: 'dot-crosshairs',
    crosshairIds: Object.freeze(['demon1', 'needle-cyan', 'aspas-dot', 'scream-dot', 'small-dot-thick', ...indexedFamilyIds('tapDot'), ...indexedFamilyIds('pinpoint')]),
  }),
  cute: Object.freeze({
    slug: 'cute-crosshairs',
    crosshairIds: Object.freeze(['cat-pink', 'pig-pink', 'heart-pink', 'flower-pink', 'bunny-white']),
  }),
  small: Object.freeze({
    slug: 'small-crosshairs',
    crosshairIds: Object.freeze(['forsaken', 'less', 'jinggg', 'small-dot-thick', 'needle-cyan', 'aspas-dot', ...indexedFamilyIds('microGap'), ...indexedFamilyIds('compactCross')]),
  }),
  circle: Object.freeze({
    slug: 'circle-crosshairs',
    keyword: 'valorant circle crosshair',
    priority: 'P0',
    crosshairIds: Object.freeze(['circle-dot-cyan', 'small-circle-cyan', 'hollow-mint', 'circle-diamond-green', 'bullseye-red', 'ripple-white', ...indexedFamilyIds('burstRing')]),
  }),
  pink: Object.freeze({
    slug: 'pink-crosshairs',
    keyword: 'pink valorant crosshair',
    priority: 'P0',
    crosshairIds: Object.freeze(['cat-pink', 'pig-pink', 'heart-pink', 'flower-pink', 'sakura-pink', 'spark-pink', 'petal-pink', 'bow-pink', ...indexedColorIds('pink')]),
  }),
  cyan: Object.freeze({
    slug: 'cyan-crosshairs',
    keyword: 'cyan valorant crosshair',
    priority: 'P0',
    crosshairIds: Object.freeze(['aspas-dot', 'tenz', 'boaster', 'recoil-c', 'circle-dot-cyan', 'flower-cyan', 'star-cyan', 'needle-cyan', 'micro-gap-cyan', 'tall-axis-cyan', ...indexedColorIds('cyan')]),
  }),
  green: Object.freeze({
    slug: 'green-crosshairs',
    keyword: 'green valorant crosshair',
    priority: 'P0',
    crosshairIds: Object.freeze(['jinggg', 'square-green', 'circle-diamond-green', 'dual-layer-green', 'have-fun-green', 'compact-green', 'wing-dot-green', 'stagger-green', 'clover-green', ...indexedColorIds('green')]),
  }),
  minimalist: Object.freeze({
    slug: 'minimalist-crosshairs',
    keyword: 'minimalist valorant crosshair',
    priority: 'P0',
    crosshairIds: Object.freeze(['aspas-dot', 'tenz', 'forsaken', 'demon1', 'less', 'needle-cyan', 'pin-white', 'micro-gap-cyan', ...indexedFamilyIds('microGap'), ...indexedFamilyIds('pinpoint')]),
  }),
  headshot: Object.freeze({
    slug: 'headshot-crosshairs',
    keyword: 'best valorant crosshair for headshots',
    priority: 'P0',
    crosshairIds: Object.freeze(['tenz', 'aspas-dot', 'forsaken', 'demon1', 'less', 'jinggg', 'needle-cyan', 'micro-gap-cyan', ...indexedFamilyIds('tallAxis'), ...indexedFamilyIds('wideAxis')]),
  }),
  beginner: Object.freeze({
    slug: 'beginner-crosshairs',
    keyword: 'best valorant crosshair for beginners',
    priority: 'P0',
    crosshairIds: Object.freeze(['tenz', 'boaster', 'jinggg', 'compact-green', 'micro-gap-cyan', 'recoil-c', 'short-wings-white', 'open-four-white', ...indexedFamilyIds('compactCross'), ...indexedFamilyIds('outerMark'), ...indexedFamilyIds('guardFrame')]),
  }),
  oneTap: Object.freeze({
    slug: 'one-tap-crosshairs',
    keyword: 'valorant one tap crosshair',
    priority: 'P0',
    // Static sights for three distinct ways to line up the first shot. The
    // larger sets of supported dots remain available in the dot collection.
    crosshairIds: Object.freeze([
      'aspas-dot', 'demon1', 'scream-dot', 'forsaken', 'less', 'needle-cyan', 'pin-white', 'vcrdb-dot',
      'tenz', 'micro-gap-bolt', 'micro-gap-drift', 'compact-cross-apex', 'cned', 'open-cross-apex',
    ]),
  }),
  vandal: Object.freeze({
    slug: 'vandal-crosshairs',
    keyword: 'best crosshair for vandal',
    priority: 'P0',
    crosshairIds: Object.freeze(['tenz', 'aspas-dot', 'forsaken', 'demon1', 'less', 'jinggg', 'cned', 'micro-gap-cyan', ...indexedFamilyIds('openCross'), ...indexedFamilyIds('twinLine')]),
  }),
  phantom: Object.freeze({
    slug: 'phantom-crosshairs',
    keyword: 'best crosshair for phantom',
    priority: 'P0',
    crosshairIds: Object.freeze(['tenz', 'boaster', 'jinggg', 'compact-green', 'recoil-c', 'short-wings-white', 'dual-layer-green', 'less', ...indexedFamilyIds('tracker'), ...indexedFamilyIds('twinLine')]),
  }),
  sheriff: Object.freeze({
    slug: 'sheriff-crosshairs',
    crosshairIds: Object.freeze([
      'aspas-dot', 'demon1', 'scream-dot', 'small-dot-thick', 'needle-cyan',
      'wide-axis-drift', 'tall-axis-glide', 'open-cross-bolt', 'compact-cross-echo', 'micro-gap-echo', 'outer-mark-apex',
    ]),
  }),
  visibility: Object.freeze({
    slug: 'low-visibility-crosshairs',
    crosshairIds: Object.freeze(['tenz', 'jinggg', 'recoil-c', 'circle-dot-cyan', 'compact-green', 'heart-pink', 'short-wings-white', 'needle-cyan', ...indexedColorIds('cyan', 6), ...indexedColorIds('green', 6)]),
  }),
  guardian: Object.freeze({
    slug: 'guardian-crosshairs',
    crosshairIds: Object.freeze(['tenz', 'aspas-dot', 'demon1', 'less', 'small-dot-thick', 'needle-cyan', ...indexedFamilyIds('tapDot', 2)]),
  }),
  outlaw: Object.freeze({
    slug: 'outlaw-crosshairs',
    crosshairIds: Object.freeze(['tenz', 'forsaken', 'boaster', 'recoil-c', 'short-wings-white', ...indexedFamilyIds('openCross', 2), ...indexedFamilyIds('twinLine', 1)]),
  }),
  marshal: Object.freeze({
    slug: 'marshal-crosshairs',
    crosshairIds: Object.freeze(['aspas-dot', 'scream-dot', 'demon1', 'small-dot-thick', 'pin-white', ...indexedFamilyIds('pinpoint', 2), ...indexedFamilyIds('microGap', 1)]),
  }),
  burst: Object.freeze({
    slug: 'burst-crosshairs',
    crosshairIds: Object.freeze(['tenz', 'less', 'boaster', 'compact-green', 'recoil-c', ...indexedFamilyIds('compactCross', 2), ...indexedFamilyIds('twinLine', 1)]),
  }),
  spray: Object.freeze({
    slug: 'spray-crosshairs',
    crosshairIds: Object.freeze(['boaster', 'jinggg', 'sacy', 'mwzera', 'cortezia', ...indexedFamilyIds('tracker', 2), ...indexedFamilyIds('twinLine', 1)]),
  }),
  longRange: Object.freeze({
    slug: 'long-range-crosshairs',
    crosshairIds: Object.freeze(['tenz', 'aspas-dot', 'demon1', 'scream-dot', 'needle-cyan', ...indexedFamilyIds('pinpoint', 2), ...indexedFamilyIds('tallAxis', 1)]),
  }),
  tracker: Object.freeze({
    slug: 'tracker-crosshairs',
    keyword: 'tracker crosshair valorant',
    priority: 'P0',
    crosshairIds: Object.freeze(indexedFamilyIds('tracker', 24)),
  }),
  double: Object.freeze({
    slug: 'double-crosshairs',
    keyword: 'double crosshair valorant',
    priority: 'P0',
    crosshairIds: Object.freeze(indexedFamilyIds('twinLine', 24)),
  }),
  plus: Object.freeze({
    slug: 'plus-crosshairs',
    keyword: 'plus crosshair valorant',
    priority: 'P0',
    crosshairIds: Object.freeze(indexedFamilyIds('compactCross', 24)),
  }),
  funny: Object.freeze({
    slug: 'funny-crosshairs',
    keyword: 'funny crosshair valorant',
    priority: 'P0',
    crosshairIds: Object.freeze(['cat-pink', 'pig-pink', 'heart-pink', 'flower-pink', 'bunny-white', ...FUNNY_CROSSHAIR_IDS, ...indexedFamilyIds('burstRing', 8), ...indexedFamilyIds('guardFrame', 7)]),
  }),
  animals: Object.freeze({
    slug: 'animal-crosshairs',
    keyword: 'animal crosshair valorant',
    priority: 'P1',
    crosshairIds: Object.freeze(['cat-pink', 'pig-pink', 'bunny-white', 'pixel-owl', 'robot-face', 'crab-claws', 'frog-eyes', 'space-bug', 'tiny-ghost', 'bat-wings', 'monster-mask']),
  }),
  meme: Object.freeze({
    slug: 'meme-crosshairs',
    keyword: 'meme crosshair valorant',
    priority: 'P1',
    crosshairIds: Object.freeze(['tall-meme', 'crosshairception', 'four-corners', 'warning-frame', 'chunky-plus', 'double-cross', 'final-boss', 'glitch-box', 'broken-screen', 'error-marker']),
  }),
  static: Object.freeze({
    slug: 'static-crosshairs',
    keyword: 'static crosshair valorant codes',
    priority: 'P1',
    crosshairIds: Object.freeze([
      ...indexedFamilyIds('microGap', 4), ...indexedFamilyIds('tapDot', 4),
      ...indexedFamilyIds('compactCross', 4), ...indexedFamilyIds('tracker', 4),
    ]),
  }),
  horizontal: Object.freeze({
    slug: 'horizontal-crosshairs',
    keyword: 'horizontal crosshair valorant',
    priority: 'P1',
    crosshairIds: Object.freeze(indexedFamilyIds('wideAxis', 20).filter((id) => {
      const item = catalogCrosshairs.find((crosshair) => crosshair.id === id)
      return primaryValue(item.code, '0g') === '1'
        && Number(primaryValue(item.code, '0l')) > Number(primaryValue(item.code, '0v'))
    })),
  }),
  white: Object.freeze({
    slug: 'white-crosshairs',
    keyword: 'white valorant crosshair',
    priority: 'P1',
    crosshairIds: Object.freeze(indexedColorIds('white', 24)),
  }),
  red: Object.freeze({
    slug: 'red-crosshairs',
    keyword: 'red valorant crosshair',
    priority: 'P1',
    crosshairIds: Object.freeze(indexedColorIds('red', 24)),
  }),
  thin: Object.freeze({
    slug: 'thin-crosshairs',
    keyword: 'thin valorant crosshair',
    priority: 'P1',
    crosshairIds: Object.freeze(indexedCrosshairsMatching((item, settings) => settings.inner.enabled && settings.inner.thickness === 1, 24)),
  }),
  thick: Object.freeze({
    slug: 'thick-crosshairs',
    keyword: 'thick valorant crosshair',
    priority: 'P1',
    crosshairIds: Object.freeze(indexedCrosshairsMatching((item, settings) => settings.inner.enabled && settings.inner.thickness >= 3, 24)),
  }),
  centerDot: Object.freeze({
    slug: 'center-dot-crosshairs',
    keyword: 'valorant center dot crosshair',
    priority: 'P1',
    crosshairIds: Object.freeze(['demon1', 'scream-dot', 'less', 'small-dot-thick', 'needle-cyan', ...indexedCrosshairsMatching((item, settings) => settings.dot.enabled, 19)]),
  }),
  withOutlines: Object.freeze({
    slug: 'crosshairs-with-outlines',
    keyword: 'valorant crosshair with outline',
    priority: 'P1',
    crosshairIds: Object.freeze(['forsaken', 'demon1', 'scream-dot', 'less', 'boaster', 'jinggg', ...indexedCrosshairsMatching((item, settings) => settings.outline.enabled, 18)]),
  }),
  withoutOutlines: Object.freeze({
    slug: 'crosshairs-without-outlines',
    keyword: 'valorant crosshair no outline',
    priority: 'P1',
    crosshairIds: Object.freeze(['tenz', 'cned', 'needle-cyan', ...indexedCrosshairsMatching((item, settings) => !settings.outline.enabled, 21)]),
  }),
  openCenter: Object.freeze({
    slug: 'open-center-crosshairs',
    keyword: 'open center valorant crosshair',
    priority: 'P1',
    crosshairIds: Object.freeze(['forsaken', ...indexedCrosshairsMatching((item, settings) => settings.inner.enabled && settings.inner.offset >= 3, 23)]),
  }),
  closed: Object.freeze({
    slug: 'closed-crosshairs',
    keyword: 'closed valorant crosshair',
    priority: 'P1',
    crosshairIds: Object.freeze(['tenz', 'scream-dot', 'less', 'boaster', 'cned', ...indexedCrosshairsMatching((item, settings) => settings.inner.enabled && settings.inner.offset <= 1, 19)]),
  }),
})

// Keep the initial home gallery identical in React and generated HTML.
export const homeFeaturedCrosshairIds = Object.freeze(crosshairCollections.funny.crosshairIds.slice(0, 8))

export const crosshairCollectionKeys = Object.freeze(Object.keys(crosshairCollections))

const crosshairById = new Map(catalogCrosshairs.map((item) => [item.id, item]))

export const indexableCrosshairs = Object.freeze(indexableCrosshairIds.map((id) => crosshairById.get(id)).filter(Boolean))

export function getCatalogCrosshair(id) {
  return crosshairById.get(id) || null
}

export function collectionKeysForCatalogCrosshair(crosshairId) {
  return crosshairCollectionKeys.filter((collectionKey) => crosshairCollections[collectionKey].crosshairIds.includes(crosshairId))
}

export const catalogManifest = Object.freeze({
  all: catalogCrosshairs,
  indexable: indexableCrosshairs,
  indexableIds: indexableCrosshairIds,
  collections: crosshairCollections,
  collectionKeys: crosshairCollectionKeys,
})
