// An optional squash-commit trailer scopes one notification to the exact set
// of changes verified in the release. Example: IndexNow-Lastmod: 2026-12-13 27
export function notificationScope(message) {
  const lines = message.split(/\r?\n/).filter(line => /^IndexNow-Lastmod\b/i.test(line))
  if (!lines.length) return null
  const parsed = lines[0].match(/^IndexNow-Lastmod:\s*(\d{4}-\d{2}-\d{2})\s+([1-9]\d*)\s*$/i)
  if (lines.length !== 1 || !parsed) throw new Error('Expected one IndexNow-Lastmod: YYYY-MM-DD count')
  return { date: parsed[1], count: Number(parsed[2]) }
}

export function scopedLocations(sitemap, { date, count }) {
  const locations = []
  for (const [, entry] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    if (entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1].trim() !== date) continue
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1].trim()
    if (!loc) throw new Error('Missing canonical location in changed sitemap entry')
    locations.push(loc.replaceAll('&amp;', '&'))
  }
  if (locations.length !== count || new Set(locations).size !== count) {
    throw new Error(`Expected ${count} unique sitemap entries for ${date}, found ${locations.length}`)
  }
  return locations
}

// Do not notify if the CDN still serves an error, a preview or a different canonical.
export async function verifyNotificationPage(url, get = fetch) {
  const res = await get(url, { redirect: 'error', signal: AbortSignal.timeout(15_000) })
  const robots = res.headers.get('x-robots-tag') || ''
  if (res.status !== 200 || !/^text\/html\b/i.test(res.headers.get('content-type')) || /\b(noindex|none)\b/i.test(robots)) {
    throw new Error(`Cannot notify IndexNow for ${url} (HTTP ${res.status} or non-indexable response)`)
  }
  const head = (await res.text()).split('</head>', 1)[0]
  const canonicals = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/gi)]
  const meta = head.match(/<meta name="robots" content="([^"]+)"/i)?.[1]
  if (canonicals.length !== 1 || canonicals[0][1] !== url || !meta || /\b(noindex|none)\b/i.test(meta)) {
    throw new Error(`Unexpected canonical or robots metadata for ${url}`)
  }
}
