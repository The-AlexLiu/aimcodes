import test from 'node:test'
import assert from 'node:assert/strict'
import { notificationScope, scopedLocations, verifyNotificationPage } from './indexnow-scope.mjs'

const url = 'https://aimcodes.com/en/'
const entry = `<url>
  <loc>${url}</loc>
  <lastmod>2026-12-13</lastmod>
  <xhtml:link rel="alternate" hreflang="ja" href="https://aimcodes.com/ja/" />
</url>`
const trailer = 'IndexNow-Lastmod: 2026-12-13 1'
const scope = notificationScope(`Example\n\n${trailer}\n`)

test('an opt-in release selects only dated primary URLs, never all alternates', () => {
  assert.equal(notificationScope('ordinary release'), null)
  assert.deepEqual(scope, { date: '2026-12-13', count: 1 })
  const old = entry.replace('2026-12-13', '2026-11-27').replace('/en/', '/es/')
  assert.deepEqual(scopedLocations(`<urlset>${old}${entry}</urlset>`, scope), [url])
})

test('malformed, stale or duplicated selections fail closed', () => {
  assert.throws(() => notificationScope('IndexNow-Lastmod: invalid'))
  assert.throws(() => notificationScope(`${trailer}\n${trailer}`))
  assert.throws(() => scopedLocations('', scope))
  assert.throws(() => scopedLocations(entry + entry, { ...scope, count: 2 }))
  assert.throws(() => scopedLocations(entry.replace('<loc>', '<missing>'), scope))
})

test('only live self-canonical, indexable HTML qualifies for release notifications', async () => {
  const html = `<head><meta name="robots" content="index,follow" /><link rel="canonical" href="${url}" /></head>`
  const check = (body, status = 200, extra = {}) => verifyNotificationPage(url, async (_, options) => {
    assert.equal(options.redirect, 'error')
    return new Response(body, { status, headers: { 'content-type': 'text/html; charset=utf-8', ...extra } })
  })
  await check(html)
  await assert.rejects(check(html, 404))
  await assert.rejects(check(html, 200, { 'x-robots-tag': 'noindex, nofollow' }))
  await assert.rejects(check(html.replace('index,follow', 'noindex,follow')))
  await assert.rejects(check(html.replace('/en/', '/es/')))
  await assert.rejects(check(html, 200, { 'content-type': 'application/json' }))
})
