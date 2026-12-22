import { indexableCrosshairs } from '../data/catalogManifest.js'
import { geometryChanges } from './previewFootprint.js'
import { profileGeometry } from './profileGeometry.js'

// Compare a catalog profile only to published siblings. Fewer setting changes
// come first so the player can isolate a difference. No inferred player skill
// or weapon accuracy goes into a recommendation.
const families = new Map()
for (const item of indexableCrosshairs) {
  if (!item.designFamily) continue
  if (!families.has(item.designFamily)) families.set(item.designFamily, [])
  families.get(item.designFamily).push(item)
}
const cache = new WeakMap()

export function profileAlternatives(current) {
  if (!current?.designFamily) return null
  if (cache.has(current)) return cache.get(current)
  const from = profileGeometry(current)
  const candidates = (families.get(current.designFamily) || [])
    .filter(item => item.id !== current.id)
    .map(item => {
      const to = profileGeometry(item)
      const edits = geometryChanges(from, to).length
      const sameColor = from.color === to.color
      return { id: item.id, edits, sameColor, to }
    })
    .filter(candidate => candidate.edits > 0)
    .sort((a, b) => a.edits - b.edits || b.sameColor - a.sameColor)

  // Give each suggestion a different job. An alternative can change more
  // than one setting. The comparison tool shows every such change.
  const options = []
  const picked = new Set()
  const axes = from.height > from.width ? ['height', 'width'] : ['width', 'height']
  const goals = [['center', -1], ['center', 1], ...axes.map(key => [key, -1]), ['ink', -1], ['ink', 1], ...axes.map(key => [key, 1])]
  for (const [field, direction] of goals) {
    if (options.length === 3) break
    const match = candidates.find(({ id, to }) => !picked.has(id) && (to[field] - from[field]) * direction > 0)
    if (!match) continue
    const { id, to } = match
    picked.add(id)
    options.push({ id, field, before: from[field], after: to[field] })
  }
  const relatedIds = [...new Set([...picked, ...candidates.map(item => item.id)])].slice(0, 6)
  const result = { options, relatedIds }
  cache.set(current, result)
  return result
}

export function relatedProfiles(current, indexed) {
  const family = profileAlternatives(current)
  if (family?.relatedIds.length) {
    return family.relatedIds.map(id => indexed.find(item => item.id === id)).filter(Boolean)
  }
  const sameCategory = indexed.filter(item => item.category === current?.category)
  return [...new Set([...sameCategory, ...indexed])].slice(0, 6)
}
